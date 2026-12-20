"use client";

import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechBadge } from "@/components/ui/TechBadge";
import { experience, type Experience as Item } from "@/content/site";

function Entry({ item, index, defaultOpen }: { item: Item; index: number; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const [first, ...rest] = item.contributions ?? [];

  return (
    <li className="relative pl-10 md:pl-16">
      {/* Node */}
      <span aria-hidden className="absolute left-[7px] top-7 flex size-[11px] items-center justify-center md:left-[23px]">
        <span
          className={`absolute inset-0 rounded-full transition-[background-color,box-shadow] duration-500 ${
            open ? "bg-cyan shadow-[0_0_0_4px_rgba(0,245,255,0.15),0_0_16px_rgba(0,245,255,0.8)]" : "border border-cyan/60 bg-ink-950"
          }`}
        />
      </span>

      <Reveal>
        <article
          className={`rounded-2xl border transition-[border-color,background-color] duration-500 ${
            open ? "border-line-strong bg-ink-850/70" : "border-line bg-ink-850/30 hover:border-line-strong"
          }`}
        >
          <h3>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls={panelId}
              className="grid w-full grid-cols-[1fr_auto] items-start gap-4 p-5 text-left md:p-7"
            >
              <span>
                <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
                  {String(index + 1).padStart(2, "0")} {item.period ? <>· <span className="text-cyan/90">{item.period}</span></> : null}
                  {item.type ? <span className="hidden sm:inline"> · {item.type}</span> : null}
                </span>
                <span className="mt-2.5 block font-display text-[clamp(1.35rem,2.4vw,1.75rem)] font-medium leading-tight tracking-[-0.02em] text-fg">
                  {item.role}
                </span>
                <span className="mt-1 block text-[15px] text-muted">{item.organization}</span>
              </span>
              <span
                aria-hidden
                className={`mt-1 inline-flex size-9 items-center justify-center rounded-lg border transition-[transform,border-color,color] duration-500 ${
                  open ? "rotate-45 border-cyan/50 text-cyan" : "border-line text-muted"
                }`}
              >
                <Plus className="size-4" />
              </span>
            </button>
          </h3>

          {first && !open && <p className="-mt-2 px-5 pb-6 text-[15px] leading-relaxed text-muted md:px-7 md:pb-7 line-clamp-2">{first}</p>}

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id={panelId}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="grid gap-6 border-t border-line px-5 pb-6 pt-5 md:grid-cols-12 md:px-7 md:pb-7">
                  <div className="md:col-span-8">
                    <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">Responsibilities &amp; contributions</p>
                    <ul className="space-y-3">
                      {[first, ...rest].filter(Boolean).map((c) => (
                        <li key={c} className="flex gap-3 text-[15px] leading-relaxed text-fg/85">
                          <span aria-hidden className="mt-[0.6em] h-px w-3 shrink-0 bg-cyan" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {item.technologies?.length ? (
                    <div className="md:col-span-4">
                      <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">Stack</p>
                      <div className="flex flex-wrap gap-1.5">
                        {item.technologies.map((t) => (
                          <TechBadge key={t}>{t}</TechBadge>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </article>
      </Reveal>
    </li>
  );
}

export function Experience() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeading
          index="02"
          label="Experience"
          id="experience-title"
          title={
            <>
              Where I&apos;ve been <span className="text-gradient">building</span>.
            </>
          }
          subtitle="Internships, a founding team and university research — open any entry for the stack and contributions."
        />

        <ol ref={list} className="relative space-y-5 md:space-y-6">
          {/* Rail + scroll-linked fill */}
          <span aria-hidden className="absolute bottom-4 left-[12px] top-4 w-px bg-line md:left-[28px]" />
          <motion.span
            aria-hidden
            style={{ scaleY: progress }}
            className="absolute bottom-4 left-[12px] top-4 w-px origin-top bg-gradient-to-b from-cyan via-cyan/70 to-violet md:left-[28px]"
          />
          {experience.map((item, i) => (
            <Entry key={item.organization} item={item} index={i} defaultOpen={i === 0} />
          ))}
        </ol>
      </div>
    </section>
  );
}
