"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, MessageCircleHeart } from "lucide-react";
import type { Project } from "@/content/site";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { projectOverrides, projectTints } from "@/content/pastel";
import { ProjectPreview } from "./Previews";
import { useMochi } from "./MochiContext";

type More = { name: string; category: string; description: string; href?: string };

/** Asymmetric showcase: one featured piece, then pairs with alternating widths. */
export function ProjectShowcase({ projects, more, github }: { projects: Project[]; more: More[]; github: string }) {
  const spans = ["lg:col-span-12", "lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];
  return (
    <>
      <div className="grid gap-6 lg:grid-cols-12">
        {projects.map((p, i) => (
          <div key={p.id} className={spans[i] ?? "lg:col-span-6"}>
            <ProjectCard project={p} featured={i === 0} index={i} />
          </div>
        ))}
      </div>

      {more.length > 0 && (
        <div className="mt-12 flex flex-col gap-4 rounded-[28px] border-2 border-dashed border-ink/40 bg-white/70 p-6 sm:flex-row sm:items-center sm:justify-between md:p-7">
          {more.map((m) => (
            <a key={m.name} href={m.href} target="_blank" rel="noopener noreferrer" className="group min-w-0">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-faint">Also built · {m.category}</p>
              <p className="mt-1 font-display text-xl font-bold group-hover:text-violet">
                {m.name} <ArrowUpRight className="inline size-4" />
              </p>
              <p className="mt-1 max-w-[60ch] text-sm text-ink-soft">{m.description}</p>
            </a>
          ))}
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-bounce inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full border-2 border-ink bg-ink px-5 text-sm font-semibold text-cream shadow-[3px_3px_0_var(--hot)] sm:self-center"
          >
            <GithubIcon className="size-4" /> More on GitHub
          </a>
        </div>
      )}
    </>
  );
}

function ProjectCard({ project: p, featured, index }: { project: Project; featured: boolean; index: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(featured);
  const { react, openChat } = useMochi();
  const tint = projectTints[p.id] ?? { bg: "#F3EEFF", ink: "#6A4FB3", label: "" };
  const description = projectOverrides[p.id]?.description ?? p.description;
  const hasDetails = !!(p.approach || p.features?.length);

  // Mochi (the agent) can ask for this card: expand it and bring it into view.
  useEffect(() => {
    const onOpen = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== p.id) return;
      setOpen(true);
      ref.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    };
    window.addEventListener("mochi-open-project", onOpen);
    return () => window.removeEventListener("mochi-open-project", onOpen);
  }, [p.id, reduce]);

  function onMove(e: React.PointerEvent) {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty("--rx", `${(-py * (featured ? 3 : 5)).toFixed(2)}deg`);
    ref.current.style.setProperty("--ry", `${(px * (featured ? 4 : 6)).toFixed(2)}deg`);
  }
  function onLeave() {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  }

  return (
    <motion.div
      className="h-full"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: (index % 2) * 0.08 }}
    >
    <article
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ background: tint.bg, transform: "perspective(1100px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))" }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[32px] border-2 border-ink p-3 shadow-[6px_6px_0_var(--ink)] transition-[transform,box-shadow] duration-300 ease-out hover:shadow-[9px_10px_0_var(--ink)]"
    >
      <div className={featured ? "grid gap-3 lg:grid-cols-[1.1fr_1fr]" : "flex h-full flex-col"}>
        {/* Preview */}
        <div className={`relative overflow-hidden rounded-[24px] border-2 border-ink bg-white ${featured ? "order-last min-h-[260px] lg:min-h-0" : "aspect-[2/1]"}`}>
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
            <ProjectPreview id={p.id} />
          </div>
          <span className="absolute left-3 top-3 rounded-full border-[1.5px] border-ink bg-white px-3 py-1 text-[11px] font-bold" style={{ color: tint.ink }}>
            {tint.label}
          </span>
        </div>

        {/* Text */}
        <div className="flex flex-1 flex-col p-4 md:p-6">
          <p className="text-[12px] font-bold uppercase tracking-[0.12em]" style={{ color: tint.ink }}>
            {p.category}
          </p>
          <h3 className={`mt-2 font-display font-bold leading-[1.05] tracking-[-0.01em] ${featured ? "text-[clamp(2.2rem,4vw,3.2rem)]" : "text-[2rem]"}`}>
            {p.name}
          </h3>
          <p className="mt-3 text-pretty text-[16px] leading-relaxed text-ink-soft">{description}</p>

          {p.stack && p.stack.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <li key={s} className="rounded-full border-[1.5px] border-ink/25 bg-white px-3 py-1 text-[12.5px] font-semibold text-ink">
                  {s}
                </li>
              ))}
            </ul>
          )}

          {hasDetails && (
            <div className="mt-5">
              <button
                type="button"
                onClick={() => {
                  if (!open) react("projectOpen");
                  setOpen(!open);
                }}
                aria-expanded={open}
                aria-controls={`details-${p.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-white px-4 py-2 text-sm font-semibold transition-transform hover:-translate-y-0.5"
              >
                {open ? "Hide details" : "Engineering details"}
                <ChevronDown className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    id={`details-${p.id}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 space-y-3 rounded-2xl border-[1.5px] border-ink/20 bg-white/80 p-4 text-[15px] leading-relaxed text-ink-soft">
                      {p.approach && (
                        <p>
                          <span className="block text-[12px] font-bold uppercase tracking-wider text-ink">How it&apos;s built</span>
                          {p.approach}
                        </p>
                      )}
                      {p.features && <span className="block text-[12px] font-bold uppercase tracking-wider text-ink">Key features</span>}
                      {p.features && (
                        <ul className="space-y-1.5">
                          {p.features.map((f) => (
                            <li key={f} className="flex gap-2.5">
                              <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rounded-full" style={{ background: tint.ink }} />
                              {f}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {!hasDetails && (
            <p className="mt-5 text-sm italic text-ink-soft">Architecture write-up coming soon. Ask Mochi what&apos;s documented so far.</p>
          )}

          {(
            <div className="mt-auto flex flex-wrap gap-2 pt-6">
              {p.live && (
                <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn-bounce inline-flex h-11 items-center gap-1.5 rounded-full border-2 border-ink bg-ink px-5 text-sm font-semibold text-cream">
                  Live demo <ArrowUpRight className="size-4" />
                </a>
              )}
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn-bounce inline-flex h-11 items-center gap-1.5 rounded-full border-2 border-ink bg-white px-5 text-sm font-semibold">
                  Demo video <ArrowUpRight className="size-4" />
                </a>
              )}
              {p.github && (
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn-bounce inline-flex h-11 items-center gap-1.5 rounded-full border-2 border-ink bg-white px-5 text-sm font-semibold">
                  <GithubIcon className="size-4" /> GitHub
                </a>
              )}
              <button
                type="button"
                onClick={() => openChat(`Explain ${p.name}: the problem, how it's built and what Shreya did.`)}
                className="btn-bounce inline-flex h-11 items-center gap-1.5 rounded-full border-2 border-ink bg-bubblegum px-5 text-sm font-semibold"
              >
                <MessageCircleHeart className="size-4" /> Ask Mochi about it
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
    </motion.div>
  );
}
