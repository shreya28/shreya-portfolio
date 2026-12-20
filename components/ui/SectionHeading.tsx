import { Reveal } from "./Reveal";

type Props = {
  index: string;
  label: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  id?: string;
};

/** Section opener: mono index + label, oversized display heading, optional subtitle. */
export function SectionHeading({ index, label, title, subtitle, id }: Props) {
  return (
    <header className="mb-14 md:mb-20">
      <Reveal>
        <SectionLabel index={index} label={label} />
      </Reveal>
      <div className="mt-7 grid gap-6 lg:grid-cols-12 lg:items-end">
        <Reveal delay={0.05} className="lg:col-span-8">
          <h2
            id={id}
            className="text-balance text-[clamp(2.4rem,5.6vw,4.9rem)] font-medium leading-[0.98] tracking-[-0.04em] text-fg"
          >
            {title}
          </h2>
        </Reveal>
        {subtitle ? (
          <Reveal delay={0.12} className="lg:col-span-4">
            <p className="text-pretty text-base leading-relaxed text-muted md:text-[17px]">{subtitle}</p>
          </Reveal>
        ) : null}
      </div>
    </header>
  );
}

export function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
      <span className="text-cyan">{index}</span>
      <span className="h-px w-8 bg-gradient-to-r from-cyan/70 to-violet/50" aria-hidden />
      <span>{label}</span>
    </div>
  );
}
