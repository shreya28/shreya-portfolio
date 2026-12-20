"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import type { Experience } from "@/content/site";

const tints = ["#FFB8D2", "#BDE6FF", "#DCCBFF", "#BCEFD9", "#FFF0A8", "#FFCDB8"];

/** Zig-zag timeline on desktop, single rail on mobile; the rail fills as you scroll. */
export function Timeline({ items }: { items: Experience[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <ol ref={ref} className="relative overflow-x-clip py-2 pr-2">
      <span aria-hidden className="absolute bottom-0 left-[19px] top-0 w-[3px] rounded-full bg-ink/10 md:left-1/2 md:-translate-x-1/2" />
      <motion.span
        aria-hidden
        style={{ scaleY: fill }}
        className="absolute bottom-0 left-[19px] top-0 w-[3px] origin-top rounded-full bg-gradient-to-b from-hot via-violet to-[#5DB7F0] md:left-1/2 md:-translate-x-1/2"
      />
      {items.map((e, i) => {
        const left = i % 2 === 0;
        const current = e.period?.includes("Present");
        return (
          <li key={e.organization} className="relative grid grid-cols-[minmax(0,1fr)] pb-10 pl-14 last:pb-0 md:grid-cols-2 md:gap-14 md:pl-0">
            {/* Node */}
            <span
              aria-hidden
              className="absolute left-[8px] top-6 grid size-[25px] place-items-center rounded-full border-[1.5px] border-ink md:left-1/2 md:-translate-x-1/2"
              style={{ background: tints[i % tints.length] }}
            >
              {current && <span className="absolute inset-0 animate-ping rounded-full bg-hot opacity-40" />}
              <span className="size-2 rounded-full bg-ink" />
            </span>

            {/* Date opposite the card on desktop */}
            <div className={`hidden md:flex ${left ? "order-2 justify-start" : "order-1 justify-end"} pt-6`}>
              <p className="font-serif text-lg italic text-ink-soft">{e.period ?? "Ongoing"}</p>
            </div>

            <motion.article
              initial={{ opacity: 0, x: left ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -12% 0px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className={`${left ? "md:order-1" : "md:order-2"} rounded-[28px] border-2 border-ink bg-white p-6 shadow-[5px_5px_0_var(--ink)] transition-transform duration-300 hover:-translate-y-1 md:p-7`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border-[1.5px] border-ink px-3 py-1 text-[12px] font-bold" style={{ background: tints[i % tints.length] }}>
                  {e.organization}
                </span>
                {current && <span className="rounded-full bg-ink px-2.5 py-1 text-[11px] font-bold text-cream">Now</span>}
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold leading-tight">{e.role}</h3>
              <p className="mt-1 text-sm text-ink-soft">
                <span className="md:hidden">{e.period ?? "Ongoing"}</span>
                {e.type && (
                  <>
                    <span className="md:hidden"> · </span>
                    {e.type}
                  </>
                )}
              </p>
              {e.contributions && (
                <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-ink-soft">
                  {e.contributions.map((c) => (
                    <li key={c} className="flex gap-2.5">
                      <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-violet" />
                      {c}
                    </li>
                  ))}
                </ul>
              )}
              {e.technologies && (
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {e.technologies.map((t) => (
                    <li key={t} className="rounded-full border border-line bg-cream px-2.5 py-1 text-[12px] font-semibold">
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </motion.article>
          </li>
        );
      })}
    </ol>
  );
}
