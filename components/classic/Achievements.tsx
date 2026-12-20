import { SectionHeader } from "./ui/SectionHeader";
import { Reveal, RevealItem } from "./ui/Reveal";
import { Serif } from "./ui/Serif";
import { achievements, certifications, otherAchievements } from "@/content/classic";

function roundNumber(stage: string) {
  const m = stage.match(/(\d+)/);
  return m ? m[1].padStart(2, "0") : null;
}

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          id="achievements-title"
          index="06"
          label="Achievements"
          title={
            <>
              Built under <Serif className="text-accent-soft">pressure</Serif>.
            </>
          }
          lede="National-level competitions where I advanced beyond the opening round — plus the hackathons and programmes along the way."
        />

        <ol className="grid gap-3 md:grid-cols-3">
          {achievements.map((a, i) => {
            const n = roundNumber(a.stage);
            return (
              <RevealItem key={a.event} delay={i * 0.08} className="h-full">
                <div className="group relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-[22px] border border-line bg-ink-900/60 p-7 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-line-strong md:min-h-[400px] md:p-8">
                  <div
                    aria-hidden
                    className="absolute -right-16 -top-16 size-56 rounded-full bg-[radial-gradient(closest-side,rgba(91,140,255,0.18),transparent)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  />
                  <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {a.organizer && <span className="text-right">{a.organizer}</span>}
                  </div>
                  {n && (
                    <div aria-hidden className="relative my-8 flex items-baseline gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Round</span>
                      <span className="font-serif text-[clamp(6rem,11vw,9rem)] italic leading-[0.8] text-transparent transition-colors duration-700 [-webkit-text-stroke:1px_rgba(236,238,242,0.35)] group-hover:text-accent-soft group-hover:[-webkit-text-stroke:1px_transparent]">
                        {n}
                      </span>
                    </div>
                  )}
                  <div>
                    <h3 className="text-balance text-[clamp(1.4rem,2.2vw,1.75rem)] font-medium leading-[1.1] tracking-[-0.025em] text-fg">
                      {a.event}
                    </h3>
                    <p className="mt-3 text-pretty text-[14px] leading-relaxed text-muted">{a.note ?? `Advanced to ${a.stage}.`}</p>
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </ol>

        <div className="mt-20 grid gap-14 lg:grid-cols-12 lg:gap-10">
          {otherAchievements.length > 0 && (
            <Reveal className="lg:col-span-5">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Hackathons & competitions</h3>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {otherAchievements.map((o) => (
                  <li key={o.name} className="py-4">
                    <span className="block text-[16px] text-fg">{o.name}</span>
                    <span className="mt-1 block text-[13px] text-muted">{o.detail}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
          {certifications.length > 0 && (
            <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Certifications & programmes</h3>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {certifications.map((c) => (
                  <li key={c.name} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <span className="text-[16px] text-fg">
                      {c.name}
                      {c.issuer && <span className="mt-1 block text-[13px] text-muted">{c.issuer}</span>}
                    </span>
                    {c.year && (
                      <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">{c.year}</span>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
