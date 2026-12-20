"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownToLine, Menu, X } from "lucide-react";
import { navItems, site } from "@/content/site";
import { BrandMark } from "@/components/ui/BrandMark";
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

export function Navbar({ resume }: { resume: string | null }) {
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
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4">
        <nav
          aria-label="Primary"
          className={`mx-auto flex h-14 max-w-[1320px] items-center justify-between gap-4 rounded-2xl border px-3 transition-[background-color,border-color,box-shadow] duration-500 md:h-[60px] md:px-4 ${
            scrolled || open
              ? "glass border-line-strong shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)]"
              : "border-transparent bg-transparent"
          }`}
        >
          <a href="#home" className="group flex min-w-0 items-center gap-2.5" aria-label={`${site.name} — back to top`}>
            <BrandMark id="nav" className="size-8 shrink-0 transition-transform duration-500 group-hover:rotate-[-8deg]" />
            <span className="truncate font-mono text-[11.5px] font-medium uppercase tracking-[0.18em] text-fg">
              {site.mark}
              <span className="hidden text-subtle min-[1340px]:inline"> {"//"} Engineering Portfolio</span>
            </span>
          </a>

          <ul className="hidden items-center lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative block px-2.5 py-2 text-[13px] transition-colors duration-300 ${
                      isActive ? "text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        aria-hidden
                        className="absolute inset-x-2.5 -bottom-px h-px bg-gradient-to-r from-cyan to-violet shadow-[0_0_10px_rgba(0,245,255,0.8)]"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-3">
            <ModeSwitch current="cyber" className="hidden sm:inline-flex" />
            <span className="hidden items-center gap-2 rounded-md border border-acid/25 bg-acid/[0.06] px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-acid xl:inline-flex">
              <span className="relative flex size-1.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-acid opacity-60 motion-reduce:hidden" />
                <span className="relative size-1.5 rounded-full bg-acid" />
              </span>
              {site.availability}
            </span>
            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex size-10 items-center justify-center rounded-lg border border-line-strong text-fg transition-colors hover:border-cyan/50 lg:hidden"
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
            className="fixed inset-0 z-40 bg-ink-950/96 pt-20 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container-x flex h-full flex-col justify-between pb-10 pt-6">
              <div>
                <span className="mb-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-acid">
                  <span className="size-1.5 rounded-full bg-acid" aria-hidden />
                  {site.availability}
                </span>
                <ul>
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
                        className="flex items-baseline gap-4 border-b border-line py-3"
                      >
                        <span className="w-6 font-mono text-[11px] text-cyan/80">{String(i).padStart(2, "0")}</span>
                        <span
                          className={`font-display text-[clamp(1.8rem,8vw,2.4rem)] font-medium tracking-[-0.03em] ${
                            active === item.id ? "text-fg" : "text-muted"
                          }`}
                        >
                          {item.label}
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>
              <ModeSwitch current="cyber" className="mt-8 self-start sm:hidden" />
              {resume && (
                <a
                  href={resume}
                  download=""
                  className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-fg text-sm font-medium text-ink-950"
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
