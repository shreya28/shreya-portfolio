/** Italic editorial accent used inside display headings. */
export function Serif({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <em className={`font-serif font-normal italic tracking-[-0.01em] ${className}`}>{children}</em>;
}
