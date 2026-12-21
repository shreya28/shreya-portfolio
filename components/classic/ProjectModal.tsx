"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { ArtFrame } from "./visuals/ArtFrame";
import { GithubIcon } from "./ui/BrandIcons";
import type { Project } from "@/content/classic";

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panel.current) return;
      // Keep keyboard focus inside the dialog.
      const f = panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.id}
          className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div aria-hidden className="absolute inset-0 bg-ink-950/80 backdrop-blur-md" onClick={onClose} />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="relative max-h-[92svh] w-full max-w-[880px] overflow-y-auto overscroll-contain rounded-t-[28px] border border-line-strong bg-ink-900 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8)] sm:rounded-[28px]"
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              ref={closeBtn}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 inline-flex size-10 items-center justify-center rounded-full border border-line-strong bg-ink-950/70 text-fg backdrop-blur-md transition-colors hover:bg-ink-800"
            >
              <X className="size-4" aria-hidden />
            </button>

            <ArtFrame project={project} className="aspect-[16/10] border-b border-line sm:aspect-[16/8]" />

            <div className="p-6 sm:p-10">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                <span className="size-1.5 rounded-full" style={{ background: project.accent }} aria-hidden />
                {project.category}
              </div>
              <h3 id="project-modal-title" className="mt-4 text-[clamp(2.2rem,5vw,3.6rem)] font-medium leading-[0.95] tracking-[-0.04em]">
                {project.name}
              </h3>
              <p className="mt-5 max-w-[620px] text-pretty text-lg leading-relaxed text-muted">{project.description}</p>

              <div className="mt-10 grid gap-10 border-t border-line pt-8 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">Focus areas</h4>
                  <ul className="mt-4 space-y-2.5">
                    {project.focus.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-[15px] text-fg/90">
                        <span aria-hidden className="h-px w-4" style={{ background: project.accent }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                {project.stack?.length ? (
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">Built with</h4>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {project.stack.map((s) => (
                        <li key={s} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-fg/80">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {project.highlights?.length ? (
                  <div className="sm:col-span-2">
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">Key features</h4>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {project.highlights.map((h) => (
                        <li key={h} className="rounded-2xl border border-line p-4 text-[15px] leading-relaxed text-fg/85">
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>

              {(project.github || project.live) && (
                <div className="mt-10 flex flex-wrap gap-3">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-ink-950 transition-colors hover:bg-white"
                    >
                      Live demo <ArrowUpRight className="size-4" aria-hidden />
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium text-fg transition-colors hover:bg-white/[0.05]"
                    >
                      Demo video <ArrowUpRight className="size-4" aria-hidden />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium text-fg transition-colors hover:bg-white/[0.05]"
                    >
                      <GithubIcon className="size-4" /> Source code
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
