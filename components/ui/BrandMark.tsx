/** "S" monogram in a hairline tile with a cyan→violet stroke. Matches app/icon.svg. */
export function BrandMark({ id, className = "" }: { id: string; className?: string }) {
  const g = `bm-${id}`;
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#00F5FF" />
          <stop offset="1" stopColor="#A855F7" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="38" height="38" rx="9" fill="#10131B" stroke={`url(#${g})`} strokeWidth="1.2" />
      <path
        d="M26 13.5c-1.3-1.4-3.3-2.2-5.6-2.2-3.4 0-5.8 1.8-5.8 4.5 0 5.6 11.6 3.3 11.6 8.7 0 2.8-2.6 4.7-6.1 4.7-2.6 0-4.8-1-6.2-2.7"
        fill="none"
        stroke={`url(#${g})`}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="29" cy="28.5" r="1.9" fill="#B6FF5C" />
    </svg>
  );
}
