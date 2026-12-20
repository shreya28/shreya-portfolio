"use client";

import { useEffect, useRef } from "react";

/**
 * Fixed page backdrop: a slowly drifting hairline grid, two faint ambient
 * gradients, and (fine pointers only) a soft light that follows the cursor.
 * The cursor light writes CSS variables directly — no React re-renders.
 */
export function AnimatedBackground() {
  const light = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = light.current;
    if (!fine || reduce || !el) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--x", `${e.clientX}px`);
        el.style.setProperty("--y", `${e.clientY}px`);
        el.style.opacity = "1";
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-50 overflow-hidden">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_90%_70%_at_50%_0%,black,transparent_85%)]" />
      <div className="absolute -top-[30vh] right-[-15vw] h-[80vh] w-[70vw] rounded-full bg-[radial-gradient(closest-side,rgba(0,245,255,0.09),transparent)]" />
      <div className="absolute top-[35vh] left-[-25vw] h-[80vh] w-[70vw] rounded-full bg-[radial-gradient(closest-side,rgba(168,85,247,0.08),transparent)]" />
      <div
        ref={light}
        className="absolute inset-0 opacity-0 transition-opacity duration-700"
        style={{ background: "radial-gradient(520px circle at var(--x, 50%) var(--y, 50%), rgba(0,245,255,0.045), transparent 60%)" }}
      />
    </div>
  );
}
