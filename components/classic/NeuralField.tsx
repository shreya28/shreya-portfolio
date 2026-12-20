"use client";

import { useEffect, useRef } from "react";

/**
 * Hero visual: a layered neural network drawn on canvas. Signals propagate
 * layer by layer; nodes light up as activations arrive and respond softly to
 * the pointer. Pauses off-screen / in background tabs; renders a single static
 * frame when the user prefers reduced motion.
 */

type Node = { x: number; y: number; layer: number; phase: number; glow: number };
type Pulse = { from: Node; to: Node; t: number; speed: number };

const LAYERS = [5, 8, 8, 6, 3];
const LABELS = ["input", "hidden · 01", "hidden · 02", "hidden · 03", "output"];

type Props = {
  className?: string;
  /** Fill the whole canvas (for a framed stage) instead of the hero's right-hand side. */
  contained?: boolean;
  /** Called each time a signal reaches a node — drives the live counter. */
  onActivation?: () => void;
};

export function NeuralField({ className = "", contained = false, onActivation }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onActivationRef = useRef(onActivation);
  onActivationRef.current = onActivation;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const monoFamily =
      getComputedStyle(document.documentElement).getPropertyValue("--font-geist-mono").trim() || "monospace";

    let w = 0;
    let h = 0;
    let dpr = 1;
    let desktop = true;
    let nodes: Node[] = [];
    let byLayer: Node[][] = [];
    let pulses: Pulse[] = [];
    const pointer = { x: -9999, y: -9999, px: 0, py: 0 };
    let raf = 0;
    let last = performance.now();
    let spawnAcc = 0;
    let running = false;

    function layout() {
      const rect = canvas!.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      desktop = contained ? w >= 300 : w >= 1024;

      const x0 = contained ? w * 0.12 : desktop ? w * 0.62 : w * 0.5;
      const x1 = contained ? w * 0.88 : desktop ? w * 0.95 : w * 0.97;
      const y0 = contained ? h * 0.14 : desktop ? h * 0.2 : h * 0.1;
      const y1 = contained ? h * 0.74 : desktop ? h * 0.8 : h * 0.62;

      nodes = [];
      byLayer = LAYERS.map((count, li) => {
        const x = x0 + ((x1 - x0) * li) / (LAYERS.length - 1);
        const col: Node[] = [];
        for (let i = 0; i < count; i++) {
          const span = (y1 - y0) * (0.35 + (0.65 * count) / Math.max(...LAYERS));
          const yc = (y0 + y1) / 2;
          const y = count === 1 ? yc : yc - span / 2 + (span * i) / (count - 1);
          const n = { x, y, layer: li, phase: Math.random() * Math.PI * 2, glow: 0 };
          col.push(n);
          nodes.push(n);
        }
        return col;
      });
      pulses = [];
    }

    function spawn(from?: Node) {
      const start = from ?? byLayer[0][Math.floor(Math.random() * byLayer[0].length)];
      const next = byLayer[start.layer + 1];
      if (!next) return;
      const to = next[Math.floor(Math.random() * next.length)];
      pulses.push({ from: start, to, t: 0, speed: 0.0011 + Math.random() * 0.0007 });
    }

    function pos(n: Node, time: number) {
      // Gentle breathing drift + pointer repulsion + parallax.
      let x = n.x + Math.sin(time * 0.0006 + n.phase) * 3;
      let y = n.y + Math.cos(time * 0.0005 + n.phase) * 4;
      const dx = x - pointer.x;
      const dy = y - pointer.y;
      const d = Math.hypot(dx, dy);
      if (d < 160 && d > 0.01) {
        const f = (1 - d / 160) * 10;
        x += (dx / d) * f;
        y += (dy / d) * f;
      }
      x += pointer.px * (n.layer + 1) * 1.6;
      y += pointer.py * (n.layer + 1) * 1.2;
      return { x, y, near: d < 160 ? 1 - d / 160 : 0 };
    }

    function draw(time: number) {
      ctx!.clearRect(0, 0, w, h);
      const P = new Map<Node, { x: number; y: number; near: number }>();
      for (const n of nodes) P.set(n, pos(n, time));

      // Edges
      ctx!.lineWidth = 1;
      for (let li = 0; li < byLayer.length - 1; li++) {
        for (const a of byLayer[li]) {
          const pa = P.get(a)!;
          for (const b of byLayer[li + 1]) {
            const pb = P.get(b)!;
            const near = Math.max(pa.near, pb.near);
            ctx!.strokeStyle = `rgba(143,176,255,${0.045 + near * 0.12})`;
            ctx!.beginPath();
            ctx!.moveTo(pa.x, pa.y);
            ctx!.lineTo(pb.x, pb.y);
            ctx!.stroke();
          }
        }
      }

      // Pulses — short luminous trails travelling along edges.
      for (const p of pulses) {
        const a = P.get(p.from)!;
        const b = P.get(p.to)!;
        const t1 = Math.min(p.t, 1);
        const t0 = Math.max(0, t1 - 0.22);
        const x0 = a.x + (b.x - a.x) * t0;
        const y0 = a.y + (b.y - a.y) * t0;
        const x1 = a.x + (b.x - a.x) * t1;
        const y1 = a.y + (b.y - a.y) * t1;
        const g = ctx!.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, "rgba(91,140,255,0)");
        g.addColorStop(1, "rgba(120,220,255,0.95)");
        ctx!.strokeStyle = g;
        ctx!.lineWidth = 1.6;
        ctx!.beginPath();
        ctx!.moveTo(x0, y0);
        ctx!.lineTo(x1, y1);
        ctx!.stroke();
        ctx!.fillStyle = "rgba(190,235,255,0.95)";
        ctx!.beginPath();
        ctx!.arc(x1, y1, 1.6, 0, Math.PI * 2);
        ctx!.fill();
      }

      // Nodes
      for (const n of nodes) {
        const p = P.get(n)!;
        const lit = Math.min(1, n.glow + p.near * 0.6);
        if (lit > 0.02) {
          const r = 14 + lit * 10;
          const halo = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
          halo.addColorStop(0, `rgba(91,140,255,${0.32 * lit})`);
          halo.addColorStop(1, "rgba(91,140,255,0)");
          ctx!.fillStyle = halo;
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx!.fill();
        }
        ctx!.fillStyle = "#0a0c10";
        ctx!.strokeStyle = `rgba(170,195,255,${0.35 + lit * 0.65})`;
        ctx!.lineWidth = 1.2;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, 3.4 + lit * 1.2, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.stroke();
        if (lit > 0.05) {
          ctx!.fillStyle = `rgba(200,225,255,${lit})`;
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, 1.4, 0, Math.PI * 2);
          ctx!.fill();
        }
      }

      // Layer labels (desktop only — keeps mobile clean).
      if (desktop) {
        ctx!.font = `10px ${monoFamily}`;
        ctx!.textAlign = "center";
        ctx!.fillStyle = "rgba(144,151,163,0.55)";
        const yLabel = Math.max(...byLayer.flat().map((n) => n.y)) + (contained ? 34 : 46);
        byLayer.forEach((col, li) => ctx!.fillText((contained ? LABELS[li].replace("hidden · ", "h") : LABELS[li]).toUpperCase(), col[0].x, yLabel));
      }
    }

    function step(now: number) {
      const dt = Math.min(now - last, 50);
      last = now;
      spawnAcc += dt;
      if (spawnAcc > 220 && pulses.length < 48) {
        spawnAcc = 0;
        spawn();
      }
      for (const p of pulses) p.t += p.speed * dt;
      const arrived = pulses.filter((p) => p.t >= 1);
      pulses = pulses.filter((p) => p.t < 1);
      for (const p of arrived) {
        p.to.glow = 1;
        onActivationRef.current?.();
        if (Math.random() < 0.9) spawn(p.to);
        if (Math.random() < 0.35) spawn(p.to);
      }
      for (const n of nodes) n.glow *= 0.965;
      draw(now);
      raf = requestAnimationFrame(step);
    }

    function start() {
      if (running || reduced) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(step);
    }
    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    layout();
    if (reduced) {
      // A still frame with a few activations so the composition still reads.
      byLayer.forEach((col, li) => col.forEach((n, i) => (n.glow = (i + li) % 3 === 0 ? 0.8 : 0)));
      draw(0);
    }

    const ro = new ResizeObserver(() => {
      layout();
      if (reduced) draw(0);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(canvas);

    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.px = (pointer.x / w - 0.5) * 2;
      pointer.py = (pointer.y / h - 0.5) * 2;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
      pointer.px = pointer.py = 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [contained]);

  return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none block h-full w-full ${className}`} />;
}
