"use client";

import { useEffect } from "react";

/** Tiny pastel sparkles that trail a mouse pointer. Off for touch and reduced motion. */
export function CursorSparkles() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const colors = ["#FFAED0", "#B79DFF", "#8CC8FF", "#FFD84D", "#7FD3A2"];
    let last = 0;
    let live = 0;
    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - last < 28 || live > 30 || document.documentElement.dataset.pro === "on") return;
      last = now;
      const el = document.createElement("span");
      el.className = "sparkle";
      el.style.left = `${e.clientX + (Math.random() * 20 - 10)}px`;
      el.style.top = `${e.clientY + (Math.random() * 20 - 10)}px`;
      const px = 10 + Math.round(Math.random() * 10);
      const c = colors[Math.floor(Math.random() * colors.length)];
      el.innerHTML = `<svg viewBox="0 0 24 24" width="${px}" height="${px}"><path d="M12 0c.7 5.6 3.4 8.6 12 12-8.6 3.4-11.3 6.4-12 12-.7-5.6-3.4-8.6-12-12 8.6-3.4 11.3-6.4 12-12Z" fill="${c}"/></svg>`;
      live++;
      el.addEventListener("animationend", () => {
        el.remove();
        live--;
      });
      document.body.appendChild(el);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}
