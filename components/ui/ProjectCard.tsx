import { ArrowUpRight } from "lucide-react";
import { ArtFrame } from "@/components/visuals/ArtFrame";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { TechBadge } from "@/components/ui/TechBadge";
import type { Project } from "@/content/site";

export type CardLayout = "feature" | "left" | "right" | "stacked";

function Links({ project }: { project: Project }) {
  if (!project.github && !project.live) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-fg px-4 text-[13px] font-medium text-ink-950 transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(0,245,255,0.5),0_8px_24px_-8px_rgba(0,245,255,0.5)]"
        >
          Live demo <ArrowUpRight className="size-3.5" aria-hidden />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-line-strong px-4 text-[13px] font-medium text-fg transition-colors duration-300 hover:border-cyan/50"
        >
          Demo video <ArrowUpRight className="size-3.5" aria-hidden />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-line-strong px-4 text-[13px] font-medium text-fg transition-colors duration-300 hover:border-cyan/50"
        >
          <GithubIcon className="size-4" /> Source
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </div>
  );
}

function Details({ project, compact }: { project: Project; compact?: boolean }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-5">
        <div>
          <p className="mb-1.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">Problem</p>
          <p className="text-pretty text-[16px] leading-relaxed text-fg/90">{project.description}</p>
        </div>
        {project.approach && (
          <div>
            <p className="mb-1.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">Approach</p>
            <p className="text-pretty text-[15px] leading-relaxed text-muted">{project.approach}</p>
          </div>
        )}
        {project.features?.length && !compact ? (
          <div>
            <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">Key features</p>
            <ul className="space-y-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-3 text-[14.5px] leading-relaxed text-fg/80">
                  <span aria-hidden className="mt-[0.6em] h-px w-3 shrink-0" style={{ background: project.accent }} />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
      {project.stack?.length ? (
        <div className="flex flex-wrap gap-1.5" aria-label="Technology stack">
          {project.stack.map((s) => (
            <TechBadge key={s}>{s}</TechBadge>
          ))}
        </div>
      ) : null}
      <Links project={project} />
    </div>
  );
}

function Title({ project, index, big }: { project: Project; index: number; big?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
          <span className="size-1.5 rounded-full" style={{ background: project.accent, boxShadow: `0 0 10px ${project.accent}` }} aria-hidden />
          {project.category}
        </p>
        <h3
          className={`mt-3 font-medium leading-[0.95] tracking-[-0.035em] text-fg ${
            big ? "text-[clamp(2.6rem,5.5vw,4.6rem)]" : "text-[clamp(2rem,3.6vw,3rem)]"
          }`}
        >
          {project.name}
        </h3>
      </div>
      {!big && (
        <span
          aria-hidden
          className="select-none font-display text-[clamp(3rem,6vw,5rem)] font-medium leading-none tracking-[-0.06em] text-transparent"
          style={{ WebkitTextStroke: `1px ${project.accent}66` }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      )}
    </div>
  );
}

function Art({ project, className = "", number }: { project: Project; className?: string; number?: number }) {
  return (
    <div className={`group/art relative overflow-hidden rounded-xl border border-line ${className}`}>
      {number !== undefined && (
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-3 right-5 z-10 select-none font-display text-[clamp(4.5rem,10vw,9rem)] font-medium leading-none tracking-[-0.06em] text-transparent"
          style={{ WebkitTextStroke: `1px ${project.accent}55` }}
        >
          {String(number + 1).padStart(2, "0")}
        </span>
      )}
      <div className="h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/art:scale-[1.03]">
        <ArtFrame project={project} className="h-full w-full" />
      </div>
      {/* Scan line on hover */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-500 group-hover/art:opacity-100">
        <div className="anim-scan h-1/3 w-full bg-gradient-to-b from-transparent via-white/[0.04] to-transparent" />
      </div>
    </div>
  );
}

export function ProjectCard({ project, index, layout }: { project: Project; index: number; layout: CardLayout }) {
  if (layout === "feature") {
    return (
      <Reveal>
        <article
          className="relative overflow-hidden rounded-3xl border border-cyan/20 bg-ink-850/60 p-4 md:p-6"
          aria-labelledby={`p-${project.id}`}
        >
          <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent" />
          <div
            aria-hidden
            className="absolute -top-40 left-1/3 h-80 w-[60%] rounded-full bg-[radial-gradient(closest-side,rgba(0,245,255,0.12),transparent)]"
          />
          <div className="relative grid gap-6 lg:grid-cols-12 lg:gap-10">
            <Art project={project} number={index} className="aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:min-h-[560px]" />
            <div className="flex flex-col gap-8 p-2 lg:col-span-5 lg:py-4 lg:pr-2">
              <span className="w-fit rounded-md border border-cyan/30 bg-cyan/[0.06] px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-cyan">
                {project.id === "smartroute" ? "Featured · Research project" : "Featured project"}
              </span>
              <div id={`p-${project.id}`}>
                <Title project={project} index={index} big />
              </div>
              <Details project={project} />
            </div>
          </div>
        </article>
      </Reveal>
    );
  }

  if (layout === "stacked") {
    return (
      <Reveal className="h-full">
        <article className="group flex h-full flex-col gap-6 rounded-3xl border border-line bg-ink-850/40 p-4 transition-colors duration-500 hover:border-line-strong md:p-5" aria-labelledby={`p-${project.id}`}>
          <Art project={project} className="aspect-[16/11]" />
          <div className="flex flex-1 flex-col gap-6 p-2">
            <div id={`p-${project.id}`}>
              <Title project={project} index={index} />
            </div>
            <Details project={project} compact />
          </div>
        </article>
      </Reveal>
    );
  }

  const artRight = layout === "right";
  return (
    <Reveal>
      <article className="grid gap-6 rounded-3xl border border-line bg-ink-850/40 p-4 transition-colors duration-500 hover:border-line-strong md:p-5 lg:grid-cols-12 lg:gap-10" aria-labelledby={`p-${project.id}`}>
        <Art project={project} className={`aspect-[4/3] lg:col-span-6 ${artRight ? "lg:order-2" : ""}`} />
        <div className={`flex flex-col justify-center gap-8 p-2 lg:col-span-6 ${artRight ? "lg:order-1 lg:pl-4" : "lg:pr-4"}`}>
          <div id={`p-${project.id}`}>
            <Title project={project} index={index} />
          </div>
          <Details project={project} />
        </div>
      </article>
    </Reveal>
  );
}
