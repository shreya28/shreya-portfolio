export type Mood = "happy" | "excited" | "thinking" | "laughing" | "surprised" | "sleepy";

const INK = "#40344F";
const FUR = "#FFFDF7";
const BLUSH = "#FFB8D2";

/**
 * Mochi — a tiny bunny drawn in SVG. Body motion (bobbing, blinking, ear
 * twitches, hopping, waving, per-mood bounces) comes from CSS classes in
 * pastel.css; the face changes with `mood`.
 */
export function Bunny({
  className = "",
  walking = false,
  waving = false,
  facing = 1,
  mood = "happy",
}: {
  className?: string;
  walking?: boolean;
  waving?: boolean;
  facing?: 1 | -1;
  mood?: Mood;
}) {
  return (
    <svg
      viewBox="0 0 120 140"
      className={`${className} mochi-mood-${mood} ${walking ? "mochi-walking" : ""} ${waving ? "mochi-waving" : ""}`}
      style={{ transform: facing === -1 ? "scaleX(-1)" : undefined, overflow: "visible" }}
      aria-hidden
    >
      <ellipse className="mochi-shadow" cx="60" cy="133" rx="30" ry="4.5" fill="rgb(64 52 79 / 0.14)" />
      <g className="mochi-body">
        {/* Ears */}
        <g className="mochi-ear-l">
          <ellipse cx="44" cy="36" rx="11" ry="27" fill={FUR} stroke={INK} strokeWidth="2.2" />
          <ellipse cx="44" cy="39" rx="5" ry="18" fill={BLUSH} />
        </g>
        <g className="mochi-ear-r">
          <g transform="rotate(10 78 62)">
            <ellipse cx="78" cy="36" rx="11" ry="27" fill={FUR} stroke={INK} strokeWidth="2.2" />
            <ellipse cx="78" cy="39" rx="5" ry="18" fill={BLUSH} />
          </g>
          {/* Lavender bow */}
          <g transform="translate(84 60)">
            <path d="M0 0 L-9 -6 L-9 6 Z M0 0 L9 -6 L9 6 Z" fill="#DCCBFF" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
            <circle r="2.6" fill="#B79DFF" stroke={INK} strokeWidth="1.4" />
          </g>
        </g>

        {/* Feet */}
        <ellipse className="mochi-foot-l" cx="45" cy="124" rx="11" ry="6.5" fill={FUR} stroke={INK} strokeWidth="2.2" />
        <ellipse className="mochi-foot-r" cx="75" cy="124" rx="11" ry="6.5" fill={FUR} stroke={INK} strokeWidth="2.2" />

        {/* Body */}
        <ellipse cx="60" cy="90" rx="40" ry="36" fill={FUR} stroke={INK} strokeWidth="2.2" />
        <ellipse cx="60" cy="104" rx="20" ry="14" fill="#FFF0F6" />

        {/* Cheeks */}
        <ellipse cx="37" cy="97" rx="7.5" ry="4.5" fill={BLUSH} opacity={mood === "laughing" || mood === "excited" ? 1 : 0.75} />
        <ellipse cx="83" cy="97" rx="7.5" ry="4.5" fill={BLUSH} opacity={mood === "laughing" || mood === "excited" ? 1 : 0.75} />

        <Eyes mood={mood} />
        <Mouth mood={mood} />

        {/* Paws */}
        <g className="mochi-paw">
          <ellipse cx="97" cy="98" rx="7" ry="9" fill={FUR} stroke={INK} strokeWidth="2.2" />
        </g>
        <g className={mood === "thinking" ? "mochi-chin-paw" : undefined}>
          <ellipse cx="23" cy="100" rx="6.5" ry="8.5" fill={FUR} stroke={INK} strokeWidth="2.2" />
        </g>
      </g>

      {/* Mood extras float outside the bobbing body */}
      {mood === "sleepy" && (
        <g className="mochi-zz" fill={INK} fontFamily="var(--font-fredoka), sans-serif" fontWeight="700">
          <text x="96" y="40" fontSize="16">z</text>
          <text x="106" y="24" fontSize="12">z</text>
        </g>
      )}
      {mood === "thinking" && (
        <g className="mochi-think-dots" fill="#B79DFF">
          <circle cx="96" cy="46" r="3" />
          <circle cx="106" cy="36" r="4" />
          <circle cx="116" cy="22" r="5.5" />
        </g>
      )}
      {mood === "excited" && (
        <g className="mochi-sparks" fill="#FFD84D" stroke={INK} strokeWidth="1.2">
          <path d="M14 44 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" />
          <path d="M104 58 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" />
        </g>
      )}
      {mood === "surprised" && (
        <g stroke={INK} strokeWidth="2.2" strokeLinecap="round" className="mochi-pop">
          <path d="M20 52 l-7 -6" />
          <path d="M26 44 l-3 -9" />
          <path d="M100 52 l7 -6" />
        </g>
      )}
    </svg>
  );
}

function Eyes({ mood }: { mood: Mood }) {
  switch (mood) {
    case "excited":
    case "laughing":
      // Happy closed arcs; laughing squeezes them into > <
      return mood === "laughing" ? (
        <g fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M42 81 l8 5 -8 5" />
          <path d="M78 81 l-8 5 8 5" />
        </g>
      ) : (
        <g fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round">
          <path d="M41 88 q6 -9 12 0" />
          <path d="M67 88 q6 -9 12 0" />
        </g>
      );
    case "sleepy":
      return (
        <g fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round">
          <path d="M41 87 q6 5 12 0" />
          <path d="M67 87 q6 5 12 0" />
        </g>
      );
    case "surprised":
      return (
        <g>
          <circle cx="47" cy="85" r="7" fill="#fff" stroke={INK} strokeWidth="2.2" />
          <circle cx="47" cy="85" r="3.2" fill={INK} />
          <circle cx="73" cy="85" r="7" fill="#fff" stroke={INK} strokeWidth="2.2" />
          <circle cx="73" cy="85" r="3.2" fill={INK} />
        </g>
      );
    case "thinking":
      return (
        <g className="mochi-eye">
          <ellipse cx="49" cy="84" rx="5" ry="6.5" fill={INK} />
          <circle cx="51" cy="81" r="1.9" fill="#fff" />
          <ellipse cx="75" cy="84" rx="5" ry="6.5" fill={INK} />
          <circle cx="77" cy="81" r="1.9" fill="#fff" />
        </g>
      );
    default:
      return (
        <>
          <g className="mochi-eye">
            <ellipse cx="47" cy="86" rx="5" ry="6.5" fill={INK} />
            <circle cx="49" cy="83.5" r="1.9" fill="#fff" />
            <circle cx="45.6" cy="89" r="0.9" fill="#fff" />
          </g>
          <g className="mochi-eye">
            <ellipse cx="73" cy="86" rx="5" ry="6.5" fill={INK} />
            <circle cx="75" cy="83.5" r="1.9" fill="#fff" />
            <circle cx="71.6" cy="89" r="0.9" fill="#fff" />
          </g>
        </>
      );
  }
}

function Mouth({ mood }: { mood: Mood }) {
  const nose = <path d="M57.5 93.5 q2.5 1.8 5 0" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />;
  switch (mood) {
    case "excited":
    case "laughing":
      return (
        <>
          {nose}
          <path d="M53 97 q7 11 14 0 z" fill="#E86C98" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        </>
      );
    case "surprised":
      return (
        <>
          {nose}
          <ellipse cx="60" cy="101" rx="3.6" ry="4.6" fill="#E86C98" stroke={INK} strokeWidth="1.8" />
        </>
      );
    case "thinking":
      return (
        <>
          {nose}
          <path d="M56 99 q4 -2 8 1" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </>
      );
    case "sleepy":
      return (
        <>
          {nose}
          <ellipse cx="60" cy="100" rx="2.4" ry="1.8" fill="none" stroke={INK} strokeWidth="1.6" />
        </>
      );
    default:
      return (
        <>
          {nose}
          <path d="M55 96.5 q2.5 3.2 5 0 q2.5 3.2 5 0" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </>
      );
  }
}
