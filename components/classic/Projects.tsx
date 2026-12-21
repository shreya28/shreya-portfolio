"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import { SectionHeader } from "./ui/SectionHeader";
import { Reveal } from "./ui/Reveal";
import { Serif } from "./ui/Serif";
import { GithubIcon } from "./ui/BrandIcons";
import { ArtFrame } from "./visuals/ArtFrame";
import { ProjectModal } from "./ProjectModal";
import { projects, site, type Project } from "@/content/classic";

function Chapter({ project, index, onOpen }: { project: Project; index: number; onOpen: (p: Project, el: HTMLElement) => void }) {
  const flip = index % 2 === 1;
  const num = String(index + 1).padStart(2, "0");
  const total = String(projects.length).padStart(2, "0");

  return (
    <article aria-labelledby={`p-${project.id}`} className="grid items-center gap-10 border-t border-line py-14 md:py-20 lg:grid-cols-12 lg:gap-14">
      <Reveal className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <button
          type="button"
          onClick={(e) => onOpen(project, e.currentTarget)}
          aria-label={`Open ${project.name} details`}
          className="group relative block w-full overflow-hidden rounded-[24px] border border-line text-left transition-[border-color] duration-500 hover:border-line-strong md:rounded-[28px]"
        >
          <motion.div whileHover={{ scale: 1.025 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
            <ArtFrame project={project} className="aspect-[4/3]" />
          </motion.div>
          <span className="pointer-events-none absolute left-5 top-5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-fg/60">
            {num} — {project.category}
          </span>
          <span className="pointer-events-none absolute bottom-5 right-5 inline-flex translate-y-2 items-center gap-2 rounded-full border border-line-strong bg-ink-950/70 px-3.5 py-2 text-[12px] text-fg opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
            View details <Maximize2 className="size-3.5" aria-hidden />
          </span>
        </button>
      </Reveal>

      <Reveal delay={0.08} className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          <span className="size-1.5 rounded-full" style={{ background: project.accent }} aria-hidden />
          <span>
            {num} / {total}
          </span>
          <span className="h-px w-6 bg-line-strong" aria-hidden />
          <span>{project.category}</span>
        </div>
        <h3
          id={`p-${project.id}`}
          className="mt-6 text-[clamp(2.4rem,5vw,4.4rem)] font-medium leading-[0.95] tracking-[-0.04em] text-fg"
        >
          {project.name}
        </h3>
        <p className="mt-6 max-w-[460px] text-pretty text-[17px] leading-relaxed text-muted">{project.description}</p>
        <ul className="mt-7 flex flex-wrap gap-2" aria-label="Focus areas">
          {project.focus.map((f) => (
            <li key={f} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-fg/75">
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
          <button
            type="button"
            onClick={(e) => onOpen(project, e.currentTarget)}
            className="group inline-flex items-center gap-2 text-[14px] font-medium text-fg"
          >
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
              Project details
            </span>
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </button>
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[14px] text-muted transition-colors hover:text-fg">
              <GithubIcon className="size-4" /> Source
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[14px] text-muted transition-colors hover:text-fg">
              Live demo <ArrowUpRight className="size-4" aria-hidden />
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[14px] text-muted transition-colors hover:text-fg">
              Demo video <ArrowUpRight className="size-4" aria-hidden />
            </a>
          )}
        </div>
      </Reveal>
    </article>
  );
}

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const trigger = useRef<HTMLElement | null>(null);

  // Nova (the AI guide) can open a project for the visitor.
  useEffect(() => {
    const on = (e: Event) => {
      const p = projects.find((x) => x.id === (e as CustomEvent<string>).detail);
      if (p) setActive(p);
    };
    window.addEventListener("agent-open-project", on);
    return () => window.removeEventListener("agent-open-project", on);
  }, []);

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          id="projects-title"
          index="03"
          label="Projects"
          title={
            <>
              Selected <Serif className="text-accent-soft">work</Serif>.
            </>
          }
          lede="Builds across consumer AI, research, security, industrial systems and the web — each with its own problem and its own shape."
        />
        <div>
          {projects.map((p, i) => (
            <Chapter
              key={p.id}
              project={p}
              index={i}
              onOpen={(proj, el) => {
                trigger.current = el;
                setActive(proj);
              }}
            />
          ))}
        </div>
        {site.github && (
          <Reveal>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-6 border-y border-line py-8 md:py-10"
            >
              <span className="flex items-center gap-4">
                <GithubIcon className="size-5 text-muted transition-colors group-hover:text-fg" />
                <span className="text-[clamp(1.3rem,2.6vw,2rem)] font-medium tracking-[-0.03em] text-fg">
                  More experiments on <Serif className="text-accent-soft">GitHub</Serif>
                </span>
              </span>
              <ArrowUpRight
                className="size-6 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-fg"
                aria-hidden
              />
            </a>
          </Reveal>
        )}
      </div>
      <ProjectModal
        project={active}
        onClose={() => {
          setActive(null);
          trigger.current?.focus();
        }}
      />
    </section>
  );
}
