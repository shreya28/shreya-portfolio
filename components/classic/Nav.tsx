"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownToLine, Menu, X } from "lucide-react";
import { navItems, site } from "@/content/classic";
import { BrandMark } from "./ui/BrandMark";
import { ModeSwitch } from "@/components/ui/ModeSwitch";

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string>(ids[0]);
  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

export function Nav({ resume }: { resume: string | null }) {
  const ids = navItems.map((n) => n.id);
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const pendingTarget = useRef<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: lock scroll, Esc to close, move focus in and back out.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      const target = pendingTarget.current;
      pendingTarget.current = null;
      if (target) {
        // Scroll only after the lock is released, then hand focus to the section.
        const el = document.getElementById(target);
        const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        history.pushState(null, "", `#${target}`);
        el?.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
      } else {
        menuButton.current?.focus();
      }
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || open
            ? "border-b border-line bg-ink-950/70 backdrop-blur-xl backdrop-saturate-150"
            : "border-b border-transparent"
        }`}
      >
        <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between gap-6 md:h-[72px]">
          <a href="#home" className="group flex items-center gap-2.5" aria-label={`${site.name} — back to top`}>
            <BrandMark id="nav" className="size-8 transition-transform duration-500 group-hover:rotate-[-6deg]" />
            <span className="font-mono text-[12px] font-medium uppercase tracking-[0.24em] text-fg">{site.name}</span>
          </a>

          <ul className="hidden items-center rounded-full border border-line bg-white/[0.02] p-1 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative z-10 block rounded-full px-3.5 py-1.5 text-[13px] transition-colors duration-300 ${
                      isActive ? "text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {item.label}
                  </a>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full border border-line-strong bg-white/[0.06]"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ModeSwitch current="classic" className="hidden sm:inline-flex" />
            {resume && (
              <a
                href={resume}
                download=""
                className="hidden h-9 items-center gap-2 rounded-full bg-fg px-4 text-[13px] font-medium text-ink-950 transition-colors hover:bg-white sm:inline-flex"
              >
                Resume
                <ArrowDownToLine className="size-3.5" aria-hidden />
              </a>
            )}
            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex size-10 items-center justify-center rounded-full border border-line-strong text-fg transition-colors hover:bg-white/[0.05] lg:hidden"
            >
              {open ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-40 bg-ink-950/95 pt-16 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container-x flex h-full flex-col justify-between pb-10 pt-8">
              <ul className="space-y-1">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i + 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <a
                      ref={i === 0 ? firstLink : undefined}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        pendingTarget.current = item.id;
                        setOpen(false);
                      }}
                      className="flex items-baseline gap-4 border-b border-line py-3.5"
                    >
                      <span className="w-6 font-mono text-[11px] text-subtle">{String(i).padStart(2, "0")}</span>
                      <span
                        className={`text-[clamp(1.9rem,8vw,2.6rem)] font-medium tracking-[-0.03em] ${
                          active === item.id ? "text-fg" : "text-muted"
                        }`}
                      >
                        {item.label}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <ModeSwitch current="classic" className="mt-8 self-start sm:hidden" />
              {resume && (
                <a
                  href={resume}
                  download=""
                  className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-fg text-sm font-medium text-ink-950"
                >
                  Download Resume <ArrowDownToLine className="size-4" aria-hidden />
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
