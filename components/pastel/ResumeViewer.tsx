"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, FileText, X } from "lucide-react";

const OPEN_EVENT = "open-resume";

/** Opens the in-site resume viewer from anywhere on the page. */
export function openResume() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

/** Modal that shows the resume PDF inside the site, with download and new-tab fallbacks. */
export function ResumeViewer({ resume }: { resume: string | null }) {
  const [open, setOpen] = useState(false);
  // Most desktop browsers render PDFs inline; many phones don't, so they get buttons instead.
  const [inline, setInline] = useState(true);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onOpen = () => {
      lastFocus.current = document.activeElement as HTMLElement | null;
      const nav = navigator as Navigator & { pdfViewerEnabled?: boolean };
      const phone = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
      setInline(nav.pdfViewerEnabled !== false && !phone);
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) {
      lastFocus.current?.focus?.();
      return;
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!resume) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] grid place-items-center bg-ink/45 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-viewer-title"
            initial={{ y: 24, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[min(92vh,1000px)] w-full max-w-[880px] flex-col overflow-hidden rounded-[28px] border-2 border-ink bg-cream shadow-[6px_6px_0_var(--ink)]"
          >
            <div className="flex items-center gap-2 border-b-2 border-ink bg-white px-4 py-3 sm:px-5">
              <FileText className="size-5 shrink-0 text-violet" aria-hidden />
              <h2 id="resume-viewer-title" className="mr-auto font-display text-lg font-bold">
                Resume
              </h2>
              <a
                href={resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-bounce hidden h-10 items-center gap-2 rounded-full border-2 border-ink bg-lavender px-4 text-sm font-semibold sm:inline-flex"
              >
                New tab <ExternalLink className="size-3.5" />
              </a>
              <a href={resume} download="" className="btn-bounce inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-cream">
                <Download className="size-4" /> <span className="hidden sm:inline">Download</span>
              </a>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close resume"
                className="grid size-10 place-items-center rounded-full border-2 border-ink bg-white"
              >
                <X className="size-4" />
              </button>
            </div>

            {inline ? (
              <iframe src={`${resume}#view=FitH`} title="Shreya Sudhakar's resume" className="w-full flex-1 bg-white" />
            ) : (
              <div className="grid flex-1 place-items-center p-8 text-center">
                <div>
                  <FileText className="mx-auto size-12 text-violet" aria-hidden />
                  <p className="mt-4 font-display text-xl font-bold">The resume opens best in its own tab here.</p>
                  <p className="mt-2 text-ink-soft">Tap below to read it, or save a copy for later.</p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a href={resume} target="_blank" rel="noopener noreferrer" className="btn-bounce inline-flex h-11 items-center gap-2 rounded-full border-2 border-ink bg-lavender px-5 text-sm font-semibold">
                      Open resume <ExternalLink className="size-4" />
                    </a>
                    <a href={resume} download="" className="btn-bounce inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-cream">
                      <Download className="size-4" /> Download
                    </a>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
