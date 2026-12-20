import { Reveal } from "./ui/Reveal";
import { Serif } from "./ui/Serif";
import { SectionLabel } from "./ui/SectionHeader";
import { about, education, experience, projects } from "@/content/classic";

export function About() {
  const [a, b, c, d, rest] = about.statement;
  const stats = [
    { value: education.cgpa, unit: `/ ${education.cgpaScale}`, label: "Cumulative GPA" },
    { value: String(experience.length).padStart(2, "0"), label: "Engineering roles" },
    { value: String(projects.length).padStart(2, "0"), label: "Projects built" },
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <Reveal>
          <div className="mb-12 md:mb-16">
            <SectionLabel index="01" label="About" />
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <h2
            id="about-title"
            className="max-w-[1100px] text-balance text-[clamp(2rem,4.8vw,4.25rem)] font-medium leading-[1.04] tracking-[-0.035em] text-fg"
          >
            {a} <Serif className="text-accent-soft">{b}</Serif> {c} <Serif className="text-accent-soft">{d}</Serif>{" "}
            <span className="text-muted">{rest}</span>
          </h2>
        </Reveal>

        <div className="mt-20 grid gap-14 border-t border-line pt-12 md:mt-28 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <div className="space-y-5 text-pretty text-[17px] leading-relaxed text-muted">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="mt-10 flex flex-wrap gap-2" aria-label="Interests">
              {about.interests.map((i) => (
                <li key={i} className="rounded-full border border-line px-3.5 py-1.5 text-[13px] text-fg/80">
                  {i}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <dl className="divide-y divide-line border-y border-line">
              {about.facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[110px_1fr] gap-4 py-4 md:grid-cols-[160px_1fr]">
                  <dt className="pt-0.5 font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">{k}</dt>
                  <dd className="text-[15px] text-fg/90">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 grid grid-cols-3 gap-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[clamp(2.2rem,5vw,3.6rem)] font-medium leading-none tracking-[-0.04em] text-fg tabular-nums">
                      {s.value}
                    </span>
                    {s.unit && <span className="font-mono text-xs text-subtle">{s.unit}</span>}
                  </div>
                  <div className="mt-3 text-[13px] leading-snug text-muted">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
