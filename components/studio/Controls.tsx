"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Moon, Search, Sun } from "lucide-react";
import { THEME_EVENT, copyText, currentTheme, openPalette, setTheme, type Theme } from "./client";

/** Shows ⌘ on Apple devices, Ctrl elsewhere. */
export function ShortcutKey({ className = "" }: { className?: string }) {
  const [mod, setMod] = useState("Ctrl");
  useEffect(() => {
    if (/Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent)) setMod("⌘");
  }, []);
  return (
    <kbd className={`rounded-md border border-line bg-bg px-1.5 py-0.5 font-mono text-[11px] text-muted ${className}`}>
      {mod} K
    </kbd>
  );
}

export function PaletteButton({ variant }: { variant: "wide" | "icon" }) {
  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={openPalette}
        aria-label="Search and jump to"
        className="grid size-10 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-fg"
      >
        <Search className="size-[18px]" />
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={openPalette}
      className="flex w-full items-center gap-2.5 rounded-xl border border-line bg-surface px-3 py-2.5 text-left text-sm text-muted transition-colors hover:border-line-strong hover:text-fg"
    >
      <Search className="size-4" />
      <span className="flex-1">Search or jump to…</span>
      <ShortcutKey />
    </button>
  );
}

export function ThemeToggle() {
  const [theme, setLocal] = useState<Theme>("dark");
  useEffect(() => {
    setLocal(currentTheme());
    const on = (e: Event) => setLocal((e as CustomEvent<Theme>).detail);
    window.addEventListener(THEME_EVENT, on);
    return () => window.removeEventListener(THEME_EVENT, on);
  }, []);
  const next: Theme = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setTheme(next, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className="grid size-10 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-fg"
    >
      {theme === "dark" ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
    </button>
  );
}

export function CopyEmail({ email, variant }: { email: string; variant: "icon" | "row" }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    if (await copyText(email)) {
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } else {
      window.location.href = `mailto:${email}`;
    }
  }

  const Icon = copied ? Check : Copy;
  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Email copied" : "Copy email address"}
        title={copied ? "Copied" : "Copy email"}
        className="grid size-10 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-fg"
      >
        <Icon className={`size-[18px] ${copied ? "text-accent" : ""}`} />
      </button>
    );
  }
  return (
    <div className="flex items-center gap-2 rounded-xl border border-line bg-surface p-1.5 pl-4">
      <a href={`mailto:${email}`} className="min-w-0 flex-1 truncate text-[15px] font-medium hover:text-accent">
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg px-3 text-sm font-medium transition-colors ${
          copied ? "bg-accent-soft text-accent" : "bg-surface-2 text-fg hover:bg-line-strong"
        }`}
      >
        <Icon className="size-4" />
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
