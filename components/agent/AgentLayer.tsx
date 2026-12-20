"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useSpring, useTransform, useVelocity } from "framer-motion";
import { ArrowUpRight, Check, Download, ExternalLink, EyeOff, MousePointerClick, RotateCcw, SendHorizonal, Sparkles, Trash2, X } from "lucide-react";
import { actionLabel, decodeReply, linkTarget, validateAction, type MochiAction, type SectionId } from "@/lib/mochi/actions";
import { Character, type AgentMood } from "./Characters";
import { CLIENT_PERSONAS, type ClientPersonaId } from "./personas";
import "./agent.css";

type Msg = { role: "user" | "assistant"; content: string; offline?: boolean; error?: boolean; actions?: MochiAction[]; ran?: number[] };

const MAX_LEN = 800;
const IDLE_MS = 40_000;
const phoneQuery = "(max-width: 639px)";
const SECTION_ORDER = ["home", "about", "experience", "projects", "research", "skills", "achievements", "contact"];
/** Resting spots on desktop, one per section: [height as a share of the viewport, gap from the right edge]. */
const SPOTS: [number, number][] = [
  [0.66, 18],
  [0.4, 54],
  [0.7, 30],
  [0.34, 22],
  [0.58, 64],
  [0.44, 26],
  [0.68, 48],
  [0.52, 20],
];

/**
 * Lets the guide float around the screen like Mochi: it flies to a new spot
 * on the right-hand side whenever the reader reaches a new section, drifts
 * about a little while idle, tilts as it flies and follows the pointer with
 * its eyes. On phones and with reduced motion it rests in the corner.
 */
function useFloat(rootRef: React.RefObject<HTMLDivElement | null>, opts: { section: number; still: boolean }) {
  const reduce = useReducedMotion();
  const spring = { stiffness: 38, damping: 13, mass: 1.1 };
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const vx = useVelocity(x);
  const tilt = useTransform(vx, [-700, 0, 700], [-16, 0, 16], { clamp: true });
  const [flying, setFlying] = useState(false);
  const ready = useRef(false);
  const wander = useRef({ x: 0, y: 0 });
  const stillRef = useRef(opts.still);
  stillRef.current = opts.still;
  const sectionRef = useRef(opts.section);
  sectionRef.current = opts.section;

  const place = useCallback(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const phone = w < 640;
    const gw = phone ? 78 : 96;
    const gh = phone ? 86 : 104;
    let tx = w - gw - 14;
    let ty = h - gh - 12;
    if (!phone && !reduce) {
      const [fy, gap] = SPOTS[sectionRef.current % SPOTS.length];
      tx = w - gw - gap + wander.current.x;
      ty = Math.min(Math.max(h * fy + wander.current.y, 190), h - gh - 12);
    }
    if (!ready.current || reduce) {
      x.jump(tx);
      y.jump(ty);
      ready.current = true;
      return;
    }
    x.set(tx);
    y.set(ty);
  }, [reduce, x, y]);

  // New section → new spot.
  useEffect(() => {
    wander.current = { x: 0, y: 0 };
    place();
  }, [opts.section, place]);

  useEffect(() => {
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [place]);

  // Drift about a little while nothing else is going on.
  useEffect(() => {
    if (reduce) return;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (!stillRef.current && window.innerWidth >= 640) {
        wander.current = { x: Math.round((Math.random() - 0.5) * 70), y: Math.round((Math.random() - 0.5) * 130) };
        place();
      }
      t = setTimeout(tick, 5200 + Math.random() * 3500);
    };
    t = setTimeout(tick, 6000);
    return () => clearTimeout(t);
  }, [place, reduce]);

  const onMove = () => {
    const f = Math.hypot(x.getVelocity(), y.getVelocity()) > 40;
    setFlying((v) => (v === f ? v : f));
  };
  useMotionValueEvent(x, "change", onMove);
  useMotionValueEvent(y, "change", onMove);

  // Eyes follow the pointer.
  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const on = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = rootRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const d = Math.max(1, Math.hypot(dx, dy));
        el.style.setProperty("--lx", (dx / d).toFixed(2));
        el.style.setProperty("--ly", (dy / d).toFixed(2));
      });
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", on);
    };
  }, [reduce, rootRef]);

  return { x, y, tilt, flying };
}

/** Opens the guide's chat from anywhere on the page, optionally with a question. */
export function askGuide(prompt?: string) {
  window.dispatchEvent(new CustomEvent("agent-ask", { detail: prompt }));
}

/**
 * A design mode's AI guide: the character in the corner, its chat and
 * a resume viewer. Same brain and page actions as Mochi, different voice.
 */
export function AgentLayer({ persona: pid, resume }: { persona: ClientPersonaId; resume: string | null }) {
  const persona = CLIENT_PERSONAS[pid];
  const [chatOpen, setChatOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [bubble, setBubble] = useState<{ id: number; text: string } | null>(null);
  const [mood, setMood] = useState<AgentMood>("happy");
  const [thinking, setThinking] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [hop, setHop] = useState(0);
  const [section, setSection] = useState(0);
  const floatRef = useRef<HTMLDivElement>(null);
  const float = useFloat(floatRef, { section, still: !!bubble || chatOpen });
  const pending = useRef<string | null>(null);
  const bubbleTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const chatOpenRef = useRef(chatOpen);
  chatOpenRef.current = chatOpen;

  const say = useCallback((text: string, m: AgentMood = "happy", ms = 5200) => {
    clearTimeout(bubbleTimer.current);
    setBubble({ id: Date.now(), text });
    setMood(m);
    setHop((h) => h + 1);
    bubbleTimer.current = setTimeout(() => {
      setBubble(null);
      setMood("happy");
    }, ms);
  }, []);

  const openChat = useCallback((prompt?: string) => {
    if (prompt) pending.current = prompt;
    setHidden(false);
    setBubble(null);
    setChatOpen(true);
  }, []);

  const run = useCallback(
    (action: MochiAction) => {
      const a = validateAction(action.type, action as unknown as Record<string, unknown>);
      if (!a) return false;
      const smooth: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
      switch (a.type) {
        case "scroll_to_section":
          document.getElementById(a.section)?.scrollIntoView({ behavior: smooth, block: "start" });
          return true;
        case "open_project": {
          const card =
            document.querySelector<HTMLElement>(`[data-project-id="${a.project}"]`) ??
            document.querySelector<HTMLElement>(`article[aria-labelledby="p-${a.project}"]`);
          if (card) {
            card.scrollIntoView({ behavior: smooth, block: "center" });
            card.classList.remove("agent-spotlight");
            void card.offsetWidth;
            card.classList.add("agent-spotlight");
            setTimeout(() => card.classList.remove("agent-spotlight"), 2600);
          } else document.getElementById("projects")?.scrollIntoView({ behavior: smooth, block: "start" });
          setTimeout(() => window.dispatchEvent(new CustomEvent("agent-open-project", { detail: a.project })), 450);
          return true;
        }
        case "open_resume":
          if (!resume) return false;
          setResumeOpen(true);
          return true;
        default:
          return false; // links are buttons the visitor clicks; pro mode is Pastel-only
      }
    },
    [resume],
  );

  // "Ask <guide>" buttons elsewhere on the page.
  useEffect(() => {
    const on = (e: Event) => openChat((e as CustomEvent<string | undefined>).detail);
    window.addEventListener("agent-ask", on);
    return () => window.removeEventListener("agent-ask", on);
  }, [openChat]);

  // Hello, once per visit.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(`agent-hello:${pid}`) === "1";
      sessionStorage.setItem(`agent-hello:${pid}`, "1");
      setHidden(sessionStorage.getItem(`agent-hidden:${pid}`) === "1");
    } catch {}
    if (seen) return;
    let visits = 1;
    try {
      visits = Number(localStorage.getItem(`agent-visits:${pid}`) || 0) + 1;
      localStorage.setItem(`agent-visits:${pid}`, String(visits));
    } catch {}
    const hour = new Date().getHours();
    const line = hour >= 23 || hour < 5 ? persona.night : visits > 1 ? persona.returning : persona.greeting;
    const t = setTimeout(() => say(line, "excited", 6500), 1800);
    return () => clearTimeout(t);
  }, [pid, persona.greeting, persona.night, persona.returning, say]);

  // Which section is being read (the guide flies to a new spot for each).
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting)[0];
        if (hit) setSection(Math.max(0, SECTION_ORDER.indexOf(hit.target.id)));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTION_ORDER.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Very fast scrolling gets one comment per visit.
  useEffect(() => {
    let lastY = window.scrollY;
    let lastT = performance.now();
    let warned = false;
    const on = () => {
      const now = performance.now();
      const v = Math.abs(window.scrollY - lastY) / Math.max(1, now - lastT);
      lastY = window.scrollY;
      lastT = now;
      if (!warned && v > 9 && window.scrollY > 1500 && !chatOpenRef.current) {
        warned = true;
        say(persona.speedy, "excited", 3800);
      }
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [persona.speedy, say]);

  // Opening a project card gets a reaction.
  useEffect(() => {
    let last = 0;
    let i = 0;
    const on = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (!t?.closest("#projects") || !t.closest("article, [data-project-id], button, a")) return;
      if (t.closest(".ag-root") || chatOpenRef.current || Date.now() - last < 8000) return;
      last = Date.now();
      setTimeout(() => say(persona.projectOpen[i++ % persona.projectOpen.length], "excited", 3800), 350);
    };
    document.addEventListener("click", on, true);
    return () => document.removeEventListener("click", on, true);
  }, [persona.projectOpen, say]);

  // A cheerful line the first time each section comes into view.
  useEffect(() => {
    const said = new Set<string>();
    try {
      JSON.parse(sessionStorage.getItem(`agent-said:${pid}`) ?? "[]").forEach((x: string) => said.add(x));
    } catch {}
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          const id = en.target.id as SectionId;
          const line = persona.sections[id];
          if (!en.isIntersecting || !line || said.has(id) || chatOpenRef.current) continue;
          said.add(id);
          try {
            sessionStorage.setItem(`agent-said:${pid}`, JSON.stringify([...said]));
          } catch {}
          setTimeout(() => !chatOpenRef.current && say(line, "excited", 4800), 900);
        }
      },
      { rootMargin: "-40% 0px -40% 0px" },
    );
    Object.keys(persona.sections).forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [pid, persona.sections, say]);

  // Idle → sleepy.
  useEffect(() => {
    let idle: ReturnType<typeof setTimeout>;
    let asleep = false;
    const arm = () => {
      clearTimeout(idle);
      if (asleep) {
        asleep = false;
        say(persona.wake, "excited", 3200);
      }
      idle = setTimeout(() => {
        if (chatOpenRef.current) return;
        asleep = true;
        say(persona.sleepy, "sleepy", 4500);
        setTimeout(() => asleep && setMood("sleepy"), 4600);
      }, IDLE_MS);
    };
    const evs = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
    evs.forEach((e) => window.addEventListener(e, arm, { passive: true }));
    arm();
    return () => {
      clearTimeout(idle);
      evs.forEach((e) => window.removeEventListener(e, arm));
    };
  }, [persona.sleepy, persona.wake, say]);

  useEffect(() => () => clearTimeout(bubbleTimer.current), []);

  const pokeIdx = useRef(0);
  const pokeTimes = useRef<number[]>([]);
  function poke() {
    const now = Date.now();
    pokeTimes.current = [...pokeTimes.current.filter((t) => now - t < 1500), now];
    if (pokeTimes.current.length >= 2) say(persona.poke[pokeIdx.current++ % persona.poke.length], "excited", 3200);
    else openChat();
  }

  function hide(v: boolean) {
    setHidden(v);
    if (v) {
      setChatOpen(false);
      setBubble(null);
    }
    try {
      if (v) sessionStorage.setItem(`agent-hidden:${pid}`, "1");
      else sessionStorage.removeItem(`agent-hidden:${pid}`);
    } catch {}
  }

  const faceMood: AgentMood = thinking ? "thinking" : mood;

  return (
    <div className="ag-root" data-ag-theme={pid}>

      {/* The guide */}
      <motion.div
        ref={floatRef}
        className="ag-float"
        data-flying={float.flying || undefined}
        style={{ x: float.x, y: float.y }}
      >
      <AnimatePresence>
        {!hidden && !chatOpen && (
          <motion.div
            className="ag-dock"
            initial={{ opacity: 0, y: 30, scale: 0.6 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.6, transition: { duration: 0.2 } }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
          >
            <AnimatePresence>
              {bubble && (
                <motion.div
                  key={bubble.id}
                  className="ag-bubble"
                  initial={{ opacity: 0, y: 10, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.9, transition: { duration: 0.15 } }}
                  transition={{ type: "spring", stiffness: 420, damping: 22 }}
                >
                  <button type="button" className="ag-bubble-text" onClick={() => openChat()}>
                    {bubble.text}
                    <span className="ag-bubble-cta">Ask {persona.name} →</span>
                  </button>
                  <button type="button" className="ag-bubble-x" onClick={() => setBubble(null)} aria-label="Dismiss">
                    <X className="ag-ico" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
            <button
              type="button"
              className="ag-guide"
              onClick={poke}
              aria-label={`Chat with ${persona.name}, the AI portfolio guide`}
              title={`Chat with ${persona.name}`}
            >
              <motion.span className="ag-tilt" style={{ rotate: float.tilt }}>
                <span key={hop} className="ag-hop">
                  <Character persona={pid} mood={faceMood} className="ag-guide-svg" />
                </span>
              </motion.span>
              <span className="ag-guide-tag" aria-hidden>
                Ask {persona.name}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      </motion.div>

      {hidden && !chatOpen && (
        <button type="button" className="ag-unhide" onClick={() => hide(false)}>
          <Character persona={pid} mood="happy" className="ag-unhide-svg" /> Show {persona.name}
        </button>
      )}

      <AgentChat
        persona={pid}
        open={chatOpen}
        onClose={() => setChatOpen(false)}
        onHide={() => hide(true)}
        mood={faceMood}
        thinking={thinking}
        setThinking={setThinking}
        run={run}
        takePending={() => {
          const p = pending.current;
          pending.current = null;
          return p;
        }}
      />

      {resume && <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} href={resume} />}
    </div>
  );
}

function AgentChat({
  persona: pid,
  open,
  onClose,
  onHide,
  mood,
  thinking,
  setThinking,
  run,
  takePending,
}: {
  persona: ClientPersonaId;
  open: boolean;
  onClose: () => void;
  onHide: () => void;
  mood: AgentMood;
  thinking: boolean;
  setThinking: (v: boolean) => void;
  run: (a: MochiAction) => boolean;
  takePending: () => string | null;
}) {
  const persona = CLIENT_PERSONAS[pid];
  const INTRO: Msg = { role: "assistant", content: persona.intro };
  const storeKey = `agent-chat:${pid}`;
  const [messages, setMessages] = useState<Msg[]>([INTRO]);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"ai" | "offline" | "unknown">("unknown");
  const [streaming, setStreaming] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(storeKey);
      if (saved) setMessages(JSON.parse(saved));
    } catch {}
  }, [storeKey]);
  useEffect(() => {
    if (streaming) return;
    try {
      sessionStorage.setItem(storeKey, JSON.stringify(messages.slice(-30)));
    } catch {}
  }, [messages, streaming, storeKey]);

  useEffect(() => {
    if (!open || mode !== "unknown") return;
    fetch("/api/mochi")
      .then((r) => r.json())
      .then((d) => setMode(d.mode === "ai" ? "ai" : "offline"))
      .catch(() => setMode("offline"));
  }, [open, mode]);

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
          body: JSON.stringify({ persona: pid, messages: history.slice(-16).map(({ role, content }) => ({ role, content })) }),
          signal: controller.signal,
        });
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(
            err.error === "rate_limited"
              ? "I need a tiny breather. Too many questions at once! Try again in a few minutes."
              : err.error === "message_too_long"
                ? `That's a lot of words! Keep it under ${MAX_LEN} characters?`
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
        const phone = window.matchMedia(phoneQuery).matches;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          acc += decoder.decode(value, { stream: true });
          setThinking(false);
          const { text, actions } = decodeReply(acc);
          for (; seen < actions.length; seen++) {
            const a = actions[seen];
            const auto = a.type === "open_resume" || (!phone && (a.type === "scroll_to_section" || a.type === "open_project"));
            if (auto && run(a)) ran.push(seen);
          }
          update((m) => ({ ...m, content: text, offline, actions, ran: [...ran] }));
        }
        const final = decodeReply(acc);
        if (!final.text && !final.actions.length) throw new Error("I blanked. Ask me again?");
      } catch (e) {
        if ((e as Error).name === "AbortError") update((m) => (m.content ? m : { ...m, content: "(Stopped.)", error: true }));
        else update((m) => ({ ...m, content: (e as Error).message || "Something went wrong. Try again?", error: true }));
      } finally {
        setStreaming(false);
        setThinking(false);
        abortRef.current = null;
      }
    },
    [messages, streaming, setThinking, pid, run],
  );

  useEffect(() => {
    if (!open || streaming) return;
    const p = takePending();
    if (p) send(p);
  }, [open, streaming, takePending, send]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 250);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  const showStarters = !messages.some((m) => m.role === "user");

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-label={`Chat with ${persona.name}`}
          className="ag-chat"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96, transition: { duration: 0.18 } }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
        >
          <header className="ag-chat-head">
            <span className="ag-avatar">
              <Character persona={pid} mood={mood} className="ag-avatar-svg" />
            </span>
            <div className="ag-head-text">
              <p className="ag-name">{persona.name}</p>
              <p className="ag-status">
                {mode === "ai" ? (
                  <>
                    <span className="ag-dot ag-dot-live" /> Online · {persona.role}
                  </>
                ) : mode === "offline" ? (
                  <>
                    <span className="ag-dot ag-dot-off" /> Offline mode
                  </>
                ) : (
                  "Connecting…"
                )}
              </p>
            </div>
            <button
              type="button"
              className="ag-icon-btn"
              onClick={() => {
                abortRef.current?.abort();
                setMessages([INTRO]);
              }}
              aria-label="Clear chat"
              title="Clear chat"
            >
              <Trash2 className="ag-ico" />
            </button>
            <button type="button" className="ag-icon-btn" onClick={onHide} aria-label={`Hide ${persona.name}`} title={`Hide ${persona.name}`}>
              <EyeOff className="ag-ico" />
            </button>
            <button type="button" className="ag-icon-btn ag-close" onClick={onClose} aria-label="Close chat">
              <X className="ag-ico" />
            </button>
          </header>

          {mode === "offline" && (
            <p className="ag-note">The AI isn&apos;t connected on this server, so I answer from Shreya&apos;s portfolio notes. Same facts, fewer jokes.</p>
          )}

          <div ref={listRef} className="ag-list" aria-live="polite">
            {messages.map((m, i) => (
              <ChatBubble
                key={i}
                m={m}
                name={persona.name}
                onAction={(a) => {
                  if (window.matchMedia(phoneQuery).matches && a.type !== "open_resume") {
                    onClose();
                    setTimeout(() => run(a), 260);
                  } else run(a);
                }}
              />
            ))}
            {thinking && (
              <div className="ag-typing" aria-label={`${persona.name} is typing`}>
                <i />
                <i />
                <i />
              </div>
            )}
            {showStarters && (
              <div className="ag-starters">
                <p>
                  <Sparkles className="ag-ico" aria-hidden /> Try asking
                </p>
                <ul>
                  {persona.starters.map((s) => (
                    <li key={s}>
                      <button type="button" onClick={() => send(s)}>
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
                className="ag-retry"
                onClick={() => {
                  setMessages((all) => all.slice(0, -2));
                  send(lastUser.content);
                }}
              >
                <RotateCcw className="ag-ico" /> Retry
              </button>
            )}
          </div>

          <form
            className="ag-form"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <div className="ag-input-wrap">
              <label htmlFor={`ag-input-${pid}`} className="ag-sr">
                Ask {persona.name} a question
              </label>
              <textarea
                id={`ag-input-${pid}`}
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
                placeholder="Ask about projects, internships, research…"
              />
              {streaming ? (
                <button type="button" className="ag-send" onClick={() => abortRef.current?.abort()} aria-label="Stop answer">
                  <span className="ag-stop" />
                </button>
              ) : (
                <button type="submit" className="ag-send" disabled={!input.trim()} aria-label="Send">
                  <SendHorizonal className="ag-ico" />
                </button>
              )}
            </div>
            <p className="ag-fine">{persona.name} answers only from Shreya&apos;s portfolio and can make mistakes. Don&apos;t share personal details here.</p>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ChatBubble({ m, name, onAction }: { m: Msg; name: string; onAction: (a: MochiAction) => void }) {
  if (m.role === "user") return <p className="ag-msg ag-user">{m.content}</p>;
  if (!m.content && !m.actions?.length) return null;
  return (
    <div className="ag-bot-wrap">
      {m.content && (
        <div className={`ag-msg ag-bot${m.error ? " ag-err" : ""}`}>
          <RichText text={m.content} />
          {m.offline && <p className="ag-offline-tag">Offline answer</p>}
        </div>
      )}
      {!!m.actions?.length && (
        <ul className="ag-chips" aria-label={`${name}'s actions`}>
          {m.actions.map((a, i) => {
            if (a.type === "set_pro_mode") return null;
            if (a.type === "show_link") {
              const l = linkTarget[a.link];
              const external = /^https?:/.test(l.href);
              return (
                <li key={i}>
                  <a href={l.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...(l.download ? { download: "" } : {})} className="ag-chip ag-chip-link">
                    {l.label} <ArrowUpRight className="ag-ico" />
                  </a>
                </li>
              );
            }
            const done = m.ran?.includes(i);
            return (
              <li key={i}>
                <button type="button" onClick={() => onAction(a)} className={`ag-chip${done ? " is-done" : ""}`}>
                  {done ? <Check className="ag-ico" /> : <MousePointerClick className="ag-ico" />}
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

function ResumeModal({ open, onClose, href }: { open: boolean; onClose: () => void; href: string }) {
  const [inline, setInline] = useState(true);
  useEffect(() => {
    if (!open) return;
    const nav = navigator as Navigator & { pdfViewerEnabled?: boolean };
    setInline(nav.pdfViewerEnabled !== false && !window.matchMedia("(max-width: 767px), (pointer: coarse)").matches);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="ag-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Shreya's resume"
            className="ag-modal-card"
            initial={{ y: 24, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 16, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
          >
            <header>
              <p className="ag-name">Resume</p>
              <a className="ag-chip" href={href} download>
                <Download className="ag-ico" /> Download
              </a>
              <a className="ag-chip" href={href} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="ag-ico" /> New tab
              </a>
              <button type="button" className="ag-icon-btn" onClick={onClose} aria-label="Close resume" autoFocus>
                <X className="ag-ico" />
              </button>
            </header>
            {inline ? (
              <iframe src={`${href}#view=FitH`} title="Shreya Sudhakar's resume" className="ag-pdf" />
            ) : (
              <p className="ag-pdf-fallback">Your browser can&apos;t show PDFs inside the page. Use Download or New tab above.</p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Minimal, safe formatting: paragraphs, "- " bullets, **bold** and http(s) links. No HTML is injected. */
function RichText({ text }: { text: string }) {
  return (
    <div className="ag-rich">
      {text.split(/\n{2,}/).map((b, i) => {
        const lines = b.split("\n");
        if (lines.every((l) => /^\s*[-•*]\s+/.test(l)))
          return (
            <ul key={i}>
              {lines.map((l, j) => (
                <li key={j}>
                  <Inline text={l.replace(/^\s*[-•*]\s+/, "")} />
                </li>
              ))}
            </ul>
          );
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
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s)]+)/g).map((p, i) => {
        if (/^\*\*[^*]+\*\*$/.test(p)) return <strong key={i}>{p.slice(2, -2)}</strong>;
        if (/^https?:\/\//.test(p)) {
          const url = p.replace(/[.,;:!?]+$/, "");
          return (
            <Fragment key={i}>
              <a href={url} target="_blank" rel="noopener noreferrer">
                {url.replace(/^https?:\/\/(www\.)?/, "")}
              </a>
              {p.slice(url.length)}
            </Fragment>
          );
        }
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}
