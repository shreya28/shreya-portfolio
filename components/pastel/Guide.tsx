"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useSpring } from "framer-motion";
import { MessageCircleHeart, X } from "lucide-react";
import { guideLines, pastelNav, pick, reactions, type MochiLine } from "@/content/pastel";
import { Bunny } from "./Bunny";
import { useMochi } from "./MochiContext";

const STAGE_MIN_WIDTH = 1024; // stages are only reserved in the layout from lg up
const CHAT_W = 404; // chat panel width + gap, so Mochi can stand beside it
const NAV_H = 76;

/**
 * Mochi the guide. On desktop she walks to a reserved, empty "stage" next to
 * each section heading (any element with data-mochi-spot). She stands at the
 * stage's bottom-right corner and her speech bubble fills the rest of the
 * stage, so it can never cover page text. Off-stage (between sections, on
 * phones, while the chat is open) she rests in a corner and never shows a
 * bubble there: a dot says she has something to say. Clicking her opens the chat.
 */
export function Guide() {
  const { bubble, mood, chatOpen, hidden, say, dismiss, openChat, poke, setHidden } = useMochi();
  const reduce = useReducedMotion();

  const [ready, setReady] = useState(false);
  const [active, setActive] = useState("home");
  const [walking, setWalking] = useState(false);
  const [facing, setFacing] = useState<1 | -1>(-1);
  const [stage, setStage] = useState<{ w: number; h: number } | null>(null);
  const [traveling, setTraveling] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const [greeting, setGreeting] = useState(true);
  const [tip, setTip] = useState(false);
  const [party, setParty] = useState(0);
  const [proxy, setProxy] = useState(false);

  const spring = { stiffness: 60, damping: 17, mass: 1 };
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const size = useSpring(84, { stiffness: 120, damping: 20 });

  const seen = useRef(new Set<string>());
  const travelKey = useRef("");
  const travelingRef = useRef(false);
  const targetRef = useRef({ x: 0, y: 0 });
  const activeRef = useRef(active);
  activeRef.current = active;
  const chatRef = useRef(chatOpen);
  chatRef.current = chatOpen;
  const readyRef = useRef(false);

  // ---- Where should Mochi be? ----
  const place = useCallback(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    setNarrow(w < 640);
    const restSize = w < 640 ? 58 : w < STAGE_MIN_WIDTH ? 66 : 72;

    let s = restSize;
    let target = { x: w - s - 14, y: h - s - 16 };
    let key = "rest";
    let onStage: { w: number; h: number } | null = null;

    if (chatRef.current && w >= 640) {
      // Walk over and stand next to the chat panel.
      target = { x: w - CHAT_W - s, y: h - s - 18 };
      key = "chat";
    } else if (!chatRef.current && w >= STAGE_MIN_WIDTH) {
      const spot = document.querySelector<HTMLElement>(`[data-mochi-spot="${activeRef.current}"]`);
      if (spot) {
        const r = spot.getBoundingClientRect();
        const stageSize = Number(spot.dataset.mochiSize) || 84;
        const fits = r.width > 0 && r.bottom - stageSize > NAV_H && r.bottom < h - 6;
        if (fits) {
          s = stageSize;
          target = { x: r.right - s, y: r.bottom - s };
          key = `spot:${activeRef.current}`;
          // The bubble may only use the part of the stage that is on screen, below the nav.
          onStage = { w: Math.min(r.width, 340), h: r.bottom - s - Math.max(r.top, NAV_H) - 10 };
        } else if (activeRef.current === "home" && r.width > 0 && r.bottom > NAV_H && r.top < h) {
          // Hero is on screen but her spot doesn't fully fit: the hero's own Mochi
          // stands in, so don't show a second one in the corner.
          key = "proxy";
        }
      }
    }

    setStage(onStage);
    targetRef.current = target;
    setProxy(key === "proxy");
    // Lets the hero show its own Mochi whenever the guide isn't standing in it.
    document.documentElement.dataset.mochiAt = key;

    if (!readyRef.current || reduce) {
      x.jump(target.x);
      y.jump(target.y);
      size.jump(s);
      travelKey.current = key;
      readyRef.current = true;
      setReady(true);
      return;
    }
    size.set(s);
    if (key !== travelKey.current) {
      travelKey.current = key;
      travelingRef.current = true;
      setTraveling(true);
      const dx = target.x - x.get();
      if (Math.abs(dx) > 4) setFacing(dx > 0 ? 1 : -1);
    }
    if (travelingRef.current) {
      x.set(target.x);
      y.set(target.y);
    } else {
      // Already on this spot: stick to it while the page scrolls.
      x.jump(target.x);
      y.jump(target.y);
    }
  }, [reduce, x, y, size]);

  const onMotion = () => {
    // She hops only while walking to a section's stage; heading back to the corner she glides quietly.
    const moving = travelKey.current.startsWith("spot:") && Math.hypot(x.getVelocity(), y.getVelocity()) > 30;
    setWalking((v) => (v === moving ? v : moving));
    const t = targetRef.current;
    if (travelingRef.current && !moving && Math.abs(x.get() - t.x) < 1.5 && Math.abs(y.get() - t.y) < 1.5) {
      travelingRef.current = false;
      setTraveling(false);
      setFacing(-1);
    }
  };
  useMotionValueEvent(x, "change", onMotion);
  useMotionValueEvent(y, "change", onMotion);

  useEffect(() => {
    place();
    let lastY = window.scrollY;
    let lastT = performance.now();
    let warned = false;
    const onScroll = () => {
      place();
      // Very fast scrolling gets one comment per visit.
      const now = performance.now();
      const v = Math.abs(window.scrollY - lastY) / Math.max(1, now - lastT);
      lastY = window.scrollY;
      lastT = now;
      if (!warned && v > 9 && window.scrollY > 1500) {
        warned = true;
        say(reactions.speedy, { ms: 3500, auto: true });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", place);
    };
  }, [place, say]);

  useEffect(() => {
    if (hidden) document.documentElement.dataset.mochiAt = "hidden";
    else place();
  }, [active, chatOpen, hidden, place]);

  // ---- Which section is being read? ----
  useEffect(() => {
    const els = pastelNav.map((n) => document.getElementById(n.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-38% 0px -55% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  // ---- Greeting: first visit, returning visitor, or a night owl ----
  useEffect(() => {
    let visits = 1;
    try {
      visits = Number(localStorage.getItem("mochi-visits") || 0) + 1;
      localStorage.setItem("mochi-visits", String(visits));
    } catch {}
    const hour = new Date().getHours();
    const line = hour >= 23 || hour < 5 ? reactions.night : visits > 1 ? reactions.returning : pick(guideLines.home);
    const t = setTimeout(() => {
      seen.current.add("home");
      if (activeRef.current === "home") say(line, { ms: 7500, auto: true });
    }, 1100);
    const g = setTimeout(() => setGreeting(false), 4500);
    return () => {
      clearTimeout(t);
      clearTimeout(g);
    };
  }, [say]);

  // ---- Speak once per section, after the reader settles there ----
  useEffect(() => {
    if (hidden || seen.current.has(active)) return;
    const t = setTimeout(() => {
      seen.current.add(active);
      const line = guideLines[active];
      if (line) say(pick(line), { auto: true });
    }, 900);
    return () => clearTimeout(t);
  }, [active, hidden, say]);

  // ---- Spontaneous chatter and little reactions ----
  const bubbleRef = useRef(bubble);
  bubbleRef.current = bubble;
  const stageRef = useRef(stage);
  stageRef.current = stage;
  const hiddenRef = useRef(hidden);
  hiddenRef.current = hidden;
  const lastQuip = useRef(0);
  const order = useRef<Record<string, number>>({});

  /** Says a line only when Mochi is free to: no other bubble, chat closed, a stage to talk on. */
  const quip = useCallback(
    (key: string, lines: MochiLine | MochiLine[], { cooldown = 12_000, needStage = true, ms = 5200 } = {}) => {
      const now = Date.now();
      if (bubbleRef.current || chatRef.current || hiddenRef.current || travelingRef.current) return;
      if (needStage && (!stageRef.current || stageRef.current.h <= 56)) return;
      if (now - lastQuip.current < cooldown) return;
      lastQuip.current = now;
      let line: MochiLine;
      if (Array.isArray(lines)) {
        const i = order.current[key] ?? Math.floor(Math.random() * lines.length);
        order.current[key] = i + 1;
        line = lines[i % lines.length];
      } else line = lines;
      say(line, { ms, auto: true });
    },
    [say],
  );

  // Every so often, while you read, she says something on her own.
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      quip("chatter", reactions.chatter, { cooldown: 14_000, ms: 6000 });
      t = setTimeout(tick, 18_000 + Math.random() * 14_000);
    };
    t = setTimeout(tick, 14_000);
    return () => clearTimeout(t);
  }, [quip]);

  // Hovering the CGPA badge, the internships card or a tech bubble gets a comment.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const on = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-mochi-react]");
      clearTimeout(timer);
      if (!el) return;
      const key = el.dataset.mochiReact as "cgpa" | "internships" | "tech";
      timer = setTimeout(() => quip(key, reactions[key], { cooldown: 9000, ms: 4200 }), 600);
    };
    document.addEventListener("mouseover", on);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseover", on);
    };
  }, [quip]);

  // Leaving the tab and coming back, or copying text from the page.
  useEffect(() => {
    let leftAt = 0;
    const onVis = () => {
      if (document.hidden) leftAt = Date.now();
      else if (leftAt && Date.now() - leftAt > 8000) setTimeout(() => quip("tabBack", reactions.tabBack, { cooldown: 0, needStage: false }), 500);
    };
    const onCopy = (e: ClipboardEvent) => {
      if ((e.target as Element | null)?.closest?.("input, textarea, .mochi-chat")) return;
      quip("copyText", reactions.copyText, { cooldown: 30_000 });
    };
    document.addEventListener("visibilitychange", onVis);
    document.addEventListener("copy", onCopy);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      document.removeEventListener("copy", onCopy);
    };
  }, [quip]);

  // Hovering over Mochi herself.
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const onHoverMochi = () => {
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => quip("hover", reactions.hover, { cooldown: 25_000, ms: 3800 }), 900);
  };
  const onLeaveMochi = () => clearTimeout(hoverTimer.current);

  // A bubble that can't be shown (no free stage) becomes a "tap me" dot instead.
  const showBubble = !!bubble && !!stage && !traveling && !chatOpen && stage.h > 56;
  useEffect(() => {
    if (bubble && !showBubble && !chatOpen) setTip(true);
  }, [bubble, showBubble, chatOpen]);
  useEffect(() => {
    if (chatOpen) setTip(false);
  }, [chatOpen]);

  // Celebrations (e.g. flipping an achievement card) throw confetti.
  useEffect(() => {
    const onParty = () => setParty((p) => p + 1);
    window.addEventListener("mochi-party", onParty);
    return () => window.removeEventListener("mochi-party", onParty);
  }, []);

  if (hidden) {
    return (
      <button
        type="button"
        onClick={() => setHidden(false)}
        className="glass fixed bottom-4 right-4 z-40 inline-flex h-11 items-center gap-2 rounded-full pl-2 pr-4 text-sm font-semibold text-ink"
        aria-label="Bring back Mochi, the portfolio guide"
      >
        <Bunny className="size-8" />
        Bring Mochi back
      </button>
    );
  }

  // Resting in the corner (no stage) she stays calm: no jumping, giggling or waving that
  // would distract someone reading. The full animations play only on a stage beside a heading.
  const resting = !stage;
  const calmMood = resting && mood !== "sleepy" && mood !== "thinking" ? "happy" : mood;
  const waving = !resting && (greeting || active === "contact" || mood === "excited");

  function onClick() {
    if (chatOpen) {
      poke();
      return;
    }
    setTip(false);
    openChat();
  }

  return (
    <motion.div
      className="mochi-guide fixed left-0 top-0 z-40"
      style={{
        x,
        y,
        width: size,
        height: size,
        opacity: ready && !(chatOpen && narrow) && !proxy ? 1 : 0,
        pointerEvents: proxy ? "none" : undefined,
      }}
    >
      <button
        type="button"
        onClick={onClick}
        onMouseEnter={onHoverMochi}
        onMouseLeave={onLeaveMochi}
        tabIndex={(chatOpen && narrow) || proxy ? -1 : undefined}
        aria-label={chatOpen ? "Poke Mochi" : tip ? "Mochi has something to say. Open the chat with Mochi." : "Open the chat with Mochi, your AI portfolio guide"}
        className="group relative block size-full rounded-full"
      >
        {tip && !chatOpen && (
          <span aria-hidden className="absolute -right-0.5 top-1 z-10 flex size-4">
            <span className="absolute inset-0 animate-ping rounded-full bg-bubblegum opacity-70" />
            <span className="relative size-4 rounded-full border-2 border-cream bg-hot" />
          </span>
        )}
        <Bunny
          className="size-full drop-shadow-[0_8px_12px_rgb(64_52_79/0.16)] transition-transform duration-300 group-hover:-translate-y-1 group-active:scale-95"
          walking={walking}
          waving={waving && !walking}
          facing={facing}
          mood={walking ? "happy" : calmMood}
        />
        {!chatOpen && !walking && !showBubble && (
          <span className="pointer-events-none absolute -bottom-1 left-1/2 hidden -translate-x-1/2 translate-y-full whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-[11px] font-semibold text-cream opacity-0 transition-opacity group-hover:opacity-100 sm:block">
            <MessageCircleHeart className="mr-1 inline size-3" aria-hidden />
            Chat with me
          </span>
        )}
      </button>

      {party > 0 && <Confetti key={party} />}

      <AnimatePresence>
        {showBubble && bubble && stage && (
          <motion.div
            key={bubble.id}
            role="status"
            initial={{ opacity: 0, y: 8, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }}
            transition={{ type: "spring", stiffness: 380, damping: 24 }}
            style={{ width: Math.max(stage.w, 220), maxHeight: stage.h }}
            className="absolute bottom-full right-0 mb-2.5 origin-bottom-right overflow-hidden rounded-[22px] rounded-br-md border-2 border-ink bg-cream px-4 py-3 text-left text-[14.5px] font-medium leading-snug text-ink shadow-[4px_5px_0_var(--ink)]"
          >
            <p className="pr-5">{bubble.text}</p>
            <button
              type="button"
              onClick={dismiss}
              aria-label="Close Mochi's message"
              className="absolute right-1.5 top-1.5 grid size-6 place-items-center rounded-full text-ink-faint hover:bg-lavender hover:text-ink"
            >
              <X className="size-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function Confetti() {
  const colors = ["#FFB8D2", "#DCCBFF", "#BDE6FF", "#FFF0A8", "#BCEFD9", "#FFCDB8", "#F25C96"];
  return (
    <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/3">
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        const d = 60 + (i % 4) * 18;
        return (
          <span
            key={i}
            className="confetti"
            style={
              {
                "--dx": `${Math.cos(a) * d}px`,
                "--dy": `${Math.sin(a) * d - 30}px`,
                "--rot": `${i * 47}deg`,
                background: colors[i % colors.length],
                animationDelay: `${(i % 3) * 30}ms`,
              } as React.CSSProperties
            }
          />
        );
      })}
    </span>
  );
}
