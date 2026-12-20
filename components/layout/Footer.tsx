import { ArrowUp } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { navItems, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/50 to-transparent" />
      <div className="container-x py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <BrandMark id="footer" className="size-10" />
              <p className="font-display text-[clamp(1.8rem,3.5vw,2.6rem)] font-medium leading-none tracking-[-0.03em] text-fg">{site.name}</p>
            </div>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">{site.role}</p>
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
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
          <p>
            © {new Date().getFullYear()} {site.name} · Built with Next.js
          </p>
          <div className="flex items-center gap-5">
            {site.github && (
              <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" className="transition-colors hover:text-fg">
                <GithubIcon className="size-4" />
              </a>
            )}
            {site.linkedin && (
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" className="transition-colors hover:text-fg">
                <LinkedinIcon className="size-4" />
              </a>
            )}
            <a href="#home" className="group inline-flex items-center gap-2 transition-colors hover:text-fg">
              Back to top
              <ArrowUp className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
