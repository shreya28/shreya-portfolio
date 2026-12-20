"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Download, Eye, Mail } from "lucide-react";
import { site } from "@/content/site";
import { pastel, pastelNav } from "@/content/pastel";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { ModeSwitch } from "@/components/ui/ModeSwitch";
import { Reveal } from "@/components/ui/Reveal";
import { Bunny } from "./Bunny";
import { Cloud, Flower, HeartDoodle, Star } from "./Decor";
import { useMochi } from "./MochiContext";
import { openResume } from "./ResumeViewer";

export function Contact({ resume }: { resume: string | null }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const { react } = useMochi();
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      react("copied");
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative px-3 pb-6 pt-24 sm:px-5 md:pt-32">
      <Reveal className="mx-auto max-w-[1180px]">
        <div className="relative overflow-hidden rounded-[40px] border-2 border-ink bg-gradient-to-br from-pink via-lavender to-sky p-7 shadow-[8px_8px_0_var(--ink)] sm:p-10 md:p-14">
          <Star className="decor twinkle absolute left-[46%] top-10 size-5" />
          <Star className="decor twinkle absolute right-[34%] top-[16%] size-4 [animation-delay:1s]" color="#fff" />
          <Cloud className="decor float-b absolute -right-6 top-6 w-32 opacity-90" />

          <div className="relative grid items-end gap-10 lg:grid-cols-[1.25fr_1fr]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-3 py-1 text-[12.5px] font-bold uppercase tracking-[0.12em]">
                <HeartDoodle className="size-4" /> Let&apos;s talk
              </p>
              <h2 id="contact-title" className="mt-5 text-balance font-display text-[clamp(2.4rem,5.4vw,4.2rem)] font-bold leading-[1.02] tracking-[-0.015em]">
                Have an idea? <span className="font-serif italic text-hot">Let&apos;s build it!</span>
              </h2>
              <p className="mt-5 max-w-[44ch] text-lg text-ink">{pastel.contactIntro}</p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={`mailto:${site.email}`}
                  className="btn-bounce inline-flex h-14 items-center justify-center gap-2 rounded-full border-2 border-ink bg-ink px-7 font-display text-[16px] font-semibold uppercase tracking-wide text-cream shadow-[4px_4px_0_var(--hot)]"
                >
                  <Mail className="size-4" /> Say hello
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-bounce inline-flex h-14 items-center justify-center gap-2 rounded-full border-2 border-ink bg-white px-7 font-display text-[16px] font-semibold uppercase tracking-wide shadow-[4px_4px_0_var(--ink)]"
                >
                  <LinkedinIcon className="size-4" /> Connect on LinkedIn
                </a>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2.5">
                <li>
                  <button
                    type="button"
                    onClick={copy}
                    className="btn-bounce inline-flex h-11 items-center gap-2 rounded-full border-2 border-ink bg-cream px-4 text-sm font-semibold"
                  >
                    {copied ? <Check className="size-4 text-[#2F8257]" /> : <Copy className="size-4" />}
                    <span aria-live="polite">{copied ? "Email copied!" : site.email}</span>
                  </button>
                </li>
                <li>
                  <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn-bounce inline-flex h-11 items-center gap-2 rounded-full border-2 border-ink bg-lavender px-4 text-sm font-semibold">
                    <GithubIcon className="size-4" /> GitHub <ArrowUpRight className="size-3.5" />
                  </a>
                </li>
                {resume && (
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        react("resume");
                        openResume();
                      }}
                      className="btn-bounce inline-flex h-11 items-center gap-2 rounded-full border-2 border-ink bg-white px-4 text-sm font-semibold"
                    >
                      <Eye className="size-4" /> View resume
                    </button>
                  </li>
                )}
                {resume && (
                  <li>
                    <a
                      href={resume}
                      download=""
                      onClick={() => react("resume")}
                      className="btn-bounce inline-flex h-11 items-center gap-2 rounded-full border-2 border-ink bg-lemon px-4 text-sm font-semibold"
                    >
                      <Download className="size-4" /> Resume
                    </a>
                  </li>
                )}
              </ul>
            </div>

            {/* Hill where Mochi waves: the empty sky above is her speech area. */}
            <div className="relative mx-auto hidden h-[330px] w-full max-w-[380px] lg:block">
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-[110px] rounded-t-[50%] border-2 border-b-0 border-ink bg-mint" />
              <div data-mochi-spot="contact" data-mochi-size="96" aria-hidden className="absolute bottom-[96px] left-0 right-[22%] top-0" />
              <Flower className="decor float-a absolute bottom-6 left-[12%] size-10" />
              <Flower className="decor float-b absolute bottom-10 right-[14%] size-8" petal="#DCCBFF" />
              <Flower className="decor float-a absolute bottom-3 left-[48%] size-7" petal="#FFF0A8" center="#FFB8D2" />
            </div>
          </div>
        </div>
      </Reveal>

      <footer className="mx-auto mt-12 max-w-[1180px] px-3">
        <div className="grid gap-8 border-t-2 border-dashed border-ink/20 pt-8 md:grid-cols-[1.2fr_1fr_auto] md:items-start">
          <div className="flex items-start gap-3">
            <Bunny className="w-12 shrink-0" mood="happy" waving />
            <div>
              <p className="font-display text-lg font-bold">{pastel.footer}</p>
              <p className="mt-1 text-sm text-ink-soft">
                © {new Date().getFullYear()} {site.name}. All rights reserved.
              </p>
            </div>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-sm font-semibold sm:grid-cols-3">
              {pastelNav.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="text-ink-soft underline-offset-4 hover:text-ink hover:underline">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-wrap items-center gap-2 md:justify-end">
            <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="btn-bounce grid size-10 place-items-center rounded-full border-2 border-ink bg-white">
              <GithubIcon className="size-4" />
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="btn-bounce grid size-10 place-items-center rounded-full border-2 border-ink bg-white">
              <LinkedinIcon className="size-4" />
            </a>
            <a href={`mailto:${site.email}`} aria-label="Email" className="btn-bounce grid size-10 place-items-center rounded-full border-2 border-ink bg-white">
              <Mail className="size-4" />
            </a>
            <a href="#home" aria-label="Back to top" className="btn-bounce grid size-10 place-items-center rounded-full border-2 border-ink bg-bubblegum">
              <ArrowUp className="size-4" />
            </a>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 pb-6 text-xs text-ink-soft md:justify-start">
          <span>Design mode</span>
          <ModeSwitch current="pastel" className="bg-white/70" />
        </div>
      </footer>
    </section>
  );
}
