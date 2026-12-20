"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { pick, reactions, type MochiLine } from "@/content/pastel";
import type { Mood } from "./Bunny";

type Bubble = MochiLine & { id: number; auto: boolean };
type ReactionKey = keyof typeof reactions;

type MochiState = {
  bubble: Bubble | null;
  mood: Mood;
  chatOpen: boolean;
  pendingPrompt: string | null;
  pro: boolean;
  hidden: boolean;
  thinking: boolean;
  say: (line: MochiLine, opts?: { ms?: number; auto?: boolean }) => void;
  dismiss: () => void;
  react: (key: ReactionKey) => void;
  poke: () => void;
  openChat: (prompt?: string) => void;
  closeChat: () => void;
  takePrompt: () => string | null;
  setThinking: (v: boolean) => void;
  setPro: (v: boolean) => void;
  setHidden: (v: boolean) => void;
};

const Ctx = createContext<MochiState | null>(null);

export function useMochi() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useMochi must be used inside <MochiProvider>");
  return c;
}

/** Same as useMochi, but safe to call from components that may render outside the provider. */
export function useMochiMaybe() {
  return useContext(Ctx);
}

const PRO_KEY = "mochi-pro";
const HIDE_KEY = "mochi-hidden";
const IDLE_MS = 35_000;

export function MochiProvider({ children }: { children: React.ReactNode }) {
  const [bubble, setBubble] = useState<Bubble | null>(null);
  const [mood, setMood] = useState<Mood>("happy");
  const [chatOpen, setChatOpen] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);
  const [pro, setProState] = useState(false);
  const [hidden, setHiddenState] = useState(false);
  const [thinking, setThinking] = useState(false);

  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const counter = useRef(0);
  const rotation = useRef<Record<string, number>>({});
  const pokes = useRef<number[]>([]);
  const sleeping = useRef(false);
  const proRef = useRef(pro);
  proRef.current = pro;

  const say = useCallback((line: MochiLine, { ms = 6500, auto = false }: { ms?: number; auto?: boolean } = {}) => {
    if (auto && proRef.current) return; // professional mode: no unprompted chatter
    clearTimeout(timer.current);
    sleeping.current = false;
    setBubble({ ...line, id: ++counter.current, auto });
    setMood(line.mood ?? "happy");
    timer.current = setTimeout(() => {
      setBubble(null);
      setMood("happy");
    }, ms);
  }, []);

  const dismiss = useCallback(() => {
    clearTimeout(timer.current);
    setBubble(null);
    setMood("happy");
  }, []);

  const react = useCallback(
    (key: ReactionKey) => {
      const entry = reactions[key] as MochiLine | MochiLine[];
      if (Array.isArray(entry)) {
        const i = rotation.current[key] ?? 0;
        rotation.current[key] = i + 1;
        say(entry[i % entry.length]);
      } else say(entry);
    },
    [say],
  );

  const poke = useCallback(() => {
    const now = Date.now();
    pokes.current = [...pokes.current.filter((t) => now - t < 3000), now];
    if (pokes.current.length >= 4) {
      pokes.current = [];
      say(reactions.pokedTooMuch);
    } else react("poke");
  }, [react, say]);

  const openChat = useCallback((prompt?: string) => {
    if (prompt) setPendingPrompt(prompt);
    setChatOpen(true);
    setHiddenState(false);
  }, []);
  const closeChat = useCallback(() => setChatOpen(false), []);
  const takePrompt = useCallback(() => {
    const p = pendingPrompt;
    setPendingPrompt(null);
    return p;
  }, [pendingPrompt]);

  const setPro = useCallback(
    (v: boolean) => {
      setProState(v);
      document.documentElement.dataset.pro = v ? "on" : "off";
      try {
        localStorage.setItem(PRO_KEY, v ? "1" : "0");
      } catch {}
      say(v ? reactions.proOn : reactions.proOff, { ms: 5000 });
    },
    [say],
  );

  const setHidden = useCallback((v: boolean) => {
    setHiddenState(v);
    if (v) setBubble(null);
    try {
      if (v) sessionStorage.setItem(HIDE_KEY, "1");
      else sessionStorage.removeItem(HIDE_KEY);
    } catch {}
  }, []);

  // Restore preferences.
  useEffect(() => {
    try {
      if (localStorage.getItem(PRO_KEY) === "1") {
        setProState(true);
        document.documentElement.dataset.pro = "on";
      }
      if (sessionStorage.getItem(HIDE_KEY) === "1") setHiddenState(true);
    } catch {}
  }, []);

  // Idle → sleepy. Any input wakes her up with an excuse.
  useEffect(() => {
    let idle: ReturnType<typeof setTimeout>;
    const arm = () => {
      clearTimeout(idle);
      idle = setTimeout(() => {
        if (proRef.current) return;
        sleeping.current = true;
        setMood("sleepy");
      }, IDLE_MS);
    };
    const wake = () => {
      if (sleeping.current) {
        sleeping.current = false;
        say(pick(reactions.wakeUp), { ms: 4000, auto: true });
      }
      arm();
    };
    const events = ["pointerdown", "keydown", "wheel", "touchstart", "mousemove"] as const;
    events.forEach((e) => window.addEventListener(e, wake, { passive: true }));
    arm();
    return () => {
      clearTimeout(idle);
      events.forEach((e) => window.removeEventListener(e, wake));
    };
  }, [say]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const value = useMemo<MochiState>(
    () => ({
      bubble,
      mood: thinking ? "thinking" : mood,
      chatOpen,
      pendingPrompt,
      pro,
      hidden,
      thinking,
      say,
      dismiss,
      react,
      poke,
      openChat,
      closeChat,
      takePrompt,
      setThinking,
      setPro,
      setHidden,
    }),
    [bubble, mood, thinking, chatOpen, pendingPrompt, pro, hidden, say, dismiss, react, poke, openChat, closeChat, takePrompt, setPro, setHidden],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
