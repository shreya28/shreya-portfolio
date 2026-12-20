/**
 * Switches between the site's design modes. Each mode is its own route with
 * its own root layout and stylesheet, so these are plain links (a full page
 * load keeps the two stylesheets from mixing).
 */
export const designModes = [
  { id: "pastel", label: "Pastel", href: "/" },
  { id: "cyber", label: "Cyber", href: "/cyber" },
  { id: "classic", label: "Classic", href: "/classic" },
  { id: "studio", label: "Studio", href: "/studio" },
] as const;

export type DesignMode = (typeof designModes)[number]["id"];

export function ModeSwitch({ current, className = "" }: { current: DesignMode; className?: string }) {
  return (
    <div role="group" aria-label="Design mode" className={`inline-flex items-center rounded-lg border border-line p-0.5 ${className}`}>
      {designModes.map((m) => {
        const active = m.id === current;
        return (
          <a
            key={m.id}
            href={m.href}
            aria-current={active ? "page" : undefined}
            className={`flex-1 rounded-md px-2 py-1 text-center font-mono text-[10.5px] uppercase tracking-[0.06em] transition-colors duration-300 ${
              active ? "bg-fg text-ink-950" : "text-muted hover:text-fg"
            }`}
          >
            {m.label}
          </a>
        );
      })}
    </div>
  );
}
