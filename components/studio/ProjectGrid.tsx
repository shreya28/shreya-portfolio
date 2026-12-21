"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { Project } from "@/content/site";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { Chip, RouteGlyph } from "./Primitives";

const filters = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI / ML" },
  { id: "web", label: "Full-stack" },
  { id: "mobile", label: "Mobile" },
] as const;
type Filter = (typeof filters)[number]["id"];

function tagsFor(p: Project): Filter[] {
  const c = p.category.toLowerCase();
  const t: Filter[] = ["all"];
  if (/\bai\b|machine learning/.test(c)) t.push("ai");
  if (/full stack|saas/.test(c)) t.push("web");
  if (/android|mobile/.test(c)) t.push("mobile");
  return t;
}

type More = { name: string; category: string; description: string; href?: string };

export function ProjectGrid({ projects, more, github }: { projects: Project[]; more: More[]; github: string }) {
  const [filter, setFilter] = useState<Filter>("all");
  // When the AI guide opens a project, show every card so it can be highlighted.
  useEffect(() => {
    const on = () => setFilter("all");
    window.addEventListener("agent-open-project", on);
    return () => window.removeEventListener("agent-open-project", on);
  }, []);
  const shown = projects.filter((p) => tagsFor(p).includes(filter));

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="mb-6 flex flex-wrap gap-1.5">
        {filters.map((f) => {
          const count = projects.filter((p) => tagsFor(p).includes(f.id)).length;
          const on = f.id === filter;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(f.id)}
              className={`inline-flex h-9 items-center gap-2 rounded-full px-4 text-sm transition-colors ${
                on ? "bg-fg text-bg" : "border border-line text-muted hover:border-line-strong hover:text-fg"
              }`}
            >
              {f.label}
              <span className={`font-mono text-[11px] ${on ? "opacity-60" : "text-subtle"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} project{shown.length === 1 ? "" : "s"}
      </p>

      <div key={filter} className="grid gap-4 md:grid-cols-2">
        {shown.map((p, i) => (
          <ProjectCard key={p.id} project={p} featured={p.id === "smartroute"} delay={i * 40} />
        ))}
      </div>

      {filter === "all" && more.length > 0 && (
        <div className="mt-10">
          <p className="text-xs font-medium text-subtle">Also built</p>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {more.map((m) => (
              <li key={m.name}>
                <a
                  href={m.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:gap-6"
                >
                  <span className="w-48 shrink-0 font-medium">{m.name}</span>
                  <span className="flex-1 text-sm text-muted">{m.description}</span>
                  <ArrowUpRight className="hidden size-4 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg sm:block" />
                </a>
              </li>
            ))}
          </ul>
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
          >
            <GithubIcon className="size-4" /> More experiments on GitHub <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project: p, featured, delay }: { project: Project; featured: boolean; delay: number }) {
  return (
    <article
      data-project-id={p.id}
      style={{ animationDelay: `${delay}ms` }}
      className={`fade-in group flex flex-col rounded-2xl border bg-surface p-5 transition-colors hover:border-line-strong md:p-6 ${
        featured ? "border-accent/40 md:col-span-2" : "border-line"
      }`}
    >
      <div className={featured ? "grid gap-8 md:grid-cols-[1fr_280px]" : ""}>
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span aria-hidden className="size-2 rounded-full" style={{ background: p.accent }} />
            <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">{p.category}</p>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
            <h3 className={`font-semibold tracking-tight ${featured ? "text-3xl" : "text-xl"}`}>{p.name}</h3>
            {featured && <Chip tone="accent">{p.id === "smartroute" ? "Research project" : "Featured project"}</Chip>}
          </div>
          <p className="mt-2 text-pretty leading-relaxed text-muted">{p.description}</p>
          {p.approach && <p className="mt-3 text-pretty text-sm leading-relaxed text-subtle">{p.approach}</p>}

          {p.features && p.features.length > 0 && (
            <details className="mt-4 border-t border-line pt-3">
              <summary className="flex items-center gap-2 text-sm font-medium text-muted hover:text-fg">
                Key features
                <ChevronDown className="chev size-4 transition-transform duration-300" aria-hidden />
              </summary>
              <ul className="space-y-1.5 pt-3 text-sm leading-relaxed text-muted">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <span aria-hidden className="mt-[0.6em] size-1 shrink-0 rounded-full bg-accent" />
                    {f}
                  </li>
                ))}
              </ul>
            </details>
          )}

          {p.stack && p.stack.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </div>
          )}

          {(p.live || p.github) && (
            <div className="mt-auto flex flex-wrap gap-2 pt-5">
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-fg px-3.5 text-sm font-medium text-bg"
                >
                  Live demo <ArrowUpRight className="size-4" />
                </a>
              )}
              {p.demo && (
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line-strong px-3.5 text-sm font-medium hover:bg-surface-2"
                >
                  Demo video <ArrowUpRight className="size-4" />
                </a>
              )}
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line-strong px-3.5 text-sm font-medium hover:bg-surface-2"
                >
                  <GithubIcon className="size-4" /> Source
                </a>
              )}
            </div>
          )}
        </div>
        {featured && (
          <div className="hidden flex-col justify-center rounded-xl border border-line bg-bg/50 p-5 md:flex">
            <RouteGlyph className="w-full" />
            <p className="mt-3 font-mono text-[11px] text-subtle">route planning under disruption</p>
          </div>
        )}
      </div>
    </article>
  );
}
