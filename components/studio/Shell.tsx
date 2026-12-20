import { ArrowUp, Download } from "lucide-react";
import { site } from "@/content/site";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { ModeSwitch } from "@/components/ui/ModeSwitch";
import { CopyEmail, PaletteButton, ThemeToggle } from "./Controls";
import { NavList } from "./NavList";
import { Monogram } from "./Primitives";

export const studioNav = [
  { id: "home", label: "Intro" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;

const iconBtn =
  "grid size-10 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-fg";

export function Sidebar({ resume }: { resume: string | null }) {
  return (
    <aside className="sticky top-0 hidden h-dvh flex-col overflow-y-auto py-10 lg:flex">
      <a href="#home" className="flex items-center gap-3 rounded-lg">
        <Monogram />
        <span>
          <span className="block text-[15px] font-semibold tracking-tight">{site.name}</span>
          <span className="block text-xs text-muted">Software Engineer · AI/ML</span>
        </span>
      </a>

      <p className="mt-6 inline-flex items-center gap-2 self-start rounded-full border border-line px-2.5 py-1 text-xs text-muted">
        <span className="live-dot" aria-hidden />
        {site.availability}
      </p>

      <nav aria-label="Sections" className="mt-8">
        <NavList items={studioNav} variant="rail" />
      </nav>

      <div className="mt-auto space-y-3 pt-8">
        <PaletteButton variant="wide" />
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconBtn}>
              <GithubIcon className="size-[18px]" />
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconBtn}>
              <LinkedinIcon className="size-[18px]" />
            </a>
            <CopyEmail email={site.email} variant="icon" />
            {resume && (
              <a href={resume} download="" aria-label="Download resume" className={iconBtn}>
                <Download className="size-[18px]" />
              </a>
            )}
          </div>
          <ThemeToggle />
        </div>
        <ModeSwitch current="studio" className="w-full justify-between" />
      </div>
    </aside>
  );
}

export function MobileHeader() {
  return (
    <header className="sticky top-0 z-40 -mx-5 border-b border-line bg-bg/85 backdrop-blur-md sm:-mx-8 lg:hidden">
      <div className="flex h-14 items-center gap-2.5 px-5 sm:px-8">
        <a href="#home" className="flex items-center gap-2.5">
          <Monogram size={30} />
          <span className="text-sm font-semibold tracking-tight">{site.name}</span>
        </a>
        <div className="ml-auto flex items-center">
          <PaletteButton variant="icon" />
          <ThemeToggle />
        </div>
      </div>
      <nav aria-label="Sections">
        <NavList items={studioNav} variant="chips" />
      </nav>
    </header>
  );
}

export function StudioFooter() {
  return (
    <footer className="border-t border-line py-10 text-sm text-muted">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <div className="flex items-center gap-3">
          <span className="text-xs text-subtle">Design</span>
          <ModeSwitch current="studio" />
          <a href="#home" aria-label="Back to top" className={iconBtn}>
            <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
