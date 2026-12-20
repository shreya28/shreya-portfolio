import type { ClientPersonaId } from "./personas";

export type AgentMood = "happy" | "excited" | "thinking" | "sleepy";

/**
 * The guides, drawn in SVG. Body motion (bobbing, blinking, waving, sparkles,
 * colour shifts) comes from classes in agent.css; the face changes with
 * `mood`. The eyes follow the pointer through the --lx/--ly CSS variables.
 */
export function Character({ persona, mood = "happy", className = "" }: { persona: ClientPersonaId; mood?: AgentMood; className?: string }) {
  const C = persona === "byte" ? Byte : persona === "nova" ? Nova : Pixel;
  return <C mood={mood} className={`ag-char ag-mood-${mood} ${className}`} />;
}

type P = { mood: AgentMood; className: string };

/** Big shiny eyes, a tiny mouth and rosy cheeks, shared by all three. */
function Face({ mood, cx, cy, gap, color, blush, size = 1 }: { mood: AgentMood; cx: number; cy: number; gap: number; color: string; blush: string; size?: number }) {
  const s = size;
  const l = cx - gap / 2;
  const r = cx + gap / 2;
  const eye = (ex: number) =>
    mood === "sleepy" ? (
      <path key={ex} d={`M${ex - 5.5 * s} ${cy} q${5.5 * s} ${4 * s} ${11 * s} 0`} stroke={color} strokeWidth={2.6 * s} fill="none" strokeLinecap="round" />
    ) : mood === "excited" ? (
      <path key={ex} d={`M${ex - 5.5 * s} ${cy + 2 * s} q${5.5 * s} ${-9 * s} ${11 * s} 0`} stroke={color} strokeWidth={2.8 * s} fill="none" strokeLinecap="round" />
    ) : (
      <g key={ex}>
        <ellipse cx={ex} cy={cy} rx={5.4 * s} ry={6.6 * s} fill={color} />
        <circle cx={ex + 1.8 * s} cy={cy - 2.4 * s} r={2 * s} fill="#fff" />
        <circle cx={ex - 1.8 * s} cy={cy + 2.6 * s} r={0.95 * s} fill="#fff" opacity="0.85" />
      </g>
    );
  return (
    <g className="ag-face">
      <g className="ag-look">
        <g className="ag-eyes" style={{ transformOrigin: `${cx}px ${cy}px` }}>
          {eye(l)}
          {eye(r)}
        </g>
        {mood === "thinking" ? (
          <ellipse cx={cx + 3 * s} cy={cy + 11 * s} rx={2.4 * s} ry={2.8 * s} fill={color} />
        ) : mood === "excited" ? (
          <g>
            <path d={`M${cx - 6 * s} ${cy + 8 * s} q${6 * s} ${10 * s} ${12 * s} 0 z`} fill={color} />
            <ellipse cx={cx} cy={cy + 12.2 * s} rx={3 * s} ry={1.8 * s} fill="#ff7a9c" />
          </g>
        ) : mood === "sleepy" ? (
          <ellipse cx={cx} cy={cy + 10 * s} rx={2 * s} ry={2.4 * s} fill={color} opacity="0.85" />
        ) : (
          // A little "ω" smile.
          <path
            d={`M${cx - 6 * s} ${cy + 9 * s} q${3 * s} ${4.5 * s} ${6 * s} 0 q${3 * s} ${4.5 * s} ${6 * s} 0`}
            stroke={color}
            strokeWidth={2.3 * s}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </g>
      <ellipse className="ag-blush" cx={l - 6 * s} cy={cy + 9 * s} rx={5.5 * s} ry={3.2 * s} fill={blush} />
      <ellipse className="ag-blush" cx={r + 6 * s} cy={cy + 9 * s} rx={5.5 * s} ry={3.2 * s} fill={blush} />
      {mood === "sleepy" && (
        <g className="ag-zz" fill={color} fontFamily="system-ui, sans-serif" fontWeight="800">
          <text x={r + 14 * s} y={cy - 14 * s} fontSize={11 * s}>z</text>
          <text x={r + 22 * s} y={cy - 24 * s} fontSize={8 * s}>z</text>
        </g>
      )}
    </g>
  );
}

/** Byte — a round little robot with a heart antenna and a jet. */
function Byte({ mood, className }: P) {
  return (
    <svg viewBox="0 0 120 130" className={className} aria-hidden style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="byte-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#323a52" />
          <stop offset="1" stopColor="#151925" />
        </linearGradient>
        <radialGradient id="byte-jet" cx="0.5" cy="0" r="1">
          <stop offset="0" stopColor="#7df9ff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#00f5ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse className="ag-shadow" cx="60" cy="127" rx="24" ry="3.5" fill="#00f5ff" opacity="0.18" />
      <g className="ag-body">
        <ellipse className="byte-jet" cx="60" cy="116" rx="9" ry="12" fill="url(#byte-jet)" />
        {/* Little arms */}
        <g className="ag-arm-l" style={{ transformOrigin: "34px 96px" }}>
          <rect x="22" y="92" width="16" height="9" rx="4.5" fill="#a855f7" />
          <circle cx="22" cy="96.5" r="5" fill="#c9a4ff" />
        </g>
        <g className="ag-arm-r" style={{ transformOrigin: "86px 96px" }}>
          <rect x="82" y="92" width="16" height="9" rx="4.5" fill="#a855f7" />
          <circle cx="98" cy="96.5" r="5" fill="#c9a4ff" />
        </g>
        {/* Belly */}
        <ellipse cx="60" cy="99" rx="22" ry="12" fill="#1c2130" stroke="#00f5ff" strokeWidth="2" />
        <path className="byte-tip" d="M60 104 l-4.4 -4.2 a2.6 2.6 0 0 1 4.4 -3.4 a2.6 2.6 0 0 1 4.4 3.4 z" fill="#ff4fd8" />
        {/* Antenna with a heart */}
        <line x1="60" y1="27" x2="60" y2="13" stroke="#8a91a3" strokeWidth="3" strokeLinecap="round" />
        <path className="byte-tip" d="M60 14 l-6.5 -6.2 a3.9 3.9 0 0 1 6.5 -5 a3.9 3.9 0 0 1 6.5 5 z" fill="#b6ff5c" />
        {/* Ear pods */}
        <circle cx="17" cy="58" r="7.5" fill="#a855f7" />
        <circle cx="103" cy="58" r="7.5" fill="#a855f7" />
        <circle cx="17" cy="58" r="3" fill="#e2ccff" />
        <circle cx="103" cy="58" r="3" fill="#e2ccff" />
        {/* Head */}
        <rect x="18" y="25" width="84" height="66" rx="31" fill="url(#byte-body)" stroke="#00f5ff" strokeWidth="2.5" />
        <rect x="27" y="36" width="66" height="44" rx="21" fill="#070a11" stroke="#00f5ff" strokeOpacity="0.45" strokeWidth="1.5" />
        <ellipse cx="44" cy="40" rx="9" ry="3" fill="#fff" opacity="0.12" />
        <Face mood={mood} cx={60} cy={56} gap={26} color="#00f5ff" blush="#ff4fd8" />
      </g>
    </svg>
  );
}

/** Points of a five-pointed star centred on (cx, cy). */
function starPoints(cx: number, cy: number, R: number, r: number) {
  return Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const d = i % 2 ? r : R;
    return `${(cx + Math.cos(a) * d).toFixed(1)},${(cy + Math.sin(a) * d).toFixed(1)}`;
  }).join(" ");
}

/** Nova — a chubby, glowing little star. */
function Nova({ mood, className }: P) {
  const pts = starPoints(60, 68, 46, 27);
  return (
    <svg viewBox="0 0 120 130" className={className} aria-hidden style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id="nova-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity="0.6" />
          <stop offset="1" stopColor="#8fb0ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="nova-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff6cf" />
          <stop offset="0.55" stopColor="#ffd56e" />
          <stop offset="1" stopColor="#ffb35a" />
        </linearGradient>
      </defs>
      <circle className="nova-halo" cx="60" cy="66" r="58" fill="url(#nova-glow)" />
      <g className="nova-trail" fill="#ffe7a1">
        <circle cx="112" cy="84" r="5" opacity="0.55" />
        <circle cx="124" cy="92" r="3.5" opacity="0.4" />
        <circle cx="134" cy="99" r="2.2" opacity="0.3" />
      </g>
      <ellipse className="ag-shadow" cx="60" cy="127" rx="22" ry="3" fill="#8fb0ff" opacity="0.22" />
      <g className="ag-body">
        {/* A thick, matching stroke rounds every point. */}
        <polygon points={pts} fill="url(#nova-body)" stroke="#ffc85c" strokeWidth="13" strokeLinejoin="round" />
        <polygon points={pts} fill="url(#nova-body)" />
        <ellipse cx="44" cy="48" rx="7" ry="4" fill="#fff" opacity="0.6" transform="rotate(-30 44 48)" />
        <Face mood={mood} cx={60} cy={68} gap={22} color="#5a3d1a" blush="#ff8f8f" />
      </g>
      <g className="nova-sparks" fill="#cfe0ff">
        <path d="M12 20 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" />
        <path d="M106 14 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5 -4 l-4 -1.5 l4 -1.5 z" />
        <circle cx="10" cy="98" r="2.2" />
      </g>
    </svg>
  );
}

/** Pixel — a squishy, colour-changing paint blob in a beret, brush in hand. */
function Pixel({ mood, className }: P) {
  return (
    <svg viewBox="0 0 120 130" className={className} aria-hidden style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="pixel-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff8cc0" />
          <stop offset="0.5" stopColor="#ffa557" />
          <stop offset="1" stopColor="#ffd84f" />
        </linearGradient>
      </defs>
      <ellipse className="ag-shadow" cx="60" cy="126" rx="30" ry="4" fill="#1d1a2b" opacity="0.15" />
      <g className="ag-body">
        <g className="pixel-paint">
          <path
            d="M60 30 C88 30 104 48 104 74 C104 92 98 106 86 112 C82 114 83 122 77 122 C71 122 72 114 66 114 L52 114 C46 114 45 123 39 123 C33 123 34 114 30 110 C20 102 16 90 16 74 C16 48 32 30 60 30 Z"
            fill="url(#pixel-body)"
            stroke="#1d1a2b"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
        </g>
        {/* Beret */}
        <path d="M30 36 C34 18 70 12 88 24 C96 30 92 38 82 38 C66 40 46 42 30 36 Z" fill="#6c5cff" stroke="#1d1a2b" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M62 15 q1 -6 5 -7" stroke="#1d1a2b" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <ellipse cx="40" cy="54" rx="8" ry="4.5" fill="#fff" opacity="0.55" transform="rotate(-25 40 54)" />
        <Face mood={mood} cx={60} cy={72} gap={26} color="#1d1a2b" blush="#ff4f7b" size={1.05} />
        {/* Brush arm */}
        <g className="ag-arm-r" style={{ transformOrigin: "100px 86px" }}>
          <path d="M100 86 q8 -2 10 -10" stroke="#1d1a2b" strokeWidth="5" fill="none" strokeLinecap="round" />
          <rect x="106" y="54" width="5" height="24" rx="2.5" fill="#8b5a2b" stroke="#1d1a2b" strokeWidth="1.6" transform="rotate(14 108 66)" />
          <path d="M110 52 c-4 -1 -6 -6 -3 -10 c3 3 7 4 6 9 z" fill="#2ec4b6" stroke="#1d1a2b" strokeWidth="1.6" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
}
