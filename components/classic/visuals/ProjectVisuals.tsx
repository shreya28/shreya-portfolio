/**
 * One bespoke, abstract composition per project. All geometry is
 * deterministic (no Math.random) so server and client markup match.
 * Animations are CSS classes from globals.css: they pause off-screen
 * via [data-active="false"] and stop entirely under reduced motion.
 */
import type { ProjectVisual } from "@/content/classic";

const W = 640;
const H = 480;
const mono = { fontFamily: "var(--font-geist-mono)", letterSpacing: "0.14em" } as const;

function Label({ x, y, children, fill = "rgba(144,151,163,0.8)", anchor = "start" }: {
  x: number;
  y: number;
  children: React.ReactNode;
  fill?: string;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text x={x} y={y} fontSize="10" fill={fill} textAnchor={anchor} style={mono}>
      {children}
    </text>
  );
}

/* ——— BONDLY: people orbiting a shared core of memories ——— */
function Bondly() {
  const cx = W / 2;
  const cy = H / 2;
  const orbits = [
    { r: 92, nodes: [20, 160, 260], cls: "anim-spin", dur: "48s" },
    { r: 150, nodes: [80, 200, 320], cls: "anim-spin-rev", dur: "70s" },
    { r: 208, nodes: [130, 300], cls: "anim-spin", dur: "95s" },
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="b-core" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#FFD3A8" />
          <stop offset="55%" stopColor="#FF7A9A" />
          <stop offset="100%" stopColor="#B4456A" />
        </radialGradient>
        <radialGradient id="b-glow">
          <stop offset="0%" stopColor="#FF7A9A" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FF7A9A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r="140" fill="url(#b-glow)" />
      {orbits.map((o, oi) => (
        <g key={o.r} className={o.cls} style={{ animationDuration: o.dur, transformBox: "view-box", transformOrigin: `${cx}px ${cy}px` }}>
          <circle cx={cx} cy={cy} r={o.r} fill="none" stroke="rgba(255,255,255,0.08)" strokeDasharray={oi === 1 ? "2 6" : undefined} />
          {o.nodes.map((deg) => {
            const a = (deg * Math.PI) / 180;
            const x = cx + Math.cos(a) * o.r;
            const y = cy + Math.sin(a) * o.r;
            return (
              <g key={deg}>
                <circle cx={x} cy={y} r="11" fill="rgba(255,122,154,0.12)" />
                <circle cx={x} cy={y} r="5" fill="#0a0c10" stroke="#FF9BB3" strokeWidth="1.5" />
              </g>
            );
          })}
        </g>
      ))}
      <circle cx={cx} cy={cy} r="30" fill="url(#b-core)" />
      <circle cx={cx} cy={cy} r="30" fill="none" stroke="#FF7A9A" className="anim-ping" opacity="0.6" />
      <path
        d={`M${cx} ${cy + 9} c-9 -7 -14 -11 -14 -17 a7 7 0 0 1 14 -2 a7 7 0 0 1 14 2 c0 6 -5 10 -14 17z`}
        fill="#0a0c10"
        opacity="0.85"
      />

      {/* Floating memory cards */}
      <g className="anim-float">
        <rect x="56" y="96" width="150" height="82" rx="14" fill="#13161d" stroke="rgba(255,255,255,0.1)" />
        <rect x="72" y="112" width="34" height="34" rx="9" fill="rgba(255,194,122,0.18)" />
        <rect x="116" y="116" width="70" height="6" rx="3" fill="rgba(255,255,255,0.22)" />
        <rect x="116" y="130" width="46" height="6" rx="3" fill="rgba(255,255,255,0.1)" />
        <Label x={72} y={166}>MEMORY</Label>
      </g>
      <g className="anim-float" style={{ animationDelay: "-3s" }}>
        <rect x="432" y="338" width="156" height="82" rx="14" fill="#13161d" stroke="rgba(255,255,255,0.1)" />
        <circle cx="465" cy="371" r="15" fill="rgba(255,122,154,0.16)" />
        <path d="M459 371h12M465 365v12" stroke="#FF9BB3" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="490" y="362" width="76" height="6" rx="3" fill="rgba(255,255,255,0.22)" />
        <rect x="490" y="376" width="50" height="6" rx="3" fill="rgba(255,255,255,0.1)" />
        <Label x={448} y={408}>CELEBRATION</Label>
      </g>
    </svg>
  );
}

/* ——— SmartRoute AI: a learned path cutting through a search space ——— */
function Route() {
  const cols = 12;
  const rows = 9;
  const gx = (i: number) => 56 + i * 48;
  const gy = (j: number) => 48 + j * 48;
  const pts: [number, number][] = [
    [0, 7], [2, 7], [3, 5], [5, 5], [6, 3], [8, 3], [9, 2], [11, 1],
  ];
  const optimal = pts.map(([i, j]) => `${gx(i)},${gy(j)}`).join(" ");
  const explore = [
    [[0, 7], [1, 8], [4, 8], [6, 6], [7, 6], [9, 4], [11, 1]],
    [[0, 7], [0, 4], [2, 2], [5, 1], [8, 0], [11, 1]],
    [[0, 7], [3, 7], [4, 4], [3, 2], [7, 1], [10, 0], [11, 1]],
  ].map((p) => p.map(([i, j]) => `${gx(i)},${gy(j)}`).join(" "));
  const blocks = [
    [3.4, 5.6, 2, 1.8], [6.4, 4.4, 1.6, 2.6], [1.3, 3.4, 1.4, 1.6], [8.6, 4.6, 2, 1.6],
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="r-path" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#5B8CFF" />
          <stop offset="100%" stopColor="#4FD8FF" />
        </linearGradient>
        <filter id="r-blur"><feGaussianBlur stdDeviation="6" /></filter>
      </defs>
      {blocks.map(([x, y, w, h], i) => (
        <rect key={i} x={gx(x)} y={gy(y)} width={w * 48} height={h * 48} rx="10" fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.07)" />
      ))}
      {Array.from({ length: cols * rows }, (_, k) => (
        <circle key={k} cx={gx(k % cols)} cy={gy(Math.floor(k / cols))} r="1.6" fill="rgba(255,255,255,0.22)" />
      ))}
      {explore.map((p, i) => (
        <polyline key={i} points={p} fill="none" stroke="rgba(255,255,255,0.14)" strokeDasharray="3 6" strokeLinejoin="round" />
      ))}
      <polyline points={optimal} fill="none" stroke="#4FD8FF" strokeWidth="6" opacity="0.35" filter="url(#r-blur)" />
      <polyline
        points={optimal}
        fill="none"
        stroke="url(#r-path)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="anim-draw-loop"
        style={{ ["--len" as string]: 760 }}
      />
      {pts.slice(1, -1).map(([i, j]) => (
        <circle key={`${i}-${j}`} cx={gx(i)} cy={gy(j)} r="3.5" fill="#0a0c10" stroke="#4FD8FF" strokeWidth="1.4" />
      ))}
      <circle cx={gx(0)} cy={gy(7)} r="8" fill="#0a0c10" stroke="#8FB0FF" strokeWidth="2" />
      <circle cx={gx(11)} cy={gy(1)} r="9" fill="#4FD8FF" />
      <circle cx={gx(11)} cy={gy(1)} r="9" fill="none" stroke="#4FD8FF" className="anim-ping" />
      <Label x={gx(0) + 16} y={gy(7) + 4}>START</Label>
      <Label x={gx(11) - 18} y={gy(1) + 4} anchor="end">GOAL</Label>
      <Label x={40} y={460}>{"RL POLICY  ·  SIMULATED TRAFFIC"}</Label>
    </svg>
  );
}

/* ——— Zolra: hex lattice under continuous watch ——— */
function Zolra() {
  const r = 26;
  const hw = Math.sqrt(3) * r;
  const hexes: { x: number; y: number; k: string }[] = [];
  for (let row = -1; row < 12; row++) {
    for (let col = -1; col < 15; col++) {
      hexes.push({ x: col * hw + (row % 2 ? hw / 2 : 0), y: row * r * 1.5, k: `${row}-${col}` });
    }
  }
  const hexPath = (x: number, y: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i + Math.PI / 6;
      return `${i ? "L" : "M"}${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}`;
    }).join(" ") + "Z";
  const lit = new Set(["3-4", "4-5", "5-4", "6-9", "7-8", "2-10", "8-3"]);
  const flagged = "4-10";
  const fx = 10 * hw + 0;
  const fy = 4 * r * 1.5;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="z-scan" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9C8CFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#9C8CFF" stopOpacity="0.35" />
        </linearGradient>
        <radialGradient id="z-glow">
          <stop offset="0%" stopColor="#9C8CFF" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#9C8CFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      {hexes.map(({ x, y, k }) => (
        <path
          key={k}
          d={hexPath(x, y)}
          fill={k === flagged ? "rgba(255,107,107,0.16)" : lit.has(k) ? "rgba(156,140,255,0.12)" : "none"}
          stroke={k === flagged ? "rgba(255,107,107,0.7)" : "rgba(255,255,255,0.065)"}
        />
      ))}
      <circle cx={fx} cy={fy} r="10" fill="none" stroke="#FF6B6B" className="anim-ping" />
      <circle cx={W / 2} cy={H / 2} r="170" fill="url(#z-glow)" />
      <g transform={`translate(${W / 2 - 62} ${H / 2 - 76})`}>
        <path
          d="M62 0 L124 22 V74 C124 112 98 140 62 152 C26 140 0 112 0 74 V22 Z"
          fill="rgba(10,12,16,0.85)"
          stroke="#9C8CFF"
          strokeWidth="1.6"
        />
        <path d="M62 16 L110 33 V74 C110 103 90 125 62 135 C34 125 14 103 14 74 V33 Z" fill="none" stroke="rgba(156,140,255,0.35)" strokeDasharray="2 5" />
        <rect x="44" y="70" width="36" height="28" rx="6" fill="none" stroke="#C9C0FF" strokeWidth="1.6" />
        <path d="M50 70 v-8 a12 12 0 0 1 24 0 v8" fill="none" stroke="#C9C0FF" strokeWidth="1.6" />
        <circle cx="62" cy="84" r="3" fill="#C9C0FF" />
      </g>
      <g className="anim-sweep-y" style={{ ["--sweep" as string]: "420px" }}>
        <rect x="0" y="0" width={W} height="60" fill="url(#z-scan)" />
        <line x1="0" y1="60" x2={W} y2="60" stroke="#9C8CFF" strokeOpacity="0.7" />
      </g>
      <Label x={40} y={460}>{"MONITOR  →  DETECT  →  AUTOMATE"}</Label>
      <Label x={fx + 20} y={fy - 14} fill="rgba(255,140,140,0.9)">FLAGGED</Label>
    </svg>
  );
}

/* ——— IndustrialTwin AI: sensor channels with an anomaly surfaced ——— */
function series(seed: number, n: number, amp: number) {
  return Array.from({ length: n }, (_, i) => {
    const t = i / n;
    return (
      Math.sin(t * 14 + seed) * amp * 0.5 +
      Math.sin(t * 37 + seed * 2.3) * amp * 0.25 +
      Math.sin(t * 83 + seed * 0.7) * amp * 0.12
    );
  });
}
function Twin() {
  const n = 120;
  const x = (i: number) => 40 + (i / (n - 1)) * 560;
  const channels = [
    { y: 120, seed: 1.2, amp: 18, label: "SENSOR · 01" },
    { y: 250, seed: 3.7, amp: 16, label: "SENSOR · 02", anomaly: true },
    { y: 370, seed: 6.1, amp: 14, label: "SENSOR · 03" },
  ];
  const ax = 76; // anomaly index
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="t-fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFB454" stopOpacity="0" />
          <stop offset="100%" stopColor="#FFB454" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3, 4, 5, 6].map((k) => (
        <line key={k} x1={40 + k * 93.3} y1="60" x2={40 + k * 93.3} y2="420" stroke="rgba(255,255,255,0.05)" />
      ))}
      {channels.map((c) => {
        const s = series(c.seed, n, c.amp);
        if (c.anomaly) for (let k = -3; k <= 3; k++) s[ax + k] += (4 - Math.abs(k)) * -14;
        const d = s.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${(c.y + v).toFixed(1)}`).join(" ");
        return (
          <g key={c.label}>
            <line x1="40" y1={c.y} x2="600" y2={c.y} stroke="rgba(255,255,255,0.05)" strokeDasharray="2 6" />
            <path d={d} fill="none" stroke={c.anomaly ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.32)"} strokeWidth="1.4" />
            <Label x={40} y={c.y - 38}>{c.label}</Label>
          </g>
        );
      })}
      {/* anomaly highlight */}
      <rect x={x(ax - 7)} y={160} width={x(ax + 7) - x(ax - 7)} height={120} rx="10" fill="rgba(255,180,84,0.08)" stroke="#FFB454" strokeDasharray="3 4" />
      <circle cx={x(ax)} cy={250 - 56 + 2} r="5" fill="#FFB454" />
      <circle cx={x(ax)} cy={250 - 56 + 2} r="5" fill="none" stroke="#FFB454" className="anim-ping" />
      <Label x={x(ax + 9)} y={176} fill="#FFC77E">ANOMALY</Label>
      <g className="anim-sweep-x" style={{ ["--sweep" as string]: "560px" }}>
        <rect x={0} y={60} width="40" height="360" fill="url(#t-fade)" />
        <line x1="40" y1="60" x2="40" y2="420" stroke="#FFB454" strokeOpacity="0.8" />
      </g>
      <Label x={40} y={460}>{"SENSOR TELEMETRY  ·  DIGITAL TWIN"}</Label>
    </svg>
  );
}

/* ——— Diet Planner: daily balance rings + a weekly plan ——— */
function Diet() {
  const cx = 200;
  const cy = 235;
  const rings = [
    { r: 112, p: 0.78, c: "#7BE495", label: "CALORIES" },
    { r: 86, p: 0.62, c: "#C6F27A", label: "PROTEIN" },
    { r: 60, p: 0.45, c: "#4FD8C4", label: "GOAL" },
  ];
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const fill = (d: number, m: number) => ((d * 3 + m * 5) % 7) / 7;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="d-glow">
          <stop offset="0%" stopColor="#7BE495" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#7BE495" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r="160" fill="url(#d-glow)" />
      {rings.map((ring, i) => {
        const len = 2 * Math.PI * ring.r;
        return (
          <g key={ring.label}>
            <circle cx={cx} cy={cy} r={ring.r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="14" />
            <circle
              cx={cx}
              cy={cy}
              r={ring.r}
              fill="none"
              stroke={ring.c}
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={`${len * ring.p} ${len}`}
              transform={`rotate(-90 ${cx} ${cy})`}
              className="anim-draw"
              style={{ ["--len" as string]: len * ring.p, animationDelay: `${i * 0.2}s` }}
            />
            <circle cx={386} cy={326 + i * 24} r="4" fill={ring.c} />
            <Label x={398} y={330 + i * 24} fill="rgba(236,238,242,0.8)">{ring.label}</Label>
          </g>
        );
      })}
      <g transform="translate(380 110)">
        {days.map((d, di) => (
          <g key={di} transform={`translate(${di * 30} 0)`}>
            <Label x={9} y={0} anchor="middle">{d}</Label>
            {[0, 1, 2, 3].map((m) => {
              const f = fill(di, m);
              return (
                <rect
                  key={m}
                  x="0"
                  y={14 + m * 30}
                  width="20"
                  height="22"
                  rx="5"
                  fill={f > 0.2 ? `rgba(123,228,149,${0.15 + f * 0.6})` : "rgba(255,255,255,0.05)"}
                  className={di === 3 && m === 1 ? "anim-pulse" : undefined}
                />
              );
            })}
          </g>
        ))}
      </g>
      <Label x={380} y={278}>WEEKLY PLAN</Label>
      <Label x={40} y={460}>{"BMI  ·  CALORIES  ·  MEAL LOG"}</Label>
    </svg>
  );
}

/* ——— CareerFlow AI: an application pipeline beside a resume score ——— */
function Career() {
  const cols = [
    { x: 40, label: "APPLIED", cards: 4 },
    { x: 172, label: "INTERVIEW", cards: 3 },
    { x: 304, label: "OFFER", cards: 1 },
  ];
  const gx = 520;
  const gy = 190;
  const gr = 68;
  const arc = Math.PI * gr; // half circle
  const bars = [22, 38, 30, 52, 44, 66, 58];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="c-gauge" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5B8CFF" />
          <stop offset="100%" stopColor="#8FD3FF" />
        </linearGradient>
      </defs>
      <g transform="translate(0 24)">
      {cols.map((c, ci) => (
        <g key={c.label}>
          <Label x={c.x} y={64}>{c.label}</Label>
          <rect x={c.x - 8} y={76} width="120" height="300" rx="14" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.06)" />
          {Array.from({ length: c.cards }, (_, k) => (
            <g key={k} className={ci === 1 && k === 0 ? "anim-float" : undefined}>
              <rect
                x={c.x}
                y={88 + k * 70}
                width="104"
                height="58"
                rx="10"
                fill={ci === 2 ? "rgba(143,176,255,0.14)" : "#13161d"}
                stroke={ci === 2 ? "rgba(143,176,255,0.6)" : "rgba(255,255,255,0.1)"}
              />
              <rect x={c.x + 12} y={102 + k * 70} width={58 - ((k * 13) % 20)} height="6" rx="3" fill="rgba(255,255,255,0.3)" />
              <rect x={c.x + 12} y={116 + k * 70} width="40" height="5" rx="2.5" fill="rgba(255,255,255,0.12)" />
              <circle cx={c.x + 88} cy={130 + k * 70} r="4" fill={ci === 2 ? "#8FB0FF" : "rgba(143,176,255,0.4)"} />
            </g>
          ))}
        </g>
      ))}
      <path d="M150 130 C 160 130, 160 130, 172 130" stroke="#8FB0FF" strokeOpacity="0.5" className="anim-dash" fill="none" />
      <path d="M282 130 C 292 130, 292 130, 304 130" stroke="#8FB0FF" strokeOpacity="0.5" className="anim-dash" fill="none" />

      {/* Resume score gauge (illustrative, no figures) */}
      <path d={`M ${gx - gr} ${gy} A ${gr} ${gr} 0 0 1 ${gx + gr} ${gy}`} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="12" strokeLinecap="round" />
      <path
        d={`M ${gx - gr} ${gy} A ${gr} ${gr} 0 0 1 ${gx + gr} ${gy}`}
        fill="none"
        stroke="url(#c-gauge)"
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray={`${arc * 0.78} ${arc}`}
        className="anim-draw"
        style={{ ["--len" as string]: arc * 0.78 }}
      />
      <Label x={gx} y={gy - 6} anchor="middle" fill="rgba(236,238,242,0.85)">RESUME</Label>
      <Label x={gx} y={gy + 26} anchor="middle">ATS CHECK</Label>

      {/* Activity bars */}
      <Label x={gx - 70} y={262}>ACTIVITY</Label>
      {bars.map((b, i) => (
        <rect key={i} x={gx - 70 + i * 21} y={366 - b} width="13" height={b} rx="3" fill={i === bars.length - 2 ? "#8FB0FF" : "rgba(143,176,255,0.28)"} />
      ))}
      <line x1={gx - 74} y1="370" x2={gx + 80} y2="370" stroke="rgba(255,255,255,0.1)" />
      <Label x={40} y={436}>{"APPLICATIONS  ·  RESUME AI  ·  ROADMAP"}</Label>
      </g>
    </svg>
  );
}

/* ——— Session Risk Copilot: session events scored into decisions ——— */
function Session() {
  const rows = [
    { e: "LOGIN · KNOWN DEVICE", d: "ALLOW", c: "#7BE495", risk: 0.15 },
    { e: "NEW LOCATION", d: "MFA", c: "#FFB454", risk: 0.5 },
    { e: "IMPOSSIBLE TRAVEL", d: "BLOCK", c: "#FF6B6B", risk: 0.9 },
    { e: "TOKEN REFRESH", d: "ALLOW", c: "#7BE495", risk: 0.2 },
    { e: "MASS DATA EXPORT", d: "BLOCK", c: "#FF6B6B", risk: 0.85 },
  ];
  const y = (i: number) => 92 + i * 64;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="s-glow">
          <stop offset="0%" stopColor="#E879F9" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#E879F9" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform="translate(0 24)">
      <circle cx="470" cy="250" r="190" fill="url(#s-glow)" />
      <line x1="58" y1={y(0) - 10} x2="58" y2={y(rows.length - 1) + 10} stroke="rgba(255,255,255,0.1)" />
      <Label x={40} y={56}>SESSION EVENTS</Label>
      <Label x={410} y={56}>RISK</Label>
      <Label x={600} y={56} anchor="end">DECISION</Label>
      {rows.map((r, i) => (
        <g key={r.e}>
          <circle cx="58" cy={y(i)} r="5" fill="#0a0c10" stroke={r.c} strokeWidth="1.6" />
          {r.d === "BLOCK" && <circle cx="58" cy={y(i)} r="5" fill="none" stroke={r.c} className="anim-ping" />}
          <rect x="80" y={y(i) - 20} width="520" height="40" rx="10" fill={r.d === "BLOCK" ? "rgba(255,107,107,0.06)" : "rgba(255,255,255,0.025)"} stroke="rgba(255,255,255,0.07)" />
          <Label x={96} y={y(i) + 4} fill="rgba(236,238,242,0.8)">{r.e}</Label>
          <rect x="410" y={y(i) - 3} width="90" height="6" rx="3" fill="rgba(255,255,255,0.08)" />
          <rect x="410" y={y(i) - 3} width={90 * r.risk} height="6" rx="3" fill={r.c} opacity="0.85" />
          <rect x="520" y={y(i) - 12} width="68" height="24" rx="12" fill="none" stroke={r.c} strokeOpacity="0.7" />
          <Label x={554} y={y(i) + 4} anchor="middle" fill={r.c}>{r.d}</Label>
        </g>
      ))}
      <Label x={40} y={436}>{"RULES DECIDE  ·  LLM AGENT EXPLAINS  ·  RAG PLAYBOOKS"}</Label>
      </g>
    </svg>
  );
}

/* ——— FoodVerse: specialised agents feeding one ranked plan ——— */
function Food() {
  const cx = W / 2;
  const cy = H / 2 + 10;
  const agents = ["TASTE", "BUDGET", "DISCOVERY", "LIVE MENUS", "AVAILABILITY", "NUTRITION", "LAST CALL", "PLANNING"];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="f-glow">
          <stop offset="0%" stopColor="#FF8A3D" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#FF8A3D" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r="190" fill="url(#f-glow)" />
      {agents.map((a, i) => {
        const ang = (Math.PI * 2 * i) / agents.length - Math.PI / 2;
        const x = cx + Math.cos(ang) * 170;
        const y = cy + Math.sin(ang) * 150;
        return (
          <g key={a}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke="rgba(255,138,61,0.35)" strokeDasharray="3 6" className="anim-dash" />
            <circle cx={x} cy={y} r="7" fill="#0B0D11" stroke="#FFB27A" strokeWidth="1.6" />
            <Label x={x} y={y + (y > cy ? 24 : -14)} anchor="middle" fill="rgba(236,238,242,0.75)">{a}</Label>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="44" fill="rgba(10,12,16,0.9)" stroke="#FF8A3D" strokeWidth="1.8" />
      <circle cx={cx} cy={cy} r="56" fill="none" stroke="#FF8A3D" strokeOpacity="0.5" className="anim-ping" />
      <Label x={cx} y={cy - 2} anchor="middle" fill="#FFD3B0">RAG +</Label>
      <Label x={cx} y={cy + 14} anchor="middle" fill="#FFD3B0">RANKER</Label>
      <Label x={24} y={H - 22}>AGENTS → HYBRID RAG → ML RANKING</Label>
    </svg>
  );
}

const map: Record<ProjectVisual, () => React.JSX.Element> = {
  bondly: Bondly,
  career: Career,
  session: Session,
  route: Route,
  zolra: Zolra,
  twin: Twin,
  diet: Diet,
  food: Food,
};

export function ProjectArt({ kind }: { kind: ProjectVisual }) {
  const C = map[kind];
  return <C />;
}
