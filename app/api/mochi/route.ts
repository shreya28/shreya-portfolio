import { NextResponse } from "next/server";
import { personaPrompt, portfolioFacts } from "@/lib/mochi/knowledge";
import { PERSONAS, PERSONA_IDS, toPersonaId, type PersonaId } from "@/lib/mochi/personas";
import { offlineAnswer } from "@/lib/mochi/offline";
import { ragAnswer } from "@/lib/mochi/rag";
import { configuredProviders, openStream, streamEvents, type ChatTurn, type StreamEvent, type ToolCall } from "@/lib/mochi/providers";
import { MAX_ACTIONS, agentRules, toolsFor, encodeAction, offlineActions, validateAction, type MochiAction } from "@/lib/mochi/actions";

/**
 * Mochi chat endpoint.
 *
 * - Free-tier providers (Google Gemini, Groq, OpenRouter), tried in order. If one
 *   is rate-limited, down or slow to start, the next one is tried; if all fail,
 *   Mochi answers by retrieval (RAG) over her verified notes, then curated offline answers. Keys live in server env vars only.
 * - With no keys set it runs in clearly labelled offline mode (`x-mochi-mode: offline`).
 * - Abuse limits: per-IP rate limit, message size and history caps, and a
 *   small max_tokens.
 * - Agent actions: the model may call allowlisted page tools (lib/mochi/actions).
 *   Calls are validated here and streamed to the browser as action markers;
 *   anything not on the allowlist is dropped.
 */

export const runtime = "nodejs";

const MAX_MESSAGES = 16;
const MAX_CHARS = 800;
const MAX_TOTAL_CHARS = 9000;
/** How long a provider gets to start answering before we move on. */
const FIRST_TOKEN_MS = 12000;

// Best-effort in-memory rate limits per server instance.
const buckets = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (buckets.get(ip) ?? []).filter((t) => now - t < 24 * 60 * 60 * 1000);
  const lastTenMin = recent.filter((t) => now - t < 10 * 60 * 1000).length;
  if (lastTenMin >= 15 || recent.length >= 80) return true;
  recent.push(now);
  buckets.set(ip, recent);
  if (buckets.size > 5000) buckets.clear();
  return false;
}

type ChatMessage = { role: "user" | "assistant"; content: string };

function parseMessages(body: unknown): ChatMessage[] | string {
  const raw = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(raw) || raw.length === 0) return "messages_required";
  const msgs = raw.slice(-MAX_MESSAGES);
  const out: ChatMessage[] = [];
  let total = 0;
  for (const m of msgs) {
    const role = (m as ChatMessage)?.role;
    const content = (m as ChatMessage)?.content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return "invalid_message";
    const text = content.trim();
    if (!text) return "empty_message";
    if (role === "user" && text.length > MAX_CHARS) return "message_too_long";
    total += text.length;
    out.push({ role, content: text.slice(0, 4000) });
  }
  if (total > MAX_TOTAL_CHARS) return "conversation_too_long";
  // The API needs the conversation to start with the visitor and end on their turn.
  while (out.length && out[0].role !== "user") out.shift();
  if (!out.length || out[out.length - 1].role !== "user") return "last_message_must_be_user";
  return out;
}

const FACTS = portfolioFacts();
const SYSTEM = Object.fromEntries(
  PERSONA_IDS.map((id) => [id, `${personaPrompt(id)}\n\n${agentRules(id === "mochi")}\n\n<portfolio_facts>\n${FACTS}\n</portfolio_facts>`]),
) as Record<PersonaId, string>;

const textHeaders = (mode: "ai" | "offline" | "fallback") => ({
  "content-type": "text/plain; charset=utf-8",
  "cache-control": "no-store",
  "x-mochi-mode": mode,
});

/** Lets the chat panel show "online" vs "offline mode" honestly. */
export function GET() {
  return NextResponse.json({ mode: configuredProviders().length ? "ai" : "offline" }, { headers: { "cache-control": "no-store" } });
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  const messages = parseMessages(body);
  if (typeof messages === "string") return NextResponse.json({ error: messages }, { status: 400 });

  // Which guide is talking: Mochi (Pastel), Byte (Cyber), Nova (Classic) or Pixel (Studio).
  const persona = toPersonaId((body as { persona?: unknown })?.persona);
  const withPro = persona === "mochi";
  const ACTION_TOOLS = toolsFor(withPro);
  const toActions = (calls: ToolCall[]) => toAllowedActions(calls).filter((a) => withPro || a.type !== "set_pro_mode");
  const hasContent = (ev: StreamEvent | undefined) => !!ev && ("text" in ev ? !!ev.text : toActions(ev.tools).length > 0);

  const question = messages[messages.length - 1].content;
  const providers = configuredProviders();
  if (!providers.length) return new Response(offlineReply(question, persona), { headers: textHeaders("offline") });

  const turns: ChatTurn[] = [{ role: "system", content: SYSTEM[persona] }, ...messages];

  // Try each provider until one actually starts answering. A provider that
  // rejects tool definitions gets one more try without them (chat only).
  const attempts = providers.flatMap((p) => [
    { p, tools: true },
    { p, tools: false },
  ]);
  let toolsRejected = new Set<string>();
  for (const { p, tools } of attempts) {
    if (!tools && !toolsRejected.has(p.id)) continue;
    const ctrl = new AbortController();
    const onAbort = () => ctrl.abort();
    req.signal.addEventListener("abort", onAbort);
    const timer = setTimeout(() => ctrl.abort(), FIRST_TOKEN_MS);
    try {
      let body: ReadableStream<Uint8Array>;
      try {
        body = await openStream(p, turns, ctrl.signal, tools ? ACTION_TOOLS : undefined);
      } catch (e) {
        if (tools && e instanceof Error && / 400$/.test(e.message)) toolsRejected = new Set([...toolsRejected, p.id]);
        throw e;
      }
      const events = streamEvents(body);
      const first = await events.next();
      clearTimeout(timer);
      if (first.done || !hasContent(first.value)) throw new Error(`${p.id} empty`);

      const encoder = new TextEncoder();
      const stream = new ReadableStream<Uint8Array>({
        async start(controller) {
          let wroteText = false;
          let acted: { calls: ToolCall[]; actions: MochiAction[] } | null = null;
          const emit = (ev: StreamEvent) => {
            if ("text" in ev) {
              // Only the server may emit action markers: strip the marker character from model text.
              const text = ev.text.replace(/\u001e/g, "");
              if (!text) return;
              wroteText = true;
              controller.enqueue(encoder.encode(text));
            } else {
              const actions = toActions(ev.tools);
              // Actions go out first, so the page reacts while Mochi is still talking.
              for (const a of actions) controller.enqueue(encoder.encode(encodeAction(a)));
              if (actions.length) acted = { calls: ev.tools, actions };
            }
          };
          emit(first.value);
          try {
            for await (const ev of events) emit(ev);
            // Safety net: the model answered in words only, but the visitor plainly
            // asked for something on the page. Do it, using the same matcher as offline mode.
            if (!acted && wroteText) for (const a of offlineActions(question)) controller.enqueue(encoder.encode(encodeAction(a)));
            // Agent loop, step 2: the model only called tools, so report what
            // happened on the page and let it write the actual answer.
            const done = acted as { calls: ToolCall[]; actions: MochiAction[] } | null;
            if (done && !wroteText) {
              const followUp: ChatTurn[] = [
                ...turns,
                {
                  role: "assistant",
                  content: null,
                  tool_calls: done.calls.map((c) => ({
                    id: c.id,
                    type: "function",
                    function: { name: c.name, arguments: c.args || "{}" },
                    ...(c.extra ? { extra_content: c.extra } : {}),
                  })),
                },
                ...done.calls.map((c) => ({ role: "tool" as const, tool_call_id: c.id, content: toolResult(c) })),
              ];
              try {
                const body2 = await openStream(p, followUp, ctrl.signal, ACTION_TOOLS, "none");
                for await (const ev of streamEvents(body2)) if ("text" in ev) emit(ev);
              } catch (e) {
                console.warn(`[mochi] ${p.id} follow-up failed:`, e instanceof Error ? e.message : "error");
              }
              if (!wroteText) controller.enqueue(encoder.encode(PERSONAS[persona].done));
            }
          } catch {
            if (!req.signal.aborted) controller.enqueue(encoder.encode("\n\n(My connection hiccuped mid-sentence. Ask me again?)"));
          } finally {
            req.signal.removeEventListener("abort", onAbort);
            controller.close();
          }
        },
        cancel() {
          ctrl.abort();
        },
      });
      return new Response(stream, { headers: textHeaders("ai") });
    } catch (error) {
      clearTimeout(timer);
      req.signal.removeEventListener("abort", onAbort);
      if (req.signal.aborted) return new Response(null, { status: 499 });
      // Log the provider and status only, never keys or bodies.
      console.warn(`[mochi] ${p.id}${tools ? "" : " (no tools)"} unavailable, trying next:`, error instanceof Error ? error.message : "error");
    }
  }

  // Every provider failed: answer honestly from the offline notes.
  return new Response(`(My AI brain is taking a nap, so here's my offline answer.)\n\n${offlineReply(question, persona)}`, {
    headers: textHeaders("fallback"),
  });
}

/** Keeps only allowlisted actions with valid arguments, at most MAX_ACTIONS, no duplicates. */
function toAllowedActions(calls: ToolCall[]): MochiAction[] {
  const out: MochiAction[] = [];
  for (const c of calls) {
    let args: Record<string, unknown> = {};
    try {
      args = c.args.trim() ? JSON.parse(c.args) : {};
    } catch {
      continue;
    }
    const a = validateAction(c.name, args);
    if (a && !out.some((o) => JSON.stringify(o) === JSON.stringify(a))) out.push(a);
    if (out.length >= MAX_ACTIONS) break;
  }
  return out;
}

/**
 * Final fallback (no AI reachable): retrieval over the verified facts (RAG),
 * then the curated offline answers, plus keyword-matched page actions.
 */
function offlineReply(question: string, persona: PersonaId = "mochi") {
  if (/\b(who are you|your name|what are you|are you (a|an))\b/i.test(question)) return PERSONAS[persona].intro;
  const actions = offlineActions(question);
  const markers = actions.map(encodeAction).join("");
  // A plain command ("open her resume", "where's her GitHub?") just needs a line while it happens.
  if (actions.some((a) => a.type === "open_resume" || a.type === "show_link") && !/\b(what|which|tell|how|why|does|is)\b/i.test(question))
    return `${PERSONAS[persona].done}${markers}`;
  return (ragAnswer(question) ?? offlineAnswer(question)) + markers;
}

/** What actually happened for each tool call, so Mochi describes it truthfully. */
function toolResult(c: ToolCall) {
  let args: Record<string, unknown> = {};
  try {
    args = c.args.trim() ? JSON.parse(c.args) : {};
  } catch {}
  const a = validateAction(c.name, args);
  if (!a) return "Not done: that action isn't available.";
  if (a.type === "show_link") return "A button for this link is now shown under your reply. Nothing was opened; the visitor can click it if they want.";
  if (a.type === "scroll_to_section" || a.type === "open_project")
    return "Done on desktop: the page now shows it. On phones the visitor gets a button under your reply to go there.";
  return "Done: it is now showing on the visitor's screen.";
}
