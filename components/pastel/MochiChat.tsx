"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Briefcase, Check, EyeOff, MousePointerClick, RotateCcw, SendHorizonal, Sparkles, Trash2, X } from "lucide-react";
import { chatStarters } from "@/content/pastel";
import { Bunny } from "./Bunny";
import { useMochi } from "./MochiContext";
import { actionLabel, decodeReply, linkTarget, type MochiAction } from "@/lib/mochi/actions";
import { autoRuns, runAction } from "./agent";

type Msg = {
  role: "user" | "assistant";
  content: string;
  offline?: boolean;
  error?: boolean;
  /** Page actions Mochi took (or offered) in this reply. */
  actions?: MochiAction[];
  /** Indexes of actions that already ran automatically. */
  ran?: number[];
};

const STORE_KEY = "mochi-chat";
const INTRO: Msg = {
  role: "assistant",
  content: "HELLOOO! You found me! ♡ Ask me anything about Shreya — her projects, research, internships, the works. I'm a bunny of many facts — and I can show you around: try \"open her resume\" or \"take me to her research\".",
};
const MAX_LEN = 800;

export function MochiChat() {
  const { chatOpen, closeChat, takePrompt, pendingPrompt, setThinking, thinking, mood, pro, setPro, setHidden } = useMochi();
  const [messages, setMessages] = useState<Msg[]>([INTRO]);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"ai" | "offline" | "unknown">("unknown");
  const [streaming, setStreaming] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Remember the conversation for this visit.
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORE_KEY);
      if (saved) setMessages(JSON.parse(saved));
    } catch {}
  }, []);
  useEffect(() => {
    if (streaming) return;
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {}
  }, [messages, streaming]);

  // Is a real model connected? Ask once when the panel first opens.
  useEffect(() => {
    if (!chatOpen || mode !== "unknown") return;
    fetch("/api/mochi")
      .then((r) => r.json())
      .then((d) => setMode(d.mode === "ai" ? "ai" : "offline"))
      .catch(() => setMode("offline"));
  }, [chatOpen, mode]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  const send = useCallback(
    async (text: string) => {
      const q = text.trim().slice(0, MAX_LEN);
      if (!q || streaming) return;
      const history = [...messages.filter((m) => !m.error), { role: "user" as const, content: q }];
      setMessages([...history, { role: "assistant", content: "" }]);
      setInput("");
      setStreaming(true);
      setThinking(true);

      const controller = new AbortController();
      abortRef.current = controller;
      const update = (fn: (m: Msg) => Msg) =>
        setMessages((all) => {
          const copy = all.slice();
          copy[copy.length - 1] = fn(copy[copy.length - 1]);
          return copy;
        });

      try {
        const res = await fetch("/api/mochi", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            messages: history.slice(-16).map(({ role, content }) => ({ role, content })),
          }),
          signal: controller.signal,
        });
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(
            err.error === "rate_limited"
              ? "I need a tiny breather — too many questions at once! Try again in a few minutes."
              : err.error === "message_too_long"
                ? `That's a lot of words for a small bunny. Keep it under ${MAX_LEN} characters?`
                : "Something went wrong on my end. Try again?",
          );
        }
        const served = res.headers.get("x-mochi-mode");
        const offline = served === "offline" || served === "fallback";
        if (served === "offline") setMode("offline");
        const reader = res.body!.getReader();
        const decoder = new TextDecoder();
        let acc = "";
        let seen = 0;
        const ran: number[] = [];
        const phone = window.matchMedia("(max-width: 639px)").matches;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          acc += decoder.decode(value, { stream: true });
          if (acc.includes("\u0000ERROR")) throw new Error("My brain disconnected mid-sentence. Try asking again?");
          setThinking(false);
          const { text, actions } = decodeReply(acc);
          // Agent step: run each new action once, as soon as it arrives.
          for (; seen < actions.length; seen++) {
            if (autoRuns(actions[seen], phone) && runAction(actions[seen], { setPro })) ran.push(seen);
          }
          update((m) => ({ ...m, content: text, offline, actions, ran: [...ran] }));
        }
        const final = decodeReply(acc);
        if (!final.text && !final.actions.length) throw new Error("I blanked. Ask me again?");
      } catch (e) {
        if ((e as Error).name === "AbortError") {
          update((m) => (m.content ? m : { ...m, content: "(Stopped.)", error: true }));
        } else {
          update((m) => ({ ...m, content: (e as Error).message || "Something went wrong. Try again?", error: true }));
        }
      } finally {
        setStreaming(false);
        setThinking(false);
        abortRef.current = null;
      }
    },
    [messages, streaming, setThinking, setPro],
  );

  // A question handed over from elsewhere on the page (e.g. "Ask Mochi about this project").
  useEffect(() => {
    if (chatOpen && pendingPrompt && !streaming) {
      const p = takePrompt();
      if (p) send(p);
    }
  }, [chatOpen, pendingPrompt, streaming, takePrompt, send]);

  // Focus + Escape to close.
  useEffect(() => {
    if (!chatOpen) return;
    const t = setTimeout(() => inputRef.current?.focus(), 250);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeChat();
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [chatOpen, closeChat]);

  function clear() {
    abortRef.current?.abort();
    setMessages([INTRO]);
    try {
      sessionStorage.removeItem(STORE_KEY);
    } catch {}
  }

  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  const showStarters = messages.filter((m) => m.role === "user").length < 1;

  return (
    <AnimatePresence>
      {chatOpen && (
        <motion.div
          role="dialog"
          aria-label="Chat with Mochi AI"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96, transition: { duration: 0.18 } }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          className="fixed inset-0 z-50 flex origin-bottom-right flex-col overflow-hidden bg-cream sm:inset-auto sm:bottom-4 sm:right-4 sm:h-[min(760px,calc(100vh-32px))] sm:w-[430px] sm:rounded-[28px] sm:border-2 sm:border-ink sm:shadow-[6px_8px_0_var(--ink)]"
        >
          {/* Header */}
          <header className="relative shrink-0 bg-gradient-to-br from-bubblegum via-lavender to-sky px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="relative grid size-11 shrink-0 place-items-center rounded-2xl border-2 border-ink bg-cream">
                <Bunny className="size-9" mood={mood} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-display text-lg font-semibold leading-tight">MOCHI AI ✨</p>
                                <p className="mt-0.5 flex items-center gap-1.5 text-[11.5px] font-semibold">
                  {mode === "ai" ? (
                    <>
                      <span className="relative flex size-2">
                        <span className="absolute inset-0 animate-ping rounded-full bg-[#33B36B] opacity-60" />
                        <span className="relative size-2 rounded-full bg-[#33B36B]" />
                      </span>
                      Online
                    </>
                  ) : mode === "offline" ? (
                    <>
                      <span className="size-2 rounded-full bg-[#E0A21B]" />
                      Offline mode · AI not connected
                    </>
                  ) : (
                    <span className="text-ink-faint">Connecting…</span>
                  )}
                </p>
              </div>
              <ToolButton onClick={() => setPro(!pro)} icon={Briefcase} pressed={pro} label={pro ? "Professional mode is on" : "Professional mode"} />
              <ToolButton onClick={clear} icon={Trash2} label="Clear chat" />
              <ToolButton
                onClick={() => {
                  closeChat();
                  setHidden(true);
                }}
                icon={EyeOff}
                label="Hide Mochi"
              />
              <button
                type="button"
                onClick={closeChat}
                aria-label="Close chat"
                className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-cream transition-transform hover:rotate-90"
              >
                <X className="size-4" />
              </button>
            </div>
          </header>

          {mode === "offline" && (
            <p className="shrink-0 border-b border-line bg-lemon/60 px-4 py-2 text-[12px] leading-snug text-ink-soft">
              The AI model isn&apos;t connected on this server yet, so I answer from Shreya&apos;s portfolio notes instead. Same facts, fewer jokes.
            </p>
          )}

          {/* Messages */}
          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            {messages.map((m, i) => (
              <Bubble
                key={i}
                m={m}
                onAction={(a) => {
                  // On phones the chat covers the page: get out of the way first.
                  if (window.matchMedia("(max-width: 639px)").matches && a.type !== "open_resume" && a.type !== "set_pro_mode") {
                    closeChat();
                    setTimeout(() => runAction(a, { setPro }), 260);
                  } else runAction(a, { setPro });
                }}
              />
            ))}
            {thinking && (
              <div className="flex items-end gap-2" aria-label="Mochi is typing">
                <span className="typing rounded-2xl rounded-bl-md border-2 border-ink bg-white px-3.5 py-3">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            )}
            {showStarters && (
              <div className="pt-1">
                <p className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-ink-soft">
                  <Sparkles className="size-3.5" /> Try asking
                </p>
                <ul className="flex flex-wrap gap-1.5">
                  {chatStarters.map((s) => (
                    <li key={s}>
                      <button
                        type="button"
                        onClick={() => send(s)}
                        className="rounded-full border-[1.5px] border-ink/70 bg-white px-3 py-1.5 text-left text-[12.5px] font-medium transition-all hover:-translate-y-0.5 hover:bg-lavender"
                      >
                        {s}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {messages[messages.length - 1]?.error && lastUser && !streaming && (
              <button
                type="button"
                onClick={() => {
                  setMessages((all) => all.slice(0, -2));
                  send(lastUser.content);
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[12px] font-semibold text-cream"
              >
                <RotateCcw className="size-3.5" /> Retry
              </button>
            )}
          </div>

          {/* Input */}
          <form
            className="shrink-0 border-t-2 border-ink/10 bg-white/70 p-3"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <div className="flex items-end gap-2 rounded-[20px] border-2 border-ink bg-cream p-1.5 focus-within:shadow-[0_0_0_4px_var(--lavender)]">
              <label htmlFor="mochi-input" className="sr-only">
                Ask Mochi a question
              </label>
              <textarea
                id="mochi-input"
                ref={inputRef}
                rows={1}
                value={input}
                maxLength={MAX_LEN}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                placeholder="Ask about projects, research, internships…"
                className="max-h-28 min-h-10 flex-1 resize-none bg-transparent px-2.5 py-2 text-[15.5px] outline-none placeholder:text-ink-faint"
              />
              {streaming ? (
                <button
                  type="button"
                  onClick={() => abortRef.current?.abort()}
                  className="grid size-10 shrink-0 place-items-center rounded-2xl bg-ink text-cream"
                  aria-label="Stop answer"
                >
                  <span className="size-3 rounded-sm bg-cream" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="grid size-10 shrink-0 place-items-center rounded-2xl bg-hot text-white transition-transform hover:-translate-y-0.5 disabled:bg-ink/20 disabled:text-ink-faint"
                  aria-label="Send"
                >
                  <SendHorizonal className="size-4" />
                </button>
              )}
            </div>
            <p className="mt-1.5 px-1 text-[10.5px] text-ink-faint">
              Mochi answers only from Shreya&apos;s portfolio and can still make mistakes. Don&apos;t share personal details here.
            </p>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ToolButton({
  onClick,
  icon: Icon,
  pressed,
  label,
}: {
  onClick: () => void;
  icon: React.ComponentType<{ className?: string }>;
  pressed?: boolean;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      aria-label={label}
      title={label}
      className={`grid size-9 shrink-0 place-items-center rounded-full border-[1.5px] border-ink/60 transition-colors ${pressed ? "bg-ink text-cream" : "bg-white/70 hover:bg-white"}`}
    >
      <Icon className="size-4" />
    </button>
  );
}

function Bubble({ m, onAction }: { m: Msg; onAction: (a: MochiAction) => void }) {
  if (m.role === "user") {
    return (
      <div className="flex justify-end">
        <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-ink px-4 py-3 text-[15.5px] leading-relaxed text-cream">{m.content}</p>
      </div>
    );
  }
  if (!m.content && !m.actions?.length) return null;
  return (
    <div className="flex flex-col items-start gap-1.5">
      <div
        className={`max-w-[92%] rounded-2xl rounded-bl-md border-2 px-4 py-3 text-[15.5px] leading-relaxed ${
          m.error ? "border-[#E0A21B] bg-lemon/50" : "border-ink bg-white"
        }`}
      >
        <RichText text={m.content} />
        {m.offline && <p className="mt-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-ink-faint">Offline answer</p>}
      </div>
      {!!m.actions?.length && (
        <ul className="flex max-w-[92%] flex-wrap gap-1.5" aria-label="Mochi's actions">
          {m.actions.map((a, i) => {
            const chip = "inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink px-3 py-1 text-[12.5px] font-semibold transition-transform hover:-translate-y-0.5";
            if (a.type === "show_link") {
              const l = linkTarget[a.link];
              const external = /^https?:/.test(l.href);
              return (
                <li key={i}>
                  <a
                    href={l.href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    {...(l.download ? { download: "" } : {})}
                    className={`${chip} bg-lemon`}
                  >
                    {l.label} <ArrowUpRight className="size-3.5" />
                  </a>
                </li>
              );
            }
            const done = m.ran?.includes(i);
            return (
              <li key={i}>
                <button type="button" onClick={() => onAction(a)} className={`${chip} ${done ? "bg-mint" : "bg-lavender"}`} title={done ? "Done — click to do it again" : undefined}>
                  {done ? <Check className="size-3.5" /> : <MousePointerClick className="size-3.5" />}
                  {actionLabel(a)}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/** Minimal, safe formatting: paragraphs, "- " bullets, **bold** and http(s) links. No HTML is injected. */
function RichText({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/);
  return (
    <div className="space-y-2">
      {blocks.map((b, i) => {
        const lines = b.split("\n");
        if (lines.every((l) => /^\s*[-•*]\s+/.test(l))) {
          return (
            <ul key={i} className="space-y-1">
              {lines.map((l, j) => (
                <li key={j} className="flex gap-2">
                  <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-hot" />
                  <span>
                    <Inline text={l.replace(/^\s*[-•*]\s+/, "")} />
                  </span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i}>
            {lines.map((l, j) => (
              <Fragment key={j}>
                {j > 0 && <br />}
                <Inline text={l} />
              </Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}

function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s)]+)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (/^\*\*[^*]+\*\*$/.test(p)) return <strong key={i}>{p.slice(2, -2)}</strong>;
        if (/^https?:\/\//.test(p)) {
          const url = p.replace(/[.,;:!?]+$/, "");
          const tail = p.slice(url.length);
          return (
            <Fragment key={i}>
              <a href={url} target="_blank" rel="noopener noreferrer" className="break-all font-semibold text-violet underline underline-offset-2">
                {url.replace(/^https?:\/\/(www\.)?/, "")}
              </a>
              {tail}
            </Fragment>
          );
        }
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}
