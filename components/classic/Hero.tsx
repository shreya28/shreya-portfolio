"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowDownToLine } from "lucide-react";
import { NeuralField } from "./NeuralField";
import { LinkButton } from "./ui/Button";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";
import { education, site } from "@/content/classic";

const ease = [0.16, 1, 0.3, 1] as const;

/** Headline lines; `serif` lines render in the italic editorial face. */
const lines: { text: string; serif?: boolean }[] = [
  { text: "Engineering" },
  { text: "Intelligent Systems." },
  { text: "Building What Matters.", serif: true },
];

const roles = ["AI/ML Engineer", "Full-Stack Developer", "Researcher", "Builder"];

/** Live-typed role line. Screen readers get the full role; reduced motion shows it statically. */
function RotatingRole() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [text, setText] = useState(roles[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const word = roles[i];
    let t: ReturnType<typeof setTimeout> | undefined;
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), 1800);
    else if (deleting && text === "") {
      setDeleting(false);
      setI((n) => (n + 1) % roles.length);
    } else {
      t = setTimeout(() => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)), deleting ? 35 : 70);
    }
    return () => clearTimeout(t);
  }, [text, deleting, i, reduce]);

  return (
    <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-muted">
      <span className="sr-only">{site.role}</span>
      <span aria-hidden className="inline-flex items-center gap-3">
        <span className="text-subtle">{"//"}</span>
        <span className="text-accent-soft">{reduce ? site.role : text}</span>
        {!reduce && <span className="anim-caret -ml-2 inline-block h-[1.1em] w-[2px] bg-cyan" />}
      </span>
    </p>
  );
}

export function Hero({ resume }: { resume: string | null }) {
  const socials = [
    site.linkedin && { href: site.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    site.github && { href: site.github, label: "GitHub", Icon: GithubIcon },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof GithubIcon }[];

  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* Backdrop: hairline grid fading out radially + a single soft light source. */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="hairline-grid absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_70%_40%,black,transparent_75%)]" />
        <div className="absolute right-[-10%] top-[-20%] h-[70vh] w-[70vw] rounded-full bg-[radial-gradient(closest-side,rgba(91,140,255,0.16),transparent)] blur-2xl" />
        <div className="absolute bottom-[-30%] left-[-10%] h-[60vh] w-[50vw] rounded-full bg-[radial-gradient(closest-side,rgba(156,140,255,0.08),transparent)] blur-2xl" />
      </div>
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(to_left,black_15%,transparent_80%)] lg:opacity-100 lg:[mask-image:none]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 0.3 }}
      >
        <NeuralField />
      </motion.div>

      <div className="container-x flex flex-1 flex-col justify-center pb-16 pt-32 md:pt-36">
        <div className="max-w-[840px]">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="mb-10 flex flex-wrap items-center gap-x-5 gap-y-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] py-1 pl-2.5 pr-3 text-[12px] text-fg/90">
              <span className="relative flex size-1.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-live opacity-70 motion-reduce:hidden" />
                <span className="relative size-1.5 rounded-full bg-live" />
              </span>
              {site.availability}
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.24em] text-muted sm:inline">{site.name}</span>
          </motion.div>

          <h1
            id="hero-title"
            className="text-[clamp(2.6rem,5.4vw,5.1rem)] font-medium leading-[0.98] tracking-[-0.045em] text-fg"
          >
            <span className="sr-only">{site.name} — </span>
            {lines.map((line, i) => (
              <span key={line.text} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className={`block ${
                    line.serif
                      ? "bg-gradient-to-r from-[#cfdcff] via-accent-soft to-violet bg-clip-text pr-2 font-serif text-[1.06em] font-normal italic tracking-[-0.02em] text-transparent"
                      : ""
                  }`}
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, ease, delay: 0.15 + i * 0.1 }}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.55 }}
            className="mt-8"
          >
            <RotatingRole />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.65 }}
            className="mt-5 max-w-[560px] text-pretty text-[17px] leading-relaxed text-muted md:text-lg"
          >
            {site.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.75 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <LinkButton href="#projects" icon={<ArrowDown className="size-4" aria-hidden />}>
              Explore My Work
            </LinkButton>
            {resume && (
              <LinkButton href={resume} download variant="ghost" icon={<ArrowDownToLine className="size-4" aria-hidden />}>
                Download Resume
              </LinkButton>
            )}
            {socials.length > 0 && (
              <div className="flex items-center gap-2 sm:ml-2">
                {socials.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (opens in a new tab)`}
                    className="inline-flex size-12 items-center justify-center rounded-full border border-line text-muted transition-colors duration-300 hover:border-line-strong hover:text-fg"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Meta rail */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="container-x pb-8"
      >
        <div className="flex items-end justify-between gap-6 border-t border-line pt-5">
          <dl className="grid grid-cols-2 gap-x-10 gap-y-3 font-mono text-[11px] uppercase tracking-[0.18em] sm:flex sm:flex-wrap">
            <div>
              <dt className="text-subtle">Studying</dt>
              <dd className="mt-1 text-fg/85">B.Tech CSE · {education.institutionShort}</dd>
            </div>
            <div>
              <dt className="text-subtle">CGPA</dt>
              <dd className="mt-1 text-fg/85">
                {education.cgpa} / {education.cgpaScale}
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-subtle">Focus</dt>
              <dd className="mt-1 text-fg/85">AI/ML × Software Engineering</dd>
            </div>
          </dl>
          <a
            href="#about"
            className="group hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-fg md:flex"
          >
            Scroll
            <span className="relative block h-9 w-px overflow-hidden bg-line-strong">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[sweep-y_2.4s_ease-in-out_infinite] bg-fg [--sweep:36px] motion-reduce:hidden" />
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
