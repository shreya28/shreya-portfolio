"use client";

import { Fragment, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowDownToLine, MessageSquare } from "lucide-react";
import { CoreVisual } from "@/components/ui/CoreVisual";
import { LinkButton } from "@/components/ui/Button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { site } from "@/content/site";

const ease = [0.16, 1, 0.3, 1] as const;

/** Renders "[word]" segments with the cyan→violet highlight. */
function Highlighted({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("[") ? (
          <span key={i} className="text-gradient">
            {p.slice(1, -1)}
          </span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

const roles = ["AI/ML Engineer", "Full-Stack Developer", "Researcher", "Builder"];

/** Live-typed role readout under the visual. Static for reduced motion. */
function TypedRole() {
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
    <p className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-muted">
      <span className="text-acid">{">"}</span> role:{" "}
      <span className="text-cyan" aria-hidden>
        {reduce ? roles.join(" · ") : text}
      </span>
      <span className="sr-only">{roles.join(", ")}</span>
      {!reduce && <span aria-hidden className="anim-caret ml-0.5 inline-block h-[1.05em] w-[7px] translate-y-[2px] bg-cyan" />}
    </p>
  );
}

export function Hero({ resume }: { resume: string | null }) {
  const socials = [
    site.github && { href: site.github, label: "GitHub", Icon: GithubIcon },
    site.linkedin && { href: site.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof GithubIcon }[];

  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col">
      <div className="container-x grid flex-1 items-center gap-12 pb-10 pt-28 md:pt-32 lg:grid-cols-12 lg:gap-8 lg:pt-28">
        {/* Copy */}
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="mb-7 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted"
          >
            <span className="h-px w-8 bg-gradient-to-r from-cyan to-violet" aria-hidden />
            {site.eyebrow}
          </motion.p>

          <h1 id="hero-title" className="text-[clamp(2.6rem,7.4vw,4.4rem)] font-medium leading-[1] lg:text-[clamp(3.4rem,4.7vw,5.3rem)] tracking-[-0.045em] text-fg">
            <span className="sr-only">{site.name} — </span>
            {site.headline.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, ease, delay: 0.1 + i * 0.09 }}
                >
                  <Highlighted text={line} />
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.5 }}
            className="mt-8 max-w-[580px] text-pretty text-[17px] leading-relaxed text-muted md:text-lg"
          >
            {site.intro}
          </motion.p>

          <motion.ul
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.6 }}
            className="mt-7 flex flex-wrap gap-2"
            aria-label="Roles"
          >
            {site.identities.map((id) => (
              <li
                key={id}
                className="rounded-md border border-line bg-ink-850/50 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg/85"
              >
                <span className="text-cyan/70">[</span> {id} <span className="text-cyan/70">]</span>
              </li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.7 }}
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
            <LinkButton href="#contact" variant="ghost" icon={<MessageSquare className="size-4" aria-hidden />}>
              Let&apos;s Connect
            </LinkButton>
            {socials.length > 0 && (
              <div className="flex items-center gap-2 sm:ml-1">
                {socials.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (opens in a new tab)`}
                    className="inline-flex size-12 items-center justify-center rounded-lg border border-line text-muted transition-colors duration-300 hover:border-cyan/50 hover:text-fg"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* Visual */}
        <motion.figure
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease, delay: 0.25 }}
          className="relative mx-auto w-full max-w-[520px] lg:col-span-5 lg:max-w-none"
          aria-label="Animated visual: a rotating geodesic network with signal pulses"
        >
          <div className="brackets relative aspect-square w-full">
            <div aria-hidden className="hairline-grid absolute inset-4 opacity-50 [mask-image:radial-gradient(closest-side,black,transparent)]" />
            <div className="absolute inset-0">
              <CoreVisual />
            </div>
            <dl className="pointer-events-none absolute inset-0 grid grid-cols-2 content-between p-4 font-mono text-[10px] uppercase tracking-[0.14em] sm:p-5 sm:text-[10.5px]">
              {site.system.map(([k, v], i) => (
                <div key={k} className={i % 2 ? "text-right" : ""}>
                  <dt className="text-subtle">{k}</dt>
                  <dd className={k === "SYSTEM.STATUS" ? "mt-0.5 text-acid" : "mt-0.5 text-fg/85"}>
                    {k === "SYSTEM.STATUS" && <span className="mr-1.5 inline-block size-1.5 rounded-full bg-acid align-middle" aria-hidden />}
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <figcaption className="mt-4 flex items-center justify-between gap-4 border-t border-line pt-3">
            <TypedRole />
            <span className="hidden font-mono text-[10.5px] uppercase tracking-[0.16em] text-subtle sm:inline">fig.01 · core</span>
          </figcaption>
        </motion.figure>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
        className="container-x hidden pb-8 md:block"
      >
        <a
          href="#about"
          className="group mx-auto flex w-fit flex-col items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.24em] text-muted transition-colors hover:text-fg"
        >
          Scroll
          <span className="relative block h-10 w-px overflow-hidden bg-line-strong">
            <span className="anim-sweep-y absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-cyan to-violet [--sweep:40px]" />
          </span>
        </a>
      </motion.div>
    </section>
  );
}
