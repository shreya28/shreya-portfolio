// Server-safe building blocks for the Studio mode (no client JS).

export function Monogram({ size = 36 }: { size?: number }) {
  return (
    <span
      aria-hidden
      className="grid shrink-0 place-items-center rounded-[10px] bg-fg font-semibold leading-none text-bg"
      style={{ width: size, height: size, fontSize: Math.round(size * 0.46) }}
    >
      <span>
        S<span className="text-accent">.</span>
      </span>
    </span>
  );
}

export function Section({
  id,
  index,
  label,
  title,
  intro,
  children,
}: {
  id: string;
  index: string;
  label: string;
  title: React.ReactNode;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-16 md:py-24">
      <header className="reveal mb-10 max-w-2xl md:mb-12">
        <p className="font-mono text-xs text-subtle">
          <span className="text-accent">{index}</span> / {label}
        </p>
        <h2 id={`${id}-title`} className="mt-3 text-balance text-3xl font-semibold tracking-[-0.025em] md:text-[2.5rem] md:leading-[1.1]">
          {title}
        </h2>
        {intro && <p className="mt-4 text-pretty leading-relaxed text-muted">{intro}</p>}
      </header>
      {children}
    </section>
  );
}

export function Chip({ children, tone = "plain" }: { children: React.ReactNode; tone?: "plain" | "accent" }) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-1 text-xs ${
        tone === "accent" ? "bg-accent-soft text-accent" : "border border-line bg-surface text-muted"
      }`}
    >
      {children}
    </span>
  );
}

/**
 * A route being found across a grid with blocked cells — a quiet nod to SmartRoute.
 * Drawn once with CSS; static under reduced motion.
 */
export function RouteGlyph({ className = "" }: { className?: string }) {
  const cols = 12;
  const rows = 6;
  const blocked = [
    [3, 1],
    [3, 2],
    [6, 3],
    [6, 4],
    [7, 3],
    [9, 1],
  ];
  const isBlocked = (x: number, y: number) => blocked.some(([bx, by]) => bx === x && by === y);
  const p = (x: number, y: number) => `${10 + x * 20},${10 + y * 20}`;
  const route = [
    [0, 4],
    [2, 4],
    [2, 3],
    [4, 3],
    [4, 1],
    [5, 1],
    [5, 2],
    [8, 2],
    [8, 4],
    [11, 4],
    [11, 1],
  ];
  const end = route[route.length - 1];
  return (
    <svg viewBox="0 0 240 120" className={className} aria-hidden fill="none">
      {Array.from({ length: cols * rows }, (_, i) => {
        const x = i % cols;
        const y = Math.floor(i / cols);
        return isBlocked(x, y) ? (
          <rect key={i} x={10 + x * 20 - 7} y={10 + y * 20 - 7} width="14" height="14" rx="3" className="fill-line-strong" />
        ) : (
          <circle key={i} cx={10 + x * 20} cy={10 + y * 20} r="1.3" className="fill-subtle" opacity="0.5" />
        );
      })}
      <polyline
        points={route.map(([x, y]) => p(x, y)).join(" ")}
        pathLength={1}
        className="route-path stroke-accent"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={10} cy={90} r="4" className="fill-bg stroke-accent" strokeWidth="2" />
      <circle cx={10 + end[0] * 20} cy={10 + end[1] * 20} r="4" className="fill-accent" />
      <circle cx={10 + end[0] * 20} cy={10 + end[1] * 20} r="4" className="route-ring stroke-accent" strokeWidth="1.5" />
    </svg>
  );
}
