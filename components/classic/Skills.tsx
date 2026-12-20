"use client";

import { BrainCircuit, CodeXml, Database, Map as MapIcon, PanelsTopLeft, Server, Wrench, type LucideIcon } from "lucide-react";
import { SectionHeader } from "./ui/SectionHeader";
import { Reveal } from "./ui/Reveal";
import { Serif } from "./ui/Serif";
import { useSpotlight } from "./ui/useSpotlight";
import { skills } from "@/content/classic";

const icons: Record<string, LucideIcon> = {
  Languages: CodeXml,
  "AI / ML": BrainCircuit,
  Frontend: PanelsTopLeft,
  Backend: Server,
  Databases: Database,
  "Geospatial & Simulation": MapIcon,
  "Tools & Cloud": Wrench,
};

// Bento placement: AI/ML leads wide; tools closes wide beside geospatial.
const order = ["AI / ML", "Languages", "Frontend", "Backend", "Databases", "Geospatial & Simulation", "Tools & Cloud"];
const span: Record<string, string> = {
  "AI / ML": "md:col-span-2",
  "Tools & Cloud": "lg:col-span-2",
};

export function Skills() {
  const onMove = useSpotlight();
  const groups = order.map((c) => skills.find((s) => s.category === c)).filter(Boolean) as typeof skills;

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          id="skills-title"
          index="04"
          label="Toolkit"
          title={
            <>
              The <Serif className="text-accent-soft">stack</Serif> I reach for.
            </>
          }
          lede="From model to interface to infrastructure — the languages, frameworks and tools I work with."
        />
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, i) => {
            const Icon = icons[g.category] ?? CodeXml;
            const featured = g.category === "AI / ML";
            return (
              <Reveal key={g.category} delay={i * 0.05} className={span[g.category] ?? ""}>
                <div
                  onPointerMove={onMove}
                  className="spotlight group h-full rounded-[22px] border border-line bg-ink-900/60 p-6 transition-colors duration-500 hover:border-line-strong md:p-8"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex size-9 items-center justify-center rounded-xl border border-line bg-white/[0.03] text-accent-soft">
                        <Icon className="size-4" aria-hidden />
                      </span>
                      <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg/80">{g.category}</h3>
                    </div>
                    <span className="font-mono text-[11px] text-subtle tabular-nums">{String(g.items.length).padStart(2, "0")}</span>
                  </div>
                  <ul
                    className={`mt-8 flex flex-wrap items-baseline gap-x-1 gap-y-2 font-medium tracking-[-0.025em] ${
                      featured ? "text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.15]" : "text-[clamp(1.3rem,2.2vw,1.65rem)] leading-[1.2]"
                    }`}
                  >
                    {g.items.map((item, k) => (
                      <li key={item} className="text-fg/55 transition-colors duration-300 hover:text-fg">
                        {item}
                        {k < g.items.length - 1 && (
                          <span aria-hidden className="ml-1 text-subtle/60">
                            /
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
