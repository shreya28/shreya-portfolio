"use client";

import { useEffect, useRef } from "react";

/**
 * Hero visual: a geodesic "computational core" — a subdivided icosahedron
 * wireframe with a counter-rotating inner octahedron, two orbital rings and
 * signal pulses travelling along its edges. The pointer tilts it.
 *
 * Canvas 2D (no WebGL dependency). Pauses off-screen and in hidden tabs;
 * draws one still frame under prefers-reduced-motion.
 */

type V = [number, number, number];

function geodesic(): { verts: V[]; edges: [number, number][] } {
  const t = (1 + Math.sqrt(5)) / 2;
  const base: V[] = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ];
  const faces = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];
  const norm = (v: V): V => {
    const l = Math.hypot(v[0], v[1], v[2]);
    return [v[0] / l, v[1] / l, v[2] / l];
  };
  const verts: V[] = base.map(norm);
  const cache = new Map<string, number>();
  const mid = (a: number, b: number) => {
    const key = a < b ? `${a}-${b}` : `${b}-${a}`;
    const hit = cache.get(key);
    if (hit !== undefined) return hit;
    const m = norm([(verts[a][0] + verts[b][0]) / 2, (verts[a][1] + verts[b][1]) / 2, (verts[a][2] + verts[b][2]) / 2]);
    verts.push(m);
    cache.set(key, verts.length - 1);
    return verts.length - 1;
  };
  const edgeSet = new Set<string>();
  const edges: [number, number][] = [];
  const addEdge = (a: number, b: number) => {
    const key = a < b ? `${a}-${b}` : `${b}-${a}`;
    if (edgeSet.has(key)) return;
    edgeSet.add(key);
    edges.push([a, b]);
  };
  for (const [a, b, c] of faces) {
    const ab = mid(a, b);
    const bc = mid(b, c);
    const ca = mid(c, a);
    for (const [x, y, z] of [[a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]]) {
      addEdge(x, y);
      addEdge(y, z);
      addEdge(z, x);
    }
  }
  return { verts, edges };
}

const OCTA: V[] = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
const OCTA_EDGES: [number, number][] = [
  [0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [1, 5], [2, 4], [4, 3], [3, 5], [5, 2],
];

const CYAN = [0, 245, 255];
const VIOLET = [168, 85, 247];
const mix = (k: number, a: number) =>
  `rgba(${Math.round(CYAN[0] + (VIOLET[0] - CYAN[0]) * k)}, ${Math.round(CYAN[1] + (VIOLET[1] - CYAN[1]) * k)}, ${Math.round(
    CYAN[2] + (VIOLET[2] - CYAN[2]) * k,
  )}, ${a.toFixed(3)})`;

export function CoreVisual() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { verts, edges } = geodesic();

    let w = 0;
    let h = 0;
    let R = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      R = Math.min(w, h) * 0.3;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    let yaw = 0.4;
    let inner = 0;
    let time = 0;
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    const pulses: { e: number; t: number; v: number; dir: 1 | -1 }[] = [];

    const rotate = (v: V, ry: number, rx: number): V => {
      const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
      const x = v[0] * cy + v[2] * sy;
      const z = -v[0] * sy + v[2] * cy;
      return [x, v[1] * cx - z * sx, v[1] * sx + z * cx];
    };
    const project = (v: V, scale: number) => {
      const f = 3.4 / (3.4 + v[2]);
      return [w / 2 + v[0] * scale * f, h / 2 + v[1] * scale * f, v[2]] as const;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      tilt.x += (tilt.tx - tilt.x) * 0.05;
      tilt.y += (tilt.ty - tilt.y) * 0.05;
      const ry = yaw + tilt.x * 0.5;
      const rx = -0.32 + tilt.y * 0.35;

      // Core glow.
      const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, R * 1.1);
      g.addColorStop(0, "rgba(0, 245, 255, 0.10)");
      g.addColorStop(0.5, "rgba(168, 85, 247, 0.05)");
      g.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // Orbital rings (behind + in front are drawn together; they are faint).
      const rings = [
        { r: 1.42, tiltX: 1.15, tiltZ: 0.35, speed: 0.5, color: CYAN },
        { r: 1.68, tiltX: 1.35, tiltZ: -0.6, speed: -0.32, color: VIOLET },
      ];
      for (const ring of rings) {
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const a = (i / 120) * Math.PI * 2;
          let p: V = [Math.cos(a) * ring.r, 0, Math.sin(a) * ring.r];
          p = rotate(p, ring.tiltZ, ring.tiltX);
          p = rotate(p, ry * 0.4, rx);
          const [sx, sy] = project(p, R);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = `rgba(${ring.color.join(",")}, 0.16)`;
        ctx.lineWidth = 1;
        ctx.stroke();
        // Satellite.
        const a = time * ring.speed;
        let p: V = [Math.cos(a) * ring.r, 0, Math.sin(a) * ring.r];
        p = rotate(p, ring.tiltZ, ring.tiltX);
        p = rotate(p, ry * 0.4, rx);
        const [sx, sy, sz] = project(p, R);
        const alpha = sz > 0 ? 0.45 : 1;
        ctx.fillStyle = `rgba(${ring.color.join(",")}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(${ring.color.join(",")}, ${alpha * 0.18})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Inner octahedron.
      const oct = OCTA.map((v) => project(rotate(v, -inner * 1.6, rx + inner * 0.4), R * 0.42));
      ctx.strokeStyle = "rgba(168, 85, 247, 0.55)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const [a, b] of OCTA_EDGES) {
        ctx.moveTo(oct[a][0], oct[a][1]);
        ctx.lineTo(oct[b][0], oct[b][1]);
      }
      ctx.stroke();

      // Geodesic shell.
      const pts = verts.map((v) => project(rotate(v, ry, rx), R));
      for (let i = 0; i < edges.length; i++) {
        const [a, b] = edges[i];
        const z = (pts[a][2] + pts[b][2]) / 2; // -1 front … +1 back
        const k = (z + 1) / 2;
        ctx.strokeStyle = mix(k, 0.62 - k * 0.5);
        ctx.lineWidth = 1 - k * 0.4;
        ctx.beginPath();
        ctx.moveTo(pts[a][0], pts[a][1]);
        ctx.lineTo(pts[b][0], pts[b][1]);
        ctx.stroke();
      }
      for (const p of pts) {
        const k = (p[2] + 1) / 2;
        ctx.fillStyle = mix(k, 0.95 - k * 0.7);
        ctx.beginPath();
        ctx.arc(p[0], p[1], 1.8 - k * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Signal pulses.
      for (const pl of pulses) {
        const [a, b] = edges[pl.e];
        const t = pl.dir === 1 ? pl.t : 1 - pl.t;
        const x = pts[a][0] + (pts[b][0] - pts[a][0]) * t;
        const y = pts[a][1] + (pts[b][1] - pts[a][1]) * t;
        const z = pts[a][2] + (pts[b][2] - pts[a][2]) * t;
        const fade = Math.sin(pl.t * Math.PI) * (z < 0.3 ? 1 : 0.35);
        ctx.fillStyle = `rgba(182, 255, 92, ${(0.2 * fade).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(230, 255, 210, ${fade.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, 1.9, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = (dt: number) => {
      time += dt;
      yaw += dt * 0.16;
      inner += dt * 0.25;
      for (const p of pulses) p.t += p.v * dt;
      for (let i = pulses.length - 1; i >= 0; i--) if (pulses[i].t >= 1) pulses.splice(i, 1);
      if (pulses.length < 12 && Math.random() < dt * 6) {
        pulses.push({ e: Math.floor(Math.random() * edges.length), t: 0, v: 0.9 + Math.random() * 0.8, dir: Math.random() < 0.5 ? 1 : -1 });
      }
    };

    resize();
    if (reduce) {
      draw();
      const ro = new ResizeObserver(() => {
        resize();
        draw();
      });
      ro.observe(canvas);
      return () => ro.disconnect();
    }

    let raf = 0;
    let last = performance.now();
    let visible = true;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || document.hidden) return;
      step(dt);
      draw();
    };
    raf = requestAnimationFrame(loop);

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tilt.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      tilt.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="block h-full w-full" aria-hidden />;
}
