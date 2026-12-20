import { ArrowDown, ArrowUpRight, BookOpen, Briefcase, ChevronDown, Download, FlaskConical, GraduationCap } from "lucide-react";
import { about, achievements, education, experience, projects, moreProjects, research, site, skills } from "@/content/site";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { ShortcutKey } from "./Controls";
import { ProjectGrid } from "./ProjectGrid";
import { ContactForm } from "./ContactForm";
import { CopyEmail } from "./Controls";
import { Chip, RouteGlyph, Section } from "./Primitives";

const headline = site.headline.join(" ").replace(/\[|\]/g, "");

/* ------------------------------------------------------------------ Intro */

export function Intro({ resume }: { resume: string | null }) {
  const current = experience.find((e) => e.period?.includes("Present"));
  const percentile = achievements.find((a) => a.note?.includes("percentile"));
  const round2 = achievements.filter((a) => a.result.includes("Round 2")).length;

  const now = [
    current && { icon: Briefcase, label: "Working", value: `${current.role}, ${current.organization}`, meta: current.period },
    { icon: FlaskConical, label: "Researching", value: research.title, meta: `UROP · ${education.institutionShort}` },
    { icon: GraduationCap, label: "Studying", value: "B.Tech CSE", meta: `${education.institutionShort} · ${education.years}` },
  ].filter(Boolean) as { icon: typeof Briefcase; label: string; value: string; meta?: string }[];

  const stats = [
    [`${education.cgpa}`, `CGPA out of ${education.cgpaScale}`],
    ...(percentile?.note ? [[percentile.note.match(/[\d.]+/)?.[0] ?? "", `percentile, ${percentile.organizer} Round 1`]] : []),
    [`${round2}`, "contests cleared to Round 2"],
    [`${experience.length}`, "industry & research roles"],
  ];

  return (
    <section id="home" aria-labelledby="home-title" className="pb-16 pt-10 md:pb-24 lg:pt-24">
      <p className="fade-in font-mono text-xs uppercase tracking-[0.18em] text-subtle">{site.eyebrow}</p>
      <h1
        id="home-title"
        className="fade-in mt-5 max-w-[16ch] text-balance text-[clamp(2.5rem,6vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.035em] [animation-delay:60ms]"
      >
        {headline}
      </h1>
      <p className="fade-in mt-6 max-w-[58ch] text-pretty text-lg leading-relaxed text-muted [animation-delay:120ms]">
        {site.intro}
      </p>

      <div className="fade-in mt-8 flex flex-wrap items-center gap-3 [animation-delay:180ms]">
        <a
          href="#projects"
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-fg px-5 text-sm font-medium text-bg transition-transform hover:-translate-y-px active:translate-y-0"
        >
          See my work <ArrowDown className="size-4" />
        </a>
        {resume && (
          <a
            href={resume}
            download=""
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-line-strong px-5 text-sm font-medium transition-colors hover:bg-surface"
          >
            Resume <Download className="size-4" />
          </a>
        )}
        <a
          href="#contact"
          className="inline-flex h-11 items-center gap-2 rounded-xl px-3 text-sm font-medium text-muted transition-colors hover:text-fg"
        >
          Get in touch <ArrowUpRight className="size-4" />
        </a>
      </div>
      <p className="fade-in mt-5 hidden items-center gap-2 text-xs text-subtle [animation-delay:240ms] md:flex">
        Tip: press <ShortcutKey /> to jump anywhere on this page.
      </p>

      {/* Right now */}
      <div className="fade-in mt-14 overflow-hidden rounded-2xl border border-line bg-surface [animation-delay:260ms]">
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <p className="flex items-center gap-2 font-mono text-xs text-muted">
            <span className="live-dot" aria-hidden /> Right now
          </p>
          <p className="font-mono text-xs text-subtle">{education.institution}</p>
        </div>
        <div className="grid md:grid-cols-[1fr_260px]">
          <ul className="divide-y divide-line">
            {now.map(({ icon: Icon, label, value, meta }) => (
              <li key={label} className="flex items-start gap-4 px-5 py-4">
                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-surface-2 text-muted">
                  <Icon className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-subtle">{label}</p>
                  <p className="mt-0.5 font-medium">{value}</p>
                  {meta && <p className="text-sm text-muted">{meta}</p>}
                </div>
              </li>
            ))}
          </ul>
          <div className="hidden flex-col justify-center border-l border-line bg-bg/40 p-5 md:flex">
            <RouteGlyph className="w-full" />
            <p className="mt-3 font-mono text-[11px] text-subtle">smartroute · route found around blocked cells</p>
          </div>
        </div>
      </div>

      <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
        {stats.map(([n, l]) => (
          <div key={l} className="reveal">
            <dt className="sr-only">{l}</dt>
            <dd>
              <span className="block text-3xl font-semibold tabular-nums tracking-tight">{n}</span>
              <span className="mt-1 block text-sm leading-snug text-muted">{l}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ------------------------------------------------------------------ About */

export function About() {
  return (
    <Section id="about" index="02" label="About" title={about.heading}>
      <div className="grid gap-12 md:grid-cols-[1fr_240px]">
        <div className="reveal space-y-5 text-pretty text-[17px] leading-[1.75] text-muted">
          {about.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "text-fg" : undefined}>
              {p}
            </p>
          ))}
        </div>
        <dl className="reveal space-y-5 text-sm">
          {about.highlights.map(([k, v]) => (
            <div key={k} className="border-l-2 border-line pl-4">
              <dt className="text-xs text-subtle">{k}</dt>
              <dd className="mt-1 font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {about.philosophy.map(([k, v], i) => (
          <li key={k} className="reveal bg-bg p-5">
            <span className="font-mono text-xs text-accent">0{i + 1}</span>
            <p className="mt-3 font-semibold">{k}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{v}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ------------------------------------------------------------- Experience */

export function Experience() {
  return (
    <Section
      id="experience"
      index="03"
      label="Experience"
      title="Where I've been building."
      intro="Internships, a founding-team role and supervised research. Open any role for what I worked on."
    >
      <div className="space-y-3">
        {experience.map((e, i) => {
          const current = e.period?.includes("Present");
          return (
            <details
              key={e.organization}
              open={i === 0}
              className="reveal group rounded-2xl border border-line bg-surface transition-colors open:border-line-strong hover:border-line-strong"
            >
              <summary className="flex items-center gap-4 rounded-2xl px-5 py-4 md:px-6">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-semibold tracking-tight">{e.role}</h3>
                    {current && <Chip tone="accent">Current</Chip>}
                  </div>
                  <p className="mt-0.5 text-sm text-muted">
                    {e.organization}
                    {e.type && <span className="text-subtle"> · {e.type}</span>}
                  </p>
                </div>
                {e.period && <p className="hidden shrink-0 font-mono text-xs text-subtle sm:block">{e.period}</p>}
                <ChevronDown className="chev size-4 shrink-0 text-subtle transition-transform duration-300" aria-hidden />
              </summary>
              <div className="px-5 pb-5 md:px-6">
                {e.period && <p className="mb-3 font-mono text-xs text-subtle sm:hidden">{e.period}</p>}
                {e.contributions && (
                  <ul className="space-y-2 border-t border-line pt-4 text-[15px] leading-relaxed text-muted">
                    {e.contributions.map((c) => (
                      <li key={c} className="flex gap-3">
                        <span aria-hidden className="mt-[0.6em] size-1 shrink-0 rounded-full bg-accent" />
                        {c}
                      </li>
                    ))}
                  </ul>
                )}
                {e.technologies && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {e.technologies.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </div>
                )}
              </div>
            </details>
          );
        })}
      </div>
    </Section>
  );
}

/* --------------------------------------------------------------- Projects */

export function Projects() {
  return (
    <Section
      id="projects"
      index="04"
      label="Projects"
      title="Selected engineering work."
      intro="From intelligent systems to production-oriented applications. Filter by area."
    >
      <ProjectGrid projects={projects} more={moreProjects} github={site.github} />
    </Section>
  );
}

/* --------------------------------------------------------------- Research */

export function Research() {
  return (
    <Section id="research" index="05" label="Research" title="Engineering beyond the conventional.">
      <article className="reveal overflow-hidden rounded-2xl border border-line bg-surface">
        <header className="border-b border-line p-5 md:p-7">
          <div className="flex flex-wrap gap-2">
            <Chip tone="accent">{research.status}</Chip>
            <Chip>UROP · {education.institutionShort}</Chip>
          </div>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight">{research.title}</h3>
          <p className="mt-1 text-pretty text-muted">{research.subtitle}</p>
          <p className="mt-4 text-sm text-subtle">Supervisor · {research.supervisor}</p>
        </header>

        <div className="grid gap-8 p-5 md:grid-cols-2 md:p-7">
          <p className="text-pretty text-lg leading-relaxed md:col-span-2">{research.overview}</p>
          <div>
            <h4 className="text-xs font-medium text-subtle">The problem</h4>
            <p className="mt-2 text-pretty leading-relaxed text-muted">{research.problem}</p>
          </div>
          <div>
            <h4 className="text-xs font-medium text-subtle">Why it matters</h4>
            <p className="mt-2 text-pretty leading-relaxed text-muted">{research.motivation}</p>
          </div>
        </div>

        <div className="border-t border-line p-5 md:p-7">
          <h4 className="text-xs font-medium text-subtle">Pipeline</h4>
          <ol className="mt-4 grid gap-2 md:grid-cols-5">
            {research.pipeline.map((step, i) => {
              const core = step.includes("Reinforcement");
              return (
                <li
                  key={step}
                  className={`relative rounded-xl border p-3.5 text-sm ${
                    core ? "border-accent/50 bg-accent-soft" : "border-line bg-bg/50"
                  }`}
                >
                  <span className={`font-mono text-[11px] ${core ? "text-accent" : "text-subtle"}`}>0{i + 1}</span>
                  <p className="mt-1.5 font-medium leading-snug">{step}</p>
                </li>
              );
            })}
          </ol>
          <p className="mt-3 font-mono text-[11px] text-subtle">Evaluation feeds back into training.</p>
        </div>

        <div className="grid gap-px border-t border-line bg-line sm:grid-cols-2">
          {research.methodology.map((m) => (
            <div key={m.name} className="bg-surface p-5 md:p-6">
              <h4 className="font-semibold">{m.name}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{m.body}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5 border-t border-line p-5 md:px-7">
          {research.methods.map((m) => (
            <Chip key={m}>{m}</Chip>
          ))}
        </div>
      </article>
    </Section>
  );
}

/* ----------------------------------------------------------------- Skills */

export function Skills() {
  return (
    <Section id="skills" index="06" label="Skills" title="My engineering toolkit.">
      <dl className="divide-y divide-line border-y border-line">
        {skills.map((g) => (
          <div key={g.category} className="reveal grid gap-3 py-5 md:grid-cols-[200px_1fr] md:gap-8">
            <dt className="text-sm font-medium">{g.category}</dt>
            <dd className="flex flex-wrap gap-1.5">
              {g.items.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

/* ----------------------------------------------------------- Achievements */

export function Achievements() {
  const label = { competition: "Competition", participation: "Participation", learning: "Learning" } as const;
  return (
    <Section id="achievements" index="07" label="Achievements" title="Signals of momentum.">
      <ul className="divide-y divide-line border-y border-line">
        {achievements.map((a) => (
          <li key={a.event} className="reveal flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:gap-6">
            <span className="w-28 shrink-0 font-mono text-[11px] uppercase tracking-wider text-subtle">{label[a.kind]}</span>
            <div className="min-w-0 flex-1">
              <p className="font-medium">{a.event}</p>
              {(a.organizer || a.note) && (
                <p className="text-sm text-muted">{[a.organizer, a.note].filter(Boolean).join(" · ")}</p>
              )}
            </div>
            <Chip tone={a.kind === "competition" ? "accent" : "plain"}>{a.result}</Chip>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------------------------------------------------------------- Contact */

export function Contact({ resume }: { resume: string | null }) {
  const links = [
    { label: "LinkedIn", href: site.linkedin, icon: LinkedinIcon, external: true },
    { label: "GitHub", href: site.github, icon: GithubIcon, external: true },
    ...(resume ? [{ label: "Resume (PDF)", href: resume, icon: BookOpen, external: false }] : []),
  ];
  return (
    <Section id="contact" index="08" label="Contact" title={site.contactHeadline} intro={site.contactIntro}>
      <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <div className="space-y-6">
          <CopyEmail email={site.email} variant="row" />
          <ul className="divide-y divide-line border-y border-line">
            {links.map(({ label, href, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : { download: "" })}
                  className="group flex items-center gap-3 py-3.5 text-sm"
                >
                  <Icon className="size-4 text-muted" />
                  <span className="flex-1">{label}</span>
                  <ArrowUpRight className="size-4 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm email={site.email} />
      </div>
    </Section>
  );
}
