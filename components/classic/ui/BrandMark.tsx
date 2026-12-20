/** The "ss" monogram: a gradient-edged tile used in the nav, hero stage and favicon. */
export function BrandMark({ id, className = "" }: { id: string; className?: string }) {
  const g = `bm-${id}`;
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8fb0ff" />
          <stop offset="55%" stopColor="#9c8cff" />
          <stop offset="100%" stopColor="#4fd8ff" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="38" height="38" rx="11" fill="#0e1116" stroke={`url(#${g})`} strokeWidth="1.2" />
      <text x="19" y="27.5" textAnchor="middle" fontSize="21" fontStyle="italic" fill={`url(#${g})`} style={{ fontFamily: "var(--font-instrument-serif)" }}>
        ss
      </text>
      <circle cx="31" cy="9.5" r="2.4" fill="#4fd8ff" />
    </svg>
  );
}
