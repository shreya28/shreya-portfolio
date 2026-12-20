import { GraduationCap, Building2, Gauge, CalendarCheck } from "lucide-react";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about } from "@/content/site";

const icons = [GraduationCap, Building2, Gauge, CalendarCheck];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeading
          index="01"
          label="About"
          id="about-title"
          title={
            <>
              Beyond <span className="text-gradient">writing code</span>.
            </>
          }
        />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-5 lg:col-span-6">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className={i === 0 ? "text-pretty text-xl leading-relaxed text-fg md:text-[22px]" : "text-pretty text-[17px] leading-relaxed text-muted"}>
                  {p}
                </p>
              </Reveal>
            ))}
          </div>

          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
            {about.highlights.map(([label, value], i) => {
              const Icon = icons[i % icons.length];
              return (
                <RevealItem
                  key={label}
                  delay={i * 0.06}
                  className="group relative overflow-hidden rounded-xl border border-line bg-ink-850/60 p-5 transition-colors duration-500 hover:border-cyan/30"
                >
                  <div
                    aria-hidden
                    className="absolute -right-10 -top-10 size-32 rounded-full bg-[radial-gradient(closest-side,rgba(0,245,255,0.14),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <Icon className="size-5 text-cyan" aria-hidden />
                  <p className="mt-6 font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">{label}</p>
                  <p className="mt-1.5 font-display text-[19px] font-medium leading-snug tracking-[-0.01em] text-fg">{value}</p>
                </RevealItem>
              );
            })}
          </ul>
        </div>

        {/* Philosophy panel */}
        <Reveal className="mt-20 md:mt-28">
          <div className="overflow-hidden rounded-2xl border border-line">
            <div className="flex items-center justify-between border-b border-line bg-ink-850/60 px-5 py-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-subtle">
              <span>engineering.philosophy</span>
              <span className="text-cyan/80">4 principles</span>
            </div>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4">
              {about.philosophy.map(([name, line], i) => (
                <li
                  key={name}
                  className="group relative border-line p-6 transition-colors duration-500 hover:bg-ink-850/50 max-lg:border-b sm:max-lg:odd:border-r lg:border-r lg:last:border-r-0 md:p-8"
                >
                  <span className="font-mono text-[12px] text-cyan">{String(i + 1).padStart(2, "0")} —</span>
                  <h3 className="mt-4 text-[26px] font-medium uppercase tracking-[-0.01em] text-fg transition-colors duration-500 group-hover:text-gradient">
                    {name}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{line}</p>
                  <span
                    aria-hidden
                    className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-cyan to-violet transition-transform duration-700 group-hover:scale-x-100 md:inset-x-8"
                  />
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
