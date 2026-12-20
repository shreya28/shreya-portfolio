"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionHeader } from "./ui/SectionHeader";
import { Reveal } from "./ui/Reveal";
import { Serif } from "./ui/Serif";
import { useSpotlight } from "./ui/useSpotlight";
import { experience, type Experience } from "@/content/classic";

function hasDetails(e: Experience) {
  return Boolean(e.summary || e.contributions?.length || e.technologies?.length);
}

function Row({ item, index }: { item: Experience; index: number }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const onMove = useSpotlight();
  const expandable = hasDetails(item);

  const head = (
    <div className="grid w-full grid-cols-[auto_1fr] items-start gap-x-5 gap-y-2 py-8 text-left md:grid-cols-[64px_1.3fr_1fr_auto] md:items-center md:gap-x-8 md:py-10">
      <span className="font-mono text-[11px] text-subtle md:pt-0">{String(index + 1).padStart(2, "0")}</span>
      <span className="text-[clamp(1.6rem,3.6vw,2.75rem)] font-medium leading-[1.05] tracking-[-0.03em] text-fg transition-transform duration-500 ease-[var(--ease-out-expo)] md:group-hover:translate-x-2">
        {item.organization}
      </span>
      <span className="col-start-2 md:col-start-auto">
        <span className="block text-[15px] text-fg/85 md:text-base">{item.role}</span>
        {(item.period || item.type) && (
          <span className="mt-1.5 block font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
            {[item.type, item.period].filter(Boolean).join(" · ")}
          </span>
        )}
      </span>
      {expandable ? (
        <span
          aria-hidden
          className={`col-start-2 inline-flex size-10 items-center justify-center rounded-full border border-line text-muted transition-[transform,color,border-color] duration-500 group-hover:border-line-strong group-hover:text-fg md:col-start-auto ${
            open ? "rotate-45" : ""
          }`}
        >
          <Plus className="size-4" />
        </span>
      ) : (
        <span aria-hidden className="hidden md:block" />
      )}
    </div>
  );

  return (
    <li onPointerMove={onMove} className="spotlight group border-b border-line">
      {expandable ? (
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls={panelId} className="w-full">
          {head}
        </button>
      ) : (
        head
      )}
      <AnimatePresence initial={false}>
        {expandable && open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-8 pb-10 md:grid-cols-[64px_1.3fr_1fr_auto] md:gap-x-8">
              <div className="hidden md:block" />
              <div className="space-y-4 text-[15px] leading-relaxed text-muted">
                {item.summary && <p>{item.summary}</p>}
                {item.contributions?.length ? (
                  <ul className="space-y-2">
                    {item.contributions.map((c) => (
                      <li key={c} className="flex gap-3">
                        <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
                        {c}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              {item.technologies?.length ? (
                <ul className="flex flex-wrap content-start gap-2">
                  {item.technologies.map((t) => (
                    <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-fg/75">
                      {t}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          id="experience-title"
          index="02"
          label="Experience"
          title={
            <>
              Where I&apos;ve been <Serif className="text-accent-soft">building</Serif>.
            </>
          }
          lede="Roles across AI/ML engineering and full-stack development."
        />
        <Reveal>
          <ol className="border-t border-line-strong">
            {experience.map((item, i) => (
              <Row key={item.organization} item={item} index={i} />
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
