/**
 * Free-tier chat providers for Mochi, tried in order with fallback.
 *
 * All three speak the OpenAI-style `/chat/completions` format, so one small
 * streaming client covers them. Keys are read from server env vars only.
 * Free tiers and free model names change often: every model is overridable
 * by env var, and a provider that errors is simply skipped.
 */

export type Provider = { id: string; label: string; baseURL: string; key: string; model: string; headers?: Record<string, string> };

type Preset = { label: string; baseURL: string; keyVar: string; modelVar: string; defaultModel: string; headers?: Record<string, string> };

const PRESETS: Record<string, Preset> = {
  groq: {
    label: "Groq",
    baseURL: "https://api.groq.com/openai/v1",
    keyVar: "GROQ_API_KEY",
    modelVar: "GROQ_MODEL",
    defaultModel: "openai/gpt-oss-120b", // Llama 3.3 was retired on Groq; override with GROQ_MODEL (e.g. qwen/qwen3.8-27b)
  },
  gemini: {
    label: "Google Gemini",
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai",
    keyVar: "GEMINI_API_KEY",
    modelVar: "GEMINI_MODEL",
    defaultModel: "gemini-flash-lite-latest", // alias that tracks Google's current Flash-Lite model
  },
  openrouter: {
    label: "OpenRouter",
    baseURL: "https://openrouter.ai/api/v1",
    keyVar: "OPENROUTER_API_KEY",
    modelVar: "OPENROUTER_MODEL",
    defaultModel: "meta-llama/llama-3.3-70b-instruct:free",
    headers: { "X-Title": "Mochi portfolio guide" },
  },
};

/** Any other OpenAI-compatible endpoint (e.g. Cerebras, Mistral, a local Ollama). */
function customProvider(): Provider[] {
  const baseURL = process.env.MOCHI_CUSTOM_BASE_URL?.trim().replace(/\/+$/, "");
  const model = process.env.MOCHI_CUSTOM_MODEL?.trim();
  if (!baseURL || !model || !/^https?:\/\//.test(baseURL)) return [];
  return [{ id: "custom", label: "Custom", baseURL, model, key: process.env.MOCHI_CUSTOM_API_KEY?.trim() || "none" }];
}

/**
 * Providers with a key set, in MOCHI_PROVIDER_ORDER (default: gemini, groq, openrouter, custom).
 * Gemini leads because its free tier has the most headroom; Groq's free tier (8k tokens/min,
 * 100 requests/day per model) fits about one Mochi question a minute, so it's the backup.
 */
export function configuredProviders(): Provider[] {
  if (process.env.MOCHI_AI_ENABLED === "false") return [];
  const order = (process.env.MOCHI_PROVIDER_ORDER || "gemini,groq,openrouter,custom")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter((id, i, all) => (PRESETS[id] || id === "custom") && all.indexOf(id) === i);
  return order.flatMap((id) => {
    if (id === "custom") return customProvider();
    const p = PRESETS[id];
    const key = process.env[p.keyVar]?.trim();
    if (!key) return [];
    return [{ id, label: p.label, baseURL: p.baseURL, key, model: process.env[p.modelVar]?.trim() || p.defaultModel, headers: p.headers }];
  });
}

export type ChatTurn =
  | { role: "system" | "user" | "assistant"; content: string }
  | {
      role: "assistant";
      content: null;
      tool_calls: { id: string; type: "function"; function: { name: string; arguments: string }; extra_content?: unknown }[];
    }
  | { role: "tool"; tool_call_id: string; content: string };

/**
 * Opens a streaming completion. Resolves with the response body only when the
 * provider accepted the request; throws otherwise so the caller can fall back.
 */
export async function openStream(
  p: Provider,
  messages: ChatTurn[],
  signal: AbortSignal,
  tools?: unknown[],
  toolChoice: "auto" | "none" = "auto",
): Promise<ReadableStream<Uint8Array>> {
  const res = await fetch(`${p.baseURL}/chat/completions`, {
    method: "POST",
    signal,
    headers: { "content-type": "application/json", authorization: `Bearer ${p.key}`, ...p.headers },
    body: JSON.stringify({
      model: p.model,
      messages,
      stream: true,
      max_tokens: 700,
      temperature: 0.7,
      ...(tools?.length ? { tools, tool_choice: toolChoice } : {}),
    }),
  });
  if (!res.ok || !res.body) {
    // Drain without reading the body into logs: provider errors can echo request details.
    res.body?.cancel().catch(() => {});
    throw new Error(`${p.id} ${res.status}`);
  }
  return res.body;
}

/** `extra` carries provider data that must be sent back unchanged (e.g. Gemini's thought signature). */
export type ToolCall = { id: string; name: string; args: string; extra?: unknown };
export type StreamEvent = { text: string } | { tools: ToolCall[] };

/**
 * Turns an OpenAI-style SSE byte stream into events: text deltas as they
 * arrive, then (if the model called any) the complete tool calls at the end.
 */
export async function* streamEvents(body: ReadableStream<Uint8Array>): AsyncGenerator<StreamEvent> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  const calls: ToolCall[] = [];
  const byKey = new Map<string, ToolCall>();
  let buf = "";
  try {
    outer: while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      let nl: number;
      while ((nl = buf.indexOf("\n")) >= 0) {
        const line = buf.slice(0, nl).trim();
        buf = buf.slice(nl + 1);
        if (!line.startsWith("data:")) continue;
        const data = line.slice(5).trim();
        if (data === "[DONE]") break outer;
        type Delta = {
          content?: string | null;
          tool_calls?: { index?: number; id?: string; function?: { name?: string; arguments?: string }; extra_content?: unknown }[];
        };
        let json: { choices?: { delta?: Delta }[]; error?: unknown };
        try {
          json = JSON.parse(data);
        } catch {
          continue; // keep-alive comments and partial lines
        }
        if (json.error) throw new Error("provider_stream_error");
        const delta = json.choices?.[0]?.delta;
        if (delta?.content) yield { text: delta.content };
        for (const tc of delta?.tool_calls ?? []) {
          // Chunks of one call share an index (OpenAI, Groq); some providers send whole calls with only an id.
          const key = tc.index !== undefined ? `i${tc.index}` : tc.id ? `d${tc.id}` : `n${calls.length}`;
          let call = byKey.get(key);
          if (!call) {
            call = { id: tc.id || `call_${calls.length}`, name: "", args: "" };
            byKey.set(key, call);
            calls.push(call);
          }
          if (tc.function?.name) call.name = tc.function.name;
          if (tc.function?.arguments) call.args += tc.function.arguments;
          if (tc.extra_content) call.extra = tc.extra_content;
        }
      }
    }
  } finally {
    reader.releaseLock();
  }
  if (calls.length) yield { tools: calls };
}
