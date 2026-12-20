"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, Download, Eye, Menu, MessageCircleHeart, X } from "lucide-react";
import { pastelNav } from "@/content/pastel";
import { ModeSwitch } from "@/components/ui/ModeSwitch";
import { HeartDoodle } from "./Decor";
import { useMochi } from "./MochiContext";
import { openResume } from "./ResumeViewer";

export function Nav({ resume }: { resume: string | null }) {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pro, setPro, openChat, react } = useMochi();

  useEffect(() => {
    const els = pastelNav.map((n) => document.getElementById(n.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((e) => io.observe(e));
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-3">
        <a
          href="#home"
          className={`inline-flex h-12 items-center gap-2 rounded-full border-2 border-ink bg-cream pl-3 pr-4 font-display text-[18px] font-bold transition-shadow ${scrolled ? "shadow-[3px_3px_0_var(--ink)]" : ""}`}
        >
          <HeartDoodle className="size-5" />
          Shreya<span className="text-hot">.</span>
        </a>

        <nav aria-label="Sections" className={`hidden h-12 items-center rounded-full border-2 border-ink bg-cream/90 px-1 backdrop-blur xl:flex ${scrolled ? "shadow-[3px_3px_0_var(--ink)]" : ""}`}>
          <ul className="flex items-center">
            {pastelNav.map((n) => {
              const on = n.id === active;
              return (
                <li key={n.id} className="relative">
                  {on && (
                    <motion.span
                      layoutId="pastel-nav-pill"
                      className="absolute inset-0 rounded-full border-[1.5px] border-ink bg-gradient-to-r from-pink to-lavender"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <a
                    href={`#${n.id}`}
                    aria-current={on ? "location" : undefined}
                    className={`relative block rounded-full px-3 py-1.5 text-[13.5px] font-semibold transition-colors ${on ? "text-ink" : "text-ink-soft hover:text-ink"}`}
                  >
                    {n.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPro(!pro)}
            aria-pressed={pro}
            title={pro ? "Professional mode is on: fewer animations, quieter Mochi" : "Professional mode: fewer animations, quieter Mochi"}
            className={`btn-bounce hidden h-12 items-center gap-2 rounded-full border-2 border-ink px-4 text-sm font-semibold sm:inline-flex ${pro ? "bg-ink text-cream" : "bg-cream"}`}
          >
            <Briefcase className="size-4" />
            <span className="hidden md:inline">{pro ? "Pro mode on" : "Pro mode"}</span>
          </button>
          <button
            type="button"
            onClick={() => openChat()}
            className="btn-bounce hidden h-12 items-center gap-2 rounded-full border-2 border-ink bg-bubblegum px-4 text-sm font-semibold sm:inline-flex"
          >
            <MessageCircleHeart className="size-4" /> <span className="hidden md:inline">Ask Mochi</span>
          </button>
          {resume && (
            <button
              type="button"
              onClick={() => {
                react("resume");
                openResume();
              }}
              aria-label="View resume"
              title="View resume"
              className="btn-bounce hidden size-12 place-items-center rounded-full border-2 border-ink bg-white sm:grid"
            >
              <Eye className="size-[18px]" />
            </button>
          )}
          {resume && (
            <a
              href={resume}
              download=""
              onClick={() => react("resume")}
              className="btn-bounce hidden h-12 items-center gap-2 rounded-full border-2 border-ink bg-ink px-5 text-sm font-semibold text-cream sm:inline-flex"
            >
              Resume <Download className="size-4" />
            </a>
          )}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="pastel-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-12 place-items-center rounded-full border-2 border-ink bg-cream xl:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="pastel-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-[1180px] origin-top rounded-3xl border-2 border-ink bg-cream p-3 shadow-[4px_4px_0_var(--ink)] xl:hidden"
          >
            <ul className="grid grid-cols-2 gap-1">
              {pastelNav.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={n.id === active ? "location" : undefined}
                    className={`block rounded-2xl px-4 py-3 text-[15px] font-semibold ${n.id === active ? "bg-pink" : "hover:bg-white"}`}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-line px-2 pt-3">
              <ModeSwitch current="pastel" />
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    openChat();
                  }}
                  className="inline-flex h-10 items-center gap-2 rounded-full border-2 border-ink bg-bubblegum px-4 text-sm font-semibold sm:hidden"
                >
                  <MessageCircleHeart className="size-4" /> Ask Mochi
                </button>
                <button
                  type="button"
                  onClick={() => setPro(!pro)}
                  aria-pressed={pro}
                  className={`inline-flex h-10 items-center gap-2 rounded-full border-2 border-ink px-4 text-sm font-semibold sm:hidden ${pro ? "bg-ink text-cream" : "bg-white"}`}
                >
                  <Briefcase className="size-4" /> {pro ? "Pro mode on" : "Pro mode"}
                </button>
                {resume && (
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      openResume();
                    }}
                    className="inline-flex h-10 items-center gap-2 rounded-full border-2 border-ink bg-white px-4 text-sm font-semibold"
                  >
                    <Eye className="size-4" /> View resume
                  </button>
                )}
                {resume && (
                  <a href={resume} download="" onClick={() => react("resume")} className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-cream">
                    Resume <Download className="size-4" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
