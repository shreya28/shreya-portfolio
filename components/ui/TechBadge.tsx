/** Minimal technology chip. `tone` tints the hover state. */
export function TechBadge({ children, tone = "cyan" }: { children: React.ReactNode; tone?: "cyan" | "violet" | "acid" }) {
  const hover =
    tone === "violet"
      ? "hover:border-violet/50 hover:text-fg"
      : tone === "acid"
        ? "hover:border-acid/50 hover:text-fg"
        : "hover:border-cyan/50 hover:text-fg";
  return (
    <span
      className={`inline-flex items-center rounded-md border border-line bg-ink-850/60 px-2.5 py-1 font-mono text-[11.5px] text-fg/75 transition-colors duration-300 ${hover}`}
    >
      {children}
    </span>
  );
}
