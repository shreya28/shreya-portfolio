/* Small illustrated pieces, all inline SVG. */

export function Star({ className = "", color = "#FFD84D" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="M12 1.5c.6 4.6 2.4 6.9 6.9 8.1.9.2.9 1.5 0 1.7-4.5 1.2-6.3 3.5-6.9 8.1-.1.9-1.4.9-1.5 0-.6-4.6-2.4-6.9-6.9-8.1-.9-.2-.9-1.5 0-1.7 4.5-1.2 6.3-3.5 6.9-8.1.1-.9 1.4-.9 1.5 0Z"
        fill={color}
      />
    </svg>
  );
}

export function Flower({ className = "", petal = "#FFB8D2", center = "#FFF0A8" }: { className?: string; petal?: string; center?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="20" cy="10" rx="6.5" ry="9" fill={petal} stroke="#40344F" strokeWidth="1.3" transform={`rotate(${r} 20 20)`} />
      ))}
      <circle cx="20" cy="20" r="5.5" fill={center} stroke="#40344F" strokeWidth="1.3" />
    </svg>
  );
}

export function Cloud({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 56" className={className} aria-hidden>
      <path
        d="M24 50h74a18 18 0 0 0 2-36 24 24 0 0 0-44-6 16 16 0 0 0-26 10A16 16 0 0 0 24 50Z"
        fill="#FFFFFF"
        stroke="#40344F"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeartDoodle({ className = "", color = "#FFAED0" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="M12 20.5s-7.5-4.6-9.2-9.3C1.6 7.8 3.9 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.3 0 5.6 3.3 4.4 6.7-1.7 4.7-9.2 9.3-9.2 9.3Z"
        fill={color}
        stroke="#40344F"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

