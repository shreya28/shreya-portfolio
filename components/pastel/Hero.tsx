"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Briefcase, GraduationCap, MessageCircleHeart } from "lucide-react";
import { pastel } from "@/content/pastel";
import { education, experience, site } from "@/content/site";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Bunny } from "./Bunny";
import { Cloud, Star } from "./Decor";
import { useMochi } from "./MochiContext";

function useTyping(words: string[]) {
  const reduce = useReducedMotion();
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (reduce) {
      let i = 0;
      const t = setInterval(() => setText(words[(i = (i + 1) % words.length)]), 3000);
      return () => clearInterval(t);
    }
    let w = 0;
    let c = words[0].length;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = words[w];
      if (!deleting && c === word.length) {
        deleting = true;
        timer = setTimeout(tick, 1700);
        return;
      }
      if (deleting && c === 0) {
        deleting = false;
        w = (w + 1) % words.length;
        timer = setTimeout(tick, 250);
        return;
      }
      c += deleting ? -1 : 1;
      setText(words[w].slice(0, c));
      timer = setTimeout(tick, deleting ? 28 : 62);
    };
    timer = setTimeout(tick, 1600);
    return () => clearTimeout(timer);
  }, [reduce, words]);
  return text;
}

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
};

/** Logos that float around Mochi — rendered on the server and passed in. */
export type FloatingIcon = { name: string; node: React.ReactNode; pos: string; float: "float-a" | "float-b" };

export function Hero({ icons }: { icons: FloatingIcon[] }) {
  const typed = useTyping(pastel.roles);
  const { openChat } = useMochi();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const far = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const mid = useTransform(scrollYProgress, [0, 1], [0, -110]);

  const internships = experience.filter((e) => /intern/i.test(e.role));

  return (
    <section ref={ref} id="home" aria-labelledby="home-title" className="relative overflow-hidden pb-20 pt-24 sm:pt-28 lg:pb-28">
      <div className="mx-auto grid max-w-[1180px] items-start gap-10 px-5 sm:px-8 lg:grid-cols-[1.08fr_1fr]">
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.08 }}>
          <motion.p variants={item} className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-mint px-3.5 py-1.5 text-[13px] font-semibold">
            <span className="relative flex size-2.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-[#2FA36B] opacity-60" />
              <span className="relative size-2.5 rounded-full bg-[#2FA36B]" />
            </span>
            {site.availability}
          </motion.p>

          <motion.h1 id="home-title" variants={item} className="mt-6 font-display text-[clamp(3rem,7.6vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.02em]">
            Hey, I&apos;m{" "}
            <span className="whitespace-nowrap">
              <span className="bg-gradient-to-r from-hot via-[#C45CD6] to-violet bg-clip-text text-transparent">Shreya!</span>
              <Star className="twinkle ml-1 inline-block size-[0.55em] -translate-y-[0.45em]" />
            </span>
          </motion.h1>

          <motion.p variants={item} className="mt-5 max-w-[30ch] text-pretty font-serif text-[clamp(1.3rem,2.3vw,1.7rem)] italic leading-snug text-ink">
            {pastel.tagline}
          </motion.p>

          <motion.p variants={item} className="mt-4 max-w-[52ch] text-pretty text-[16.5px] leading-relaxed text-ink-soft">
            {pastel.description}
          </motion.p>

          <motion.p variants={item} className="mt-4 flex min-h-[2rem] items-center gap-2 text-[15px]">
            <Star className="size-4 shrink-0" color="#B79DFF" />
            <span aria-hidden className="font-semibold text-ink">
              {typed}
              <span className="caret ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] rounded bg-violet" />
            </span>
            <span className="sr-only">{pastel.roles.join(", ")}</span>
          </motion.p>

          {/* CGPA first, internships second — the two things to see first. */}
          <motion.div variants={item} className="mt-6 grid max-w-[560px] gap-3 sm:grid-cols-[auto_1fr] lg:hidden">
            <div className="flex items-center gap-3 rounded-[22px] border-2 border-ink bg-lemon px-4 py-3 shadow-[4px_4px_0_var(--ink)]">
              <GraduationCap className="size-7 shrink-0" aria-hidden />
              <div>
                <p className="font-display text-[2rem] font-bold leading-none">
                  {education.cgpa}
                  <span className="text-base font-semibold text-ink-soft">/{education.cgpaScale}</span>
                </p>
                <p className="mt-1 text-[12px] font-semibold uppercase tracking-wider text-ink-soft">CGPA · {education.institutionShort}</p>
              </div>
            </div>
            <a
              href="#experience"
              className="group rounded-[22px] border-2 border-ink bg-white px-4 py-3 shadow-[4px_4px_0_var(--ink)] transition-transform hover:-translate-y-0.5"
            >
              <p className="flex items-center justify-between text-[12px] font-semibold uppercase tracking-wider text-ink-soft">
                {internships.length} internships + research
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </p>
              <p className="mt-1 text-[14px] font-semibold leading-snug">{[...new Set(internships.map((e) => e.organization))].join(" · ")}</p>
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#about"
              className="btn-bounce group inline-flex h-[54px] items-center gap-2 rounded-full border-2 border-ink bg-ink px-7 font-display text-[16px] font-semibold uppercase tracking-wide text-cream shadow-[4px_4px_0_var(--hot)]"
            >
              Explore my world <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <button
              type="button"
              onClick={() => openChat()}
              className="btn-bounce inline-flex h-[54px] items-center gap-2 rounded-full border-2 border-ink bg-bubblegum px-7 font-display text-[16px] font-semibold uppercase tracking-wide shadow-[4px_4px_0_var(--ink)]"
            >
              Talk to Mochi <MessageCircleHeart className="size-4" />
            </button>
            <div className="flex items-center gap-1.5 pl-1">
              <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="Shreya's GitHub" className="btn-bounce grid size-11 place-items-center rounded-full border-2 border-ink bg-white">
                <GithubIcon className="size-[18px]" />
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Shreya's LinkedIn" className="btn-bounce grid size-11 place-items-center rounded-full border-2 border-ink bg-white">
                <LinkedinIcon className="size-[18px]" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Mochi's world */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="relative mx-auto aspect-square w-full max-w-[400px] lg:-mt-2 lg:max-w-[400px] xl:max-w-[450px]"
        >
          <motion.div style={{ y: far }} aria-hidden className="absolute inset-[5%] rounded-[46%_54%_52%_48%/52%_44%_56%_48%] border-2 border-ink bg-gradient-to-br from-sky via-lavender to-pink" />
          <motion.div style={{ y: far }} aria-hidden className="absolute inset-[5%] rounded-full bg-[radial-gradient(circle_at_30%_25%,rgb(255_255_255/0.8),transparent_55%)]" />
          <motion.div style={{ y: mid }} aria-hidden className="decor absolute right-[7%] top-[5%]">
            <div className="size-16 rounded-full border-2 border-ink bg-lemon shadow-[0_0_40px_12px_rgb(255_240_168/0.9)] sm:size-20" />
          </motion.div>
          <Star className="decor twinkle absolute right-[32%] top-[7%] size-5" />

          {/* Technology bubbles — kept clear of Mochi's speech area (top-left) */}
          {icons.map((i) => (
            <motion.div key={i.name} style={{ y: mid }} data-mochi-react="tech" className={`absolute z-[5] ${i.pos}`}>
              <div
                title={i.name}
                className={`${i.float} grid size-12 place-items-center rounded-2xl border-2 border-ink bg-white shadow-[3px_3px_0_var(--ink)] transition-transform duration-300 hover:rotate-6 hover:scale-110 sm:size-14 lg:size-12 xl:size-14`}
              >
                {i.node}
                <span className="sr-only">{i.name}</span>
              </div>
            </motion.div>
          ))}

          {/* Mochi's stage: free space for her speech bubble, her spot at the bottom-right corner. */}
          <div data-mochi-spot="home" data-mochi-size="150" aria-hidden className="absolute bottom-[36%] left-[4%] hidden h-[60%] w-[calc(46%+75px)] lg:block" />

          {/* Desktop stand-in: the hero is never left empty. Shown whenever the walking guide
              isn't standing on her hero spot (chat open, guide hidden, short window, etc.). */}
          <button
            type="button"
            onClick={() => openChat()}
            aria-label="Open the chat with Mochi, your AI portfolio guide"
            className="hero-mochi absolute bottom-[36%] left-[calc(50%-75px)] hidden size-[150px] rounded-full lg:block"
          >
            <Bunny className="size-full drop-shadow-[0_8px_12px_rgb(64_52_79/0.16)]" waving mood="excited" />
          </button>

          {/* Static Mochi on smaller screens (the walking guide takes over on desktop). */}
          <div aria-hidden className="absolute bottom-[35%] left-1/2 w-[29%] -translate-x-1/2 lg:hidden">
            <Bunny className="w-full" waving mood="excited" />
          </div>

          <div aria-hidden className="absolute bottom-[14%] left-1/2 w-[58%] -translate-x-1/2">
            <Cloud className="w-full drop-shadow-[0_14px_20px_rgb(64_52_79/0.14)]" />
          </div>

          {/* Desktop: CGPA and internships orbit the circle (left column keeps them on smaller screens). */}
          <motion.a
            href="#about"
            data-mochi-react="cgpa"
            initial={{ opacity: 0, x: -16, rotate: -8 }}
            animate={{ opacity: 1, x: 0, rotate: -3 }}
            transition={{ delay: 0.7, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-[-13%] top-[60%] z-10 hidden lg:block"
          >
            <div className="float-b flex items-center gap-3 rounded-[22px] border-2 border-ink bg-lemon px-4 py-3 shadow-[4px_4px_0_var(--ink)] transition-transform hover:scale-105">
              <GraduationCap className="size-7 shrink-0" aria-hidden />
              <div>
                <p className="font-display text-[2rem] font-bold leading-none">
                  {education.cgpa}
                  <span className="text-base font-semibold text-ink-soft">/{education.cgpaScale}</span>
                </p>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-ink-soft">CGPA · {education.institutionShort}</p>
              </div>
            </div>
          </motion.a>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-[-10%] top-[50%] z-10 hidden lg:block xl:right-[-24%]"
          >
            <a
              href="#experience"
              data-mochi-react="internships"
              className="float-a block rounded-[22px] border-2 border-ink bg-white p-4 shadow-[4px_4px_0_var(--ink)] transition-transform hover:-translate-y-0.5"
            >
              <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-ink">
                <Briefcase className="size-3.5" aria-hidden /> {internships.length} internships
              </p>
              <ul className="mt-2.5 space-y-2">
                {internships.slice(0, 4).map((e) => (
                  <li key={e.organization + e.role} title={e.role} className="flex items-start gap-2 leading-tight">
                    <span aria-hidden className="mt-[5px] size-1.5 shrink-0 rounded-full bg-hot" />
                    <span>
                      <span className="flex items-center gap-1.5 whitespace-nowrap text-[13px] font-bold">
                        {e.organization}
                        {e.period?.includes("Present") && <span className="rounded-full bg-mint px-1.5 text-[10px]">Now</span>}
                      </span>
                      <span className="hidden whitespace-nowrap text-[11px] text-ink-soft xl:block">{e.role}</span>
                    </span>
                  </li>
                ))}
              </ul>
              {internships.length > 4 && (
                <p className="mt-2.5 text-[12px] font-semibold text-violet">+ {internships.length - 4} more internships →</p>
              )}
            </a>
          </motion.div>

        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full border-2 border-ink/15 bg-white/60 px-4 py-2 text-[13px] font-semibold text-ink-soft transition-colors hover:text-ink lg:inline-flex"
      >
        There&apos;s more to explore <ArrowDown className="size-4 animate-bounce" />
      </a>
    </section>
  );
}
