import { Database, Sparkles, Bot, Route, LineChart } from "lucide-react";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechBadge } from "@/components/ui/TechBadge";
import { research } from "@/content/site";

const stepIcons = [Database, Sparkles, Bot, Route, LineChart];
const stepTags = ["input", "generate", "learn", "act", "measure"];

function Pipeline() {
  return (
    <figure className="relative">
      <figcaption className="mb-6 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
        <span>fig.02 · research pipeline</span>
        <span className="text-cyan/80">5 stages</span>
      </figcaption>
      <ol className="relative">
        {research.pipeline.map((step, i) => {
          const Icon = stepIcons[i % stepIcons.length];
          const last = i === research.pipeline.length - 1;
          const agent = i === 2;
          return (
            <li key={step} className="relative">
              <div
                className={`relative flex items-center gap-4 rounded-xl border p-4 pr-5 ${
                  agent ? "border-cyan/45 bg-cyan/[0.05] shadow-[0_0_40px_-12px_rgba(0,245,255,0.45)]" : "border-line bg-ink-900/80"
                }`}
              >
                <span
                  className={`inline-flex size-10 shrink-0 items-center justify-center rounded-lg border ${
                    agent ? "border-cyan/50 text-cyan" : "border-line-strong text-fg/80"
                  }`}
                >
                  <Icon className="size-[18px]" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                    {String(i + 1).padStart(2, "0")} · {stepTags[i]}
                  </span>
                  <span className="mt-0.5 block font-display text-[17px] font-medium text-fg">{step}</span>
                </span>
              </div>
              {!last && (
                <div aria-hidden className="relative ml-9 h-8 w-px overflow-hidden bg-line-strong">
                  <span className="anim-sweep-y absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-cyan to-transparent [--sweep:32px]" />
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {/* Feedback loop: evaluation → agent */}
      <div aria-hidden className="pointer-events-none absolute -right-1 top-[calc(50%-12px)] bottom-[38px] hidden w-6 rounded-r-xl border border-l-0 border-dashed border-violet/60 sm:block" />
      <p className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-violet">↺ Evaluation feeds back into training</p>
    </figure>
  );
}

export function Research() {
  return (
    <section id="research" aria-labelledby="research-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeading
          index="04"
          label="Research"
          id="research-title"
          title={
            <>
              Engineering beyond the <span className="text-gradient">conventional</span>.
            </>
          }
        />

        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-line bg-ink-850/50">
            {/* Paper header */}
            <div className="relative border-b border-line p-6 md:p-10">
              <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-cyan via-violet to-transparent" />
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-acid/30 bg-acid/[0.06] px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-acid">
                  {research.status}
                </span>
                <span className="rounded-md border border-line px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
                  {research.program}
                </span>
              </div>
              <h3 className="mt-6 max-w-[980px] text-balance text-[clamp(1.7rem,3.4vw,2.8rem)] font-medium leading-[1.08] tracking-[-0.03em] text-fg">
                <span className="text-gradient">{research.title}:</span> {research.subtitle}
              </h3>
              <p className="mt-4 font-mono text-[11.5px] uppercase tracking-[0.14em] text-subtle">
                Supervisor · <span className="text-fg/80">{research.supervisor}</span>
              </p>
            </div>

            <div className="grid lg:grid-cols-12">
              {/* Narrative */}
              <div className="space-y-10 p-6 md:p-10 lg:col-span-7 lg:border-r lg:border-line">
                <div>
                  <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-cyan">Overview</p>
                  <p className="text-pretty text-xl leading-relaxed text-fg md:text-[22px]">{research.overview}</p>
                </div>
                <div className="grid gap-8 sm:grid-cols-2">
                  <div>
                    <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">Research problem</p>
                    <p className="text-pretty text-[15.5px] leading-relaxed text-muted">{research.problem}</p>
                  </div>
                  <div>
                    <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">Motivation</p>
                    <p className="text-pretty text-[15.5px] leading-relaxed text-muted">{research.motivation}</p>
                  </div>
                </div>
                <div>
                  <p className="mb-4 font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">Methodology</p>
                  <ol className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
                    {research.methodology.map((m, i) => (
                      <RevealItem key={m.name} delay={i * 0.05} className="bg-ink-900 p-5">
                        <span className="font-mono text-[11px] text-cyan">{String(i + 1).padStart(2, "0")}</span>
                        <h4 className="mt-2 font-display text-[17px] font-medium text-fg">{m.name}</h4>
                        <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{m.body}</p>
                      </RevealItem>
                    ))}
                  </ol>
                </div>
                <div className="flex flex-wrap gap-1.5" aria-label="Methods and tools">
                  {research.methods.map((m) => (
                    <TechBadge key={m} tone="violet">
                      {m}
                    </TechBadge>
                  ))}
                </div>
              </div>

              {/* Visualization */}
              <div className="relative border-t border-line bg-[radial-gradient(70%_50%_at_50%_40%,rgba(0,245,255,0.06),transparent)] p-6 md:p-10 lg:col-span-5 lg:border-t-0">
                <Pipeline />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
