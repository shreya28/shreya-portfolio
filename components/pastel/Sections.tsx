import {
  Brain,
  CircleCheck,
  CircleDashed,
  Compass,
  GraduationCap,
  Microscope,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { about, education, experience, leadership, projects, research, site } from "@/content/site";
import { pastelSkills, skillBlurbs } from "@/content/pastel";
import { Reveal } from "@/components/ui/Reveal";
import { Heading } from "./Heading";
import { Flower, HeartDoodle, Star } from "./Decor";
import { TechIcon } from "./TechIcon";

/* ------------------------------------------------------------------ About */

export function About() {
  const technical = ["Software engineering", "Machine learning", "Generative AI & LLMs", "Backend architecture", "Intelligent automation"];
  const researchInterests = ["Reinforcement learning", "Generative scenario modelling", "Autonomous navigation", "Traffic simulation (SUMO)"];

  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <Heading
          id="about"
          kicker="The human behind the code"
          title={
            <>
              Okay, but <span className="font-serif font-semibold italic text-hot">who&apos;s Shreya?</span>
            </>
          }
          starColor="#FFAED0"
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Profile card */}
          <Reveal className="relative lg:col-span-5">
            <div className="paper relative rounded-[30px] border-2 border-ink p-7 shadow-[6px_6px_0_var(--ink)] md:p-8">
              <span className="tape -top-3 left-10 -rotate-6" aria-hidden />
              <span className="tape -top-3 right-10 rotate-6" aria-hidden />
              <div className="flex items-center gap-4">
                <div className="relative grid size-20 shrink-0 place-items-center rounded-full border-2 border-ink bg-gradient-to-br from-pink via-lavender to-sky" aria-hidden>
                  <span className="font-display text-2xl font-bold">SS</span>
                  <Flower className="decor absolute -bottom-1 -right-2 size-7" />
                </div>
                <div>
                  <p className="font-display text-2xl font-bold">{site.name}</p>
                  <p className="text-sm text-ink-soft">B.Tech CSE · {education.institutionShort} · Class of {education.graduation}</p>
                </div>
              </div>

              {/* CGPA, front and centre */}
              <div className="mt-6 flex items-center justify-between gap-4 rounded-[22px] border-2 border-ink bg-lemon p-4">
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-wider text-ink-soft">Latest CGPA</p>
                  <p className="font-display text-[2.6rem] font-bold leading-none">
                    {education.cgpa}
                    <span className="text-lg text-ink-soft">/{education.cgpaScale}</span>
                  </p>
                </div>
                <GraduationCap className="size-12 -rotate-6" aria-hidden />
              </div>

              <div className="mt-6 space-y-3.5 text-[16px] leading-[1.75] text-ink-soft">
                {about.paragraphs.slice(0, 3).map((p, i) => (
                  <p key={i} className={i === 0 ? "text-ink" : undefined}>
                    {p}
                  </p>
                ))}
              </div>
              <HeartDoodle className="decor float-a absolute -bottom-5 right-8 size-10 rotate-12" />
              <Star className="decor twinkle absolute -right-3 top-24 size-7" color="#B79DFF" />
            </div>
          </Reveal>

          {/* Journal notes */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            <Note tint="bg-sky" rotate="-rotate-1" icon={GraduationCap} title="Academics" wide>
              <p className="font-semibold text-ink">{education.degree}</p>
              <p>{education.institution}</p>
              <p className="mt-2">
                {education.years} · Expected graduation <span className="font-semibold text-ink">{education.graduation}</span>
              </p>
              <ul className="mt-3 space-y-1 border-t border-ink/10 pt-3 text-[14px]">
                {education.schooling.map((s) => (
                  <li key={s.level}>
                    <span className="font-semibold text-ink">{s.score}</span> · {s.level}, {s.school}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[14px]">
                <span className="font-semibold text-ink">Speaks:</span> {education.spokenLanguages.join(", ")}
              </p>
            </Note>
            <Note tint="bg-mint" rotate="rotate-1" icon={Compass} title="Roles & internships" wide>
              <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                <RoleList heading="Internships & work" items={experience.map((e) => ({ role: e.role, org: e.organization, period: e.period }))} />
                <RoleList heading="Leadership & activities" items={leadership.map((l) => ({ role: l.role, org: l.organization, period: l.period }))} />
              </div>
            </Note>
            <Note tint="bg-pink" rotate="rotate-1" icon={Brain} title="Technical interests">
              <Chips items={technical} />
            </Note>
            <Note tint="bg-lavender" rotate="-rotate-1" icon={Microscope} title="Research interests">
              <Chips items={researchInterests} />
            </Note>
            <Note tint="bg-peach" rotate="rotate-0" icon={Rocket} title="Where she's headed" wide>
              <p>
                {site.availability} as a{" "}
                {site.identities.map((r, i) => (
                  <span key={r}>
                    <span className="font-semibold text-ink">{r}</span>
                    {i < site.identities.length - 2 ? ", " : i === site.identities.length - 2 ? " or " : "."}
                  </span>
                ))}
              </p>
              <p className="mt-3 font-serif text-xl italic leading-snug text-ink">&ldquo;{about.paragraphs[3]}&rdquo;</p>
              <ol className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {about.philosophy.map(([k, v], i) => (
                  <li key={k} className="rounded-2xl border-[1.5px] border-ink/20 bg-white/80 p-3">
                    <span className="text-xs font-bold text-ink-faint">0{i + 1}</span>
                    <p className="font-display text-lg font-semibold text-ink">{k}</p>
                    <p className="text-[13px] leading-snug">{v}</p>
                  </li>
                ))}
              </ol>
            </Note>
          </div>
        </div>
      </div>
    </section>
  );
}

function Note({
  tint,
  rotate,
  icon: Icon,
  title,
  wide,
  children,
}: {
  tint: string;
  rotate: string;
  icon: LucideIcon;
  title: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Reveal className={`${wide ? "sm:col-span-2" : ""}`}>
      <div
        className={`h-full rounded-[24px] border-2 border-ink p-6 text-[15px] leading-relaxed text-ink-soft shadow-[4px_4px_0_var(--ink)] transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 ${tint} ${rotate}`}
      >
        <p className="mb-3 flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] text-ink">
          <span className="grid size-8 place-items-center rounded-full border-[1.5px] border-ink bg-white">
            <Icon className="size-4" />
          </span>
          {title}
        </p>
        {children}
      </div>
    </Reveal>
  );
}

function RoleList({ heading, items }: { heading: string; items: { role: string; org: string; period?: string }[] }) {
  return (
    <div>
      <p className="text-[12px] font-bold uppercase tracking-wider text-ink-faint">{heading}</p>
      <ul className="mt-2 space-y-2.5">
        {items.map((r) => (
          <li key={r.role + r.org} className="leading-snug">
            <span className="font-semibold text-ink">{r.role}</span>
            {r.period?.includes("Present") && (
              <span className="ml-1.5 rounded-full bg-hot px-1.5 py-px align-middle text-[10px] font-bold uppercase text-white">Now</span>
            )}
            <span className="block text-[13.5px]">
              {r.org}
              {r.period && <span className="text-ink-faint"> · {r.period}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((i) => (
        <li key={i} className="rounded-full bg-white/80 px-3 py-1 text-[13px] font-medium text-ink">
          {i}
        </li>
      ))}
    </ul>
  );
}

/* ----------------------------------------------------------------- Skills */

/** Where each skill shows up in her own projects and roles (from site data, nothing invented). */
function usedIn(skill: string) {
  const k = skill.toLowerCase();
  const match = (list?: string[]) => list?.some((t) => t.toLowerCase() === k || (k === "llms" && t === "LLMs"));
  return [
    ...projects.filter((p) => match(p.stack)).map((p) => p.name),
    ...experience.filter((e) => match(e.technologies)).map((e) => e.organization),
  ].slice(0, 3);
}

export function Skills() {
  const layout = ["lg:col-span-5", "lg:col-span-7", "lg:col-span-6", "lg:col-span-6", "lg:col-span-5", "lg:col-span-7", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4"];
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative overflow-x-clip py-24 md:py-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <Heading
          id="skills"
          kicker="Engineering toolkit"
          title={
            <>
              Things I speak fluently <span className="font-serif text-[0.8em] font-semibold italic text-violet">(including error messages).</span>
            </>
          }
          intro="Hover or tap a badge for what it is and where she has used it. No made-up percentages."
          starColor="#B79DFF"
        />
        <div className="grid gap-5 lg:grid-cols-12">
          {pastelSkills.map((g, i) => (
            <Reveal key={g.category} delay={i * 0.05} className={layout[i]}>
              <div className="h-full rounded-[28px] border-2 border-ink p-6 shadow-[5px_5px_0_var(--ink)] md:p-7" style={{ background: g.tint }}>
                <h3 className="font-display text-2xl font-bold">{g.category}</h3>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {g.items.map((name) => {
                    const used = usedIn(name);
                    return (
                      <li key={name} className="group relative">
                        <span
                          tabIndex={0}
                          aria-describedby={`tip-${name.replace(/\W/g, "")}`}
                          className="flex cursor-default items-center gap-2.5 rounded-2xl border-2 border-ink bg-white py-2 pl-2 pr-4 transition-transform duration-300 [transition-timing-function:cubic-bezier(.3,1.8,.5,1)] group-hover:-translate-y-1.5 group-hover:-rotate-2 group-focus-within:-translate-y-1.5"
                        >
                          <span className="grid size-9 place-items-center rounded-xl bg-cream transition-transform duration-500 group-hover:rotate-[360deg]">
                            <TechIcon name={name} />
                          </span>
                          <span className="text-[14.5px] font-semibold">{name}</span>
                        </span>
                        <span
                          role="tooltip"
                          id={`tip-${name.replace(/\W/g, "")}`}
                          className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 w-48 -translate-x-1/2 sm:w-56 translate-y-1 rounded-2xl border-2 border-ink bg-ink px-3 py-2 text-[12.5px] leading-snug text-cream opacity-0 shadow-lg transition-all duration-200 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100"
                        >
                          {skillBlurbs[name]}
                          {used.length > 0 && <span className="mt-1 block text-lemon">Used in: {used.join(", ")}</span>}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Research */

export function Research() {
  const smart = experience.find((e) => e.organization.startsWith("SmartRoute"));
  const progress: { label: string; state: "done" | "ongoing" }[] = [
    { label: "Prototype on SUMO with OpenStreetMap road networks and a route dashboard", state: "done" },
    { label: "Training the MaskablePPO agent on GAN- and diffusion-generated traffic", state: "ongoing" },
    { label: "Evaluating routing under dynamic disruptions in simulation", state: "ongoing" },
    { label: "Paper in preparation for a Q1-indexed IEEE journal", state: "ongoing" },
  ];
  const nodeTints = ["bg-peach", "bg-lavender", "bg-sky", "bg-mint", "bg-lemon"];

  return (
    <section id="research" aria-labelledby="research-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <Heading
          id="research"
          kicker="Where curiosity gets serious"
          title={
            <>
              Not just building things. <span className="font-serif font-semibold italic text-violet">Trying to understand how things work.</span>
            </>
          }
          starColor="#8CC8FF"
        />

        <Reveal>
          <article className="grid-paper overflow-hidden rounded-[32px] border-2 border-ink shadow-[6px_6px_0_var(--ink)]">
            <header className="flex flex-col gap-5 border-b border-line p-7 md:flex-row md:items-start md:justify-between md:p-10">
              <div className="max-w-2xl">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border-[1.5px] border-ink bg-lemon px-3 py-1 text-xs font-semibold">{research.status}</span>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-soft">UROP · {education.institutionShort}</span>
                </div>
                <h3 className="mt-5 font-display text-[clamp(1.6rem,3vw,2.3rem)] font-bold leading-tight">{research.title}</h3>
                <p className="mt-2 text-pretty font-serif text-lg italic text-ink-soft">{research.subtitle}</p>
              </div>
              <p className="shrink-0 text-sm text-ink-soft md:text-right">
                Supervised by
                <br />
                <span className="font-semibold text-ink">{research.supervisor}</span>
              </p>
            </header>

            <div className="grid gap-8 p-7 md:grid-cols-3 md:p-10">
              <Block title="Overview">{research.overview}</Block>
              <Block title="The problem">{research.problem}</Block>
              <Block title="Why it matters">{research.motivation}</Block>
            </div>

            {/* Pipeline diagram */}
            <figure className="border-y border-line bg-white/50 p-7 md:p-10">
              <figcaption className="mb-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-soft">Research pipeline</figcaption>
              <ol className="flex flex-col items-stretch gap-0 lg:flex-row lg:items-center">
                {research.pipeline.map((step, i) => (
                  <li key={step} className="flex flex-col items-center lg:flex-1 lg:flex-row">
                    <div
                      className={`w-full rounded-2xl border-[1.5px] border-ink/80 px-4 py-4 text-center lg:min-h-[96px] lg:content-center ${nodeTints[i]} ${
                        step.includes("Reinforcement") ? "shadow-[0_0_0_6px_rgb(189_230_255/0.9)]" : ""
                      }`}
                    >
                      <span className="text-[11px] font-bold text-ink-faint">STEP 0{i + 1}</span>
                      <p className="mt-1 text-[14.5px] font-semibold leading-snug">{step}</p>
                    </div>
                    {i < research.pipeline.length - 1 && (
                      <svg aria-hidden className="my-1 h-8 w-6 shrink-0 lg:mx-1 lg:my-0 lg:h-6 lg:w-10" viewBox="0 0 40 24">
                        <path d="M2 12 H34" className="flow-dash hidden lg:block" stroke="#8A6FD6" strokeWidth="2" fill="none" strokeLinecap="round" />
                        <path d="M30 6 L37 12 L30 18" className="hidden lg:block" stroke="#8A6FD6" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M20 0 V20" className="flow-dash lg:hidden" stroke="#8A6FD6" strokeWidth="2" fill="none" strokeLinecap="round" />
                      </svg>
                    )}
                  </li>
                ))}
              </ol>
              <p className="mt-5 flex items-center gap-2 text-sm text-ink-soft">
                <span className="inline-block h-0 w-8 border-t-2 border-dashed border-violet" aria-hidden />
                Evaluation results feed back into training the agent.
              </p>
            </figure>

            <div className="grid gap-px bg-line md:grid-cols-2">
              {research.methodology.map((m, i) => (
                <div key={m.name} className="bg-[#fffdf9] p-7 md:p-8">
                  <p className="text-[12px] font-bold text-violet">METHOD 0{i + 1}</p>
                  <h4 className="mt-1 font-display text-xl font-semibold">{m.name}</h4>
                  <p className="mt-2 leading-relaxed text-ink-soft">{m.body}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-10 border-t border-line p-7 md:grid-cols-2 md:p-10">
              <div>
                <h4 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-soft">Current implementation</h4>
                <ul className="mt-4 space-y-3">
                  {progress.map((p) => (
                    <li key={p.label} className="flex gap-3">
                      {p.state === "done" ? (
                        <CircleCheck className="mt-0.5 size-5 shrink-0 text-[#4FB57E]" aria-label="Done" />
                      ) : (
                        <CircleDashed className="mt-0.5 size-5 shrink-0 text-violet" aria-label="In progress" />
                      )}
                      <span className="leading-relaxed">{p.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-soft">My contributions</h4>
                <ul className="mt-4 space-y-3">
                  {smart?.contributions?.slice(0, 2).map((c) => (
                    <li key={c} className="flex gap-3 leading-relaxed">
                      <Star className="mt-1 size-4 shrink-0" color="#FFAED0" /> {c}
                    </li>
                  ))}
                </ul>
                <h4 className="mt-8 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-soft">Technologies</h4>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {research.methods.map((m) => (
                    <li key={m} className="rounded-full border border-line bg-white px-3 py-1 text-[13px] font-medium">
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-soft">{title}</h4>
      <p className="mt-2 text-pretty leading-relaxed">{children}</p>
    </div>
  );
}

