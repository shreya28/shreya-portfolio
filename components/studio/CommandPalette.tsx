"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Copy,
  CornerDownLeft,
  Download,
  Hash,
  Mail,
  Palette,
  Search,
  SunMoon,
  type LucideIcon,
} from "lucide-react";
import { PALETTE_EVENT, copyText, currentTheme, scrollToSection, setTheme } from "./client";

type Cmd = { id: string; group: string; label: string; icon: LucideIcon; keywords?: string; run: () => void };

type Props = {
  sections: readonly { id: string; label: string }[];
  email: string;
  links: { label: string; href: string; keywords?: string }[];
  resume: string | null;
  modes: { label: string; href: string }[];
};

function isTyping(t: EventTarget | null) {
  const el = t as HTMLElement | null;
  return !!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable);
}

/** Ctrl/⌘ K (or "/") opens a keyboard-first launcher for every section and action. */
export function CommandPalette({ sections, email, links, resume, modes }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 1800);
  }, []);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    setQuery("");
    setIndex(0);
    if (restoreFocus) returnFocus.current?.focus();
  }, []);

  const commands = useMemo<Cmd[]>(() => {
    const list: Cmd[] = sections.map((s) => ({
      id: `go-${s.id}`,
      group: "Go to",
      label: s.label,
      icon: Hash,
      run: () => scrollToSection(s.id),
    }));
    list.push({
      id: "copy-email",
      group: "Actions",
      label: "Copy email address",
      icon: Copy,
      keywords: "contact mail",
      run: async () => notify((await copyText(email)) ? "Email copied" : email),
    } as Cmd);
    list.push({
      id: "write-email",
      group: "Actions",
      label: "Write an email",
      icon: Mail,
      keywords: "contact mailto",
      run: () => (window.location.href = `mailto:${email}`),
    });
    if (resume) {
      list.push({
        id: "resume",
        group: "Actions",
        label: "Download resume (PDF)",
        icon: Download,
        keywords: "cv",
        run: () => {
          const a = document.createElement("a");
          a.href = resume;
          a.download = "";
          a.click();
        },
      });
    }
    list.push({
      id: "theme",
      group: "Actions",
      label: "Toggle light / dark theme",
      icon: SunMoon,
      keywords: "appearance mode colour color",
      run: () => setTheme(currentTheme() === "dark" ? "light" : "dark"),
    });
    links.forEach((l) =>
      list.push({
        id: `link-${l.label}`,
        group: "Links",
        label: l.label,
        icon: ArrowUpRight,
        keywords: l.keywords,
        run: () => window.open(l.href, "_blank", "noopener,noreferrer"),
      }),
    );
    modes.forEach((m) =>
      list.push({
        id: `mode-${m.label}`,
        group: "Design mode",
        label: `Switch to ${m.label} design`,
        icon: Palette,
        keywords: "theme style layout",
        run: () => (window.location.href = m.href),
      }),
    );
    return list;
  }, [sections, email, links, resume, modes, notify]);

  const results = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return commands;
    return commands.filter((c) => {
      const hay = `${c.label} ${c.group} ${c.keywords ?? ""}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [commands, query]);

  // Global shortcuts + open requests from buttons.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "/" && !isTyping(e.target)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(PALETTE_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    inputRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  useEffect(() => {
    if (open) document.getElementById(`cmd-${results[index]?.id}`)?.scrollIntoView({ block: "nearest" });
  }, [index, open, results]);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  function run(cmd: Cmd | undefined) {
    if (!cmd) return;
    close(false);
    // Let the dialog unmount (and scroll lock lift) before acting.
    requestAnimationFrame(() => cmd.run());
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[index]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      e.preventDefault();
    }
  }

  let lastGroup = "";

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]" onKeyDown={onKeyDown}>
          <div className="absolute inset-0 bg-black/55 backdrop-blur-[2px]" onClick={() => close()} aria-hidden />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search and jump to"
            className="palette-in relative w-full max-w-[560px] overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)]"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search className="size-[18px] shrink-0 text-subtle" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, copy email, open a link…"
                role="combobox"
                aria-expanded="true"
                aria-controls="cmd-list"
                aria-activedescendant={results[index] ? `cmd-${results[index].id}` : undefined}
                aria-autocomplete="list"
                spellCheck={false}
                className="h-14 w-full bg-transparent text-[15px] text-fg outline-none placeholder:text-subtle"
              />
              <kbd className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[11px] text-subtle">esc</kbd>
            </div>

            <ul id="cmd-list" role="listbox" aria-label="Commands" className="max-h-[min(380px,55vh)] overflow-y-auto p-2">
              {results.length === 0 && (
                <li className="px-3 py-8 text-center text-sm text-muted">No matches for “{query}”.</li>
              )}
              {results.map((c, i) => {
                const header = c.group !== lastGroup ? c.group : null;
                lastGroup = c.group;
                const on = i === index;
                const Icon = c.icon;
                return (
                  <li key={c.id} role="presentation">
                    {header && (
                      <p className="px-3 pb-1.5 pt-3 font-mono text-[11px] uppercase tracking-wider text-subtle first:pt-1">
                        {header}
                      </p>
                    )}
                    <div
                      id={`cmd-${c.id}`}
                      role="option"
                      aria-selected={on}
                      onMouseMove={() => setIndex(i)}
                      onClick={() => run(c)}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                        on ? "bg-surface-2 text-fg" : "text-muted"
                      }`}
                    >
                      <Icon className={`size-4 shrink-0 ${on ? "text-accent" : ""}`} aria-hidden />
                      <span className="flex-1">{c.label}</span>
                      {on && <CornerDownLeft className="size-3.5 text-subtle" aria-hidden />}
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 font-mono text-[11px] text-subtle">
              <span>↑↓ navigate</span>
              <span>↵ open</span>
              <span className="ml-auto">esc close</span>
            </div>
          </div>
        </div>
      )}

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center transition-all duration-300 ${
          toast ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        {toast && (
          <span className="rounded-full border border-line-strong bg-surface px-4 py-2 text-sm text-fg shadow-lg">
            {toast}
          </span>
        )}
      </div>
    </>
  );
}
