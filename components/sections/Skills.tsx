import { Braces, Layout, Server, Database, BrainCircuit, Wrench } from "lucide-react";
import { RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skills } from "@/content/site";

const meta: Record<string, { Icon: typeof Braces; tone: string; glow: string }> = {
  Programming: { Icon: Braces, tone: "text-cyan", glow: "rgba(0,245,255,0.14)" },
  Frontend: { Icon: Layout, tone: "text-cyan", glow: "rgba(0,245,255,0.14)" },
  Backend: { Icon: Server, tone: "text-violet", glow: "rgba(168,85,247,0.16)" },
  Databases: { Icon: Database, tone: "text-violet", glow: "rgba(168,85,247,0.16)" },
  "AI / Machine Learning": { Icon: BrainCircuit, tone: "text-acid", glow: "rgba(182,255,92,0.12)" },
  Tools: { Icon: Wrench, tone: "text-cyan", glow: "rgba(0,245,255,0.14)" },
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeading
          index="05"
          label="Skills"
          id="skills-title"
          title={
            <>
              My engineering <span className="text-gradient">toolkit</span>.
            </>
          }
          subtitle="The languages, frameworks and tools I build with — grouped by where they sit in a system."
        />

        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => {
            const m = meta[group.category] ?? meta.Tools;
            return (
              <RevealItem
                key={group.category}
                delay={(i % 3) * 0.06}
                className={`group relative overflow-hidden rounded-2xl border border-line bg-ink-850/50 p-6 transition-colors duration-500 hover:border-line-strong md:p-7`}
              >
                <div
                  aria-hidden
                  className="absolute -right-16 -top-16 size-52 rounded-full opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  style={{ background: `radial-gradient(closest-side, ${m.glow}, transparent)` }}
                />
                <div className="relative flex items-center justify-between">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl border border-line-strong bg-ink-900">
                    <m.Icon className={`size-5 ${m.tone}`} aria-hidden />
                  </span>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
                    {String(i + 1).padStart(2, "0")} · {group.items.length} items
                  </span>
                </div>
                <h3 className="relative mt-6 text-[22px] font-medium tracking-[-0.02em] text-fg">{group.category}</h3>
                <ul className="relative mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((s) => (
                    <li
                      key={s}
                      className="rounded-md border border-line bg-ink-900/70 px-2.5 py-1.5 font-mono text-[12px] text-fg/80 transition-[border-color,color,transform] duration-300 hover:-translate-y-0.5 hover:border-cyan/50 hover:text-fg"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </RevealItem>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
