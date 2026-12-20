"use client";

import { useEffect, useRef, useState } from "react";

type Item = { id: string; label: string };

/** Section navigation that follows the reader's scroll position. */
export function NavList({ items, variant }: { items: readonly Item[]; variant: "rail" | "chips" }) {
  const [active, setActive] = useState(items[0]?.id);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);

  // Keep the active chip visible in the horizontal mobile bar.
  useEffect(() => {
    if (variant !== "chips") return;
    const ul = listRef.current;
    const a = ul?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (ul && a) ul.scrollTo({ left: a.offsetLeft - ul.clientWidth / 2 + a.clientWidth / 2, behavior: "smooth" });
  }, [active, variant]);

  if (variant === "chips") {
    return (
      <ul ref={listRef} className="no-scrollbar relative flex gap-1 overflow-x-auto px-5 pb-2.5 sm:px-8">
        {items.map((it) => {
          const on = it.id === active;
          return (
            <li key={it.id} data-id={it.id} className="shrink-0">
              <a
                href={`#${it.id}`}
                aria-current={on ? "location" : undefined}
                className={`block rounded-full px-3 py-1.5 text-[13px] transition-colors ${
                  on ? "bg-fg text-bg" : "text-muted hover:text-fg"
                }`}
              >
                {it.label}
              </a>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className="space-y-0.5">
      {items.map((it, i) => {
        const on = it.id === active;
        return (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              aria-current={on ? "location" : undefined}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                on ? "bg-surface-2 text-fg" : "text-muted hover:bg-surface hover:text-fg"
              }`}
            >
              <span className={`font-mono text-[11px] tabular-nums ${on ? "text-accent" : "text-subtle"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              {it.label}
              <span
                aria-hidden
                className={`ml-auto size-1.5 rounded-full bg-accent transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`}
              />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
