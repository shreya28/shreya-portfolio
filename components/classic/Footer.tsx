import { ArrowUp } from "lucide-react";
import { navItems, site } from "@/content/classic";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-x py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-serif text-[clamp(2.4rem,5vw,3.6rem)] italic leading-none tracking-[-0.02em] text-fg">{site.name}</p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">{site.role}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-muted">
              {navItems.slice(1).map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="transition-colors hover:text-fg">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-12 flex items-center justify-between border-t border-line pt-6 text-[12px] text-subtle">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <a href="#home" className="group inline-flex items-center gap-2 transition-colors hover:text-fg">
            Back to top
            <ArrowUp className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
