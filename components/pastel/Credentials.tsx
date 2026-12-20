import { Award, ExternalLink, Users } from "lucide-react";
import type { Activity, Certification } from "@/content/site";

/** Certifications and leadership, as two journal-style lists under the collectible cards. */
export function Credentials({ certifications, leadership }: { certifications: Certification[]; leadership: Activity[] }) {
  return (
    <div className="mt-14 grid gap-6 lg:grid-cols-2">
      <div className="rounded-[28px] border-2 border-ink bg-white p-6 shadow-[5px_5px_0_var(--ink)] md:p-7">
        <h3 className="flex items-center gap-2 font-display text-2xl font-bold">
          <Award className="size-6 text-violet" aria-hidden /> Certifications
        </h3>
        <ul className="mt-5 divide-y divide-ink/10">
          {certifications.map((c) => (
            <li key={c.name} className="flex items-start justify-between gap-4 py-3">
              <div className="min-w-0">
                <p className="text-[15px] font-semibold leading-snug">
                  {c.href ? (
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1 hover:text-violet">
                      {c.name}
                      <ExternalLink className="mt-1 size-3.5 shrink-0" aria-label="(opens credential)" />
                    </a>
                  ) : (
                    c.name
                  )}
                </p>
                <p className="mt-0.5 text-[13px] text-ink-soft">{c.issuer}</p>
              </div>
              <span className="shrink-0 rounded-full bg-lavender px-2.5 py-1 text-[11.5px] font-bold">{c.date}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-[28px] border-2 border-ink bg-mint p-6 shadow-[5px_5px_0_var(--ink)] md:p-7">
        <h3 className="flex items-center gap-2 font-display text-2xl font-bold">
          <Users className="size-6" aria-hidden /> Leadership &amp; activities
        </h3>
        <ul className="mt-5 space-y-4">
          {leadership.map((a) => (
            <li key={a.role + a.organization} className="rounded-2xl border-[1.5px] border-ink/70 bg-white/70 p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <p className="text-[15px] font-bold leading-snug">{a.role}</p>
                {a.period && <p className="text-[12px] font-semibold text-ink-soft">{a.period}</p>}
              </div>
              <p className="text-[13.5px] text-ink-soft">{a.organization}</p>
              {a.detail && <p className="mt-1.5 text-[14px] leading-relaxed">{a.detail}</p>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
