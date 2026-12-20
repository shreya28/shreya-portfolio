import { Trophy, Flag, BookOpen } from "lucide-react";
import { RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { achievements } from "@/content/site";

const kinds = {
  competition: { Icon: Trophy, color: "text-cyan", border: "hover:border-cyan/40", line: "from-cyan" },
  participation: { Icon: Flag, color: "text-violet", border: "hover:border-violet/40", line: "from-violet" },
  learning: { Icon: BookOpen, color: "text-acid", border: "hover:border-acid/40", line: "from-acid" },
} as const;

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="06"
          label="Achievements"
          id="achievements-title"
          title={
            <>
              Signals of <span className="text-gradient">momentum</span>.
            </>
          }
          subtitle="National competitions, hackathons and learning outside the curriculum."
        />

        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((a, i) => {
            const k = kinds[a.kind];
            const lead = a.kind === "competition";
            return (
              <RevealItem
                key={a.event}
                delay={(i % 4) * 0.05}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-ink-850/50 p-5 transition-colors duration-500 ${k.border} ${
                  lead && i === 0 ? "lg:col-span-2" : ""
                } ${lead ? "min-h-[190px]" : "min-h-[160px]"}`}
              >
                <span
                  aria-hidden
                  className={`absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r ${k.line} to-transparent transition-transform duration-700 group-hover:scale-x-100`}
                />
                <div className="flex items-start justify-between gap-3">
                  <k.Icon className={`size-5 ${k.color}`} aria-hidden />
                  <span className={`font-mono text-[10.5px] uppercase tracking-[0.16em] ${k.color}`}>{a.result}</span>
                </div>
                <div className="mt-8">
                  <h3 className={`font-medium leading-snug tracking-[-0.015em] text-fg ${lead ? "text-[21px]" : "text-[17px]"}`}>{a.event}</h3>
                  {(a.organizer || a.note) && (
                    <p className="mt-1.5 text-[13.5px] text-muted">
                      {a.organizer}
                      {a.organizer && a.note ? " · " : ""}
                      {a.note}
                    </p>
                  )}
                </div>
              </RevealItem>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
