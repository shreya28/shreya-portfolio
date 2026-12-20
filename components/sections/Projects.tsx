import { ArrowUpRight } from "lucide-react";
import { ProjectCard, type CardLayout } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { moreProjects, projects, site } from "@/content/site";

/** Composition per position: one feature, then alternating rows, a pair, and a closing row. */
function layoutFor(i: number, total: number): CardLayout {
  if (i === 0) return "feature";
  if (i === total - 1) return i % 2 ? "right" : "left";
  if (i === 2 || i === 3) return "stacked";
  return i % 2 ? "right" : "left";
}

export function Projects() {
  const layouts = projects.map((_, i) => layoutFor(i, projects.length));

  // Group consecutive "stacked" cards into a two-column row.
  const rows: { items: number[]; pair: boolean }[] = [];
  layouts.forEach((l, i) => {
    const last = rows[rows.length - 1];
    if (l === "stacked" && last?.pair && last.items.length < 2) last.items.push(i);
    else rows.push({ items: [i], pair: l === "stacked" });
  });

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeading
          index="03"
          label="Projects"
          id="projects-title"
          title={
            <>
              Selected <span className="text-gradient">engineering</span> work
            </>
          }
          subtitle="From intelligent systems to production-oriented applications."
        />

        <div className="space-y-6 md:space-y-8">
          {rows.map((row) =>
            row.pair ? (
              <div key={row.items.join("-")} className="grid gap-6 md:gap-8 lg:grid-cols-2">
                {row.items.map((i) => (
                  <ProjectCard key={projects[i].id} project={projects[i]} index={i} layout="stacked" />
                ))}
              </div>
            ) : (
              <ProjectCard key={projects[row.items[0]].id} project={projects[row.items[0]]} index={row.items[0]} layout={layouts[row.items[0]]} />
            ),
          )}
        </div>

        {(moreProjects.length > 0 || site.github) && (
          <Reveal className="mt-16 md:mt-20">
            <div className="flex flex-col gap-4 border-t border-line pt-8 md:flex-row md:items-start md:justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">Also built</p>
              <ul className="grid flex-1 gap-3 md:max-w-[780px]">
                {moreProjects.map((p) => (
                  <li key={p.name}>
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-6 rounded-xl border border-line p-5 transition-colors duration-300 hover:border-cyan/40"
                    >
                      <span>
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-violet">{p.category}</span>
                        <span className="mt-1.5 block font-display text-xl font-medium text-fg">{p.name}</span>
                        <span className="mt-1 block text-[15px] leading-relaxed text-muted">{p.description}</span>
                      </span>
                      <ArrowUpRight className="mt-1 size-5 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan" aria-hidden />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
                {site.github && (
                  <li>
                    <a
                      href={site.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2.5 py-2 text-[15px] text-muted transition-colors hover:text-fg"
                    >
                      <GithubIcon className="size-4" /> More experiments on GitHub
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
