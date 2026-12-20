import { Reveal } from "./Reveal";

type Props = {
  index: string;
  label: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  id?: string;
};

/** Editorial section opener: numbered mono label, rule, large display title. */
export function SectionHeader({ index, label, title, lede, id }: Props) {
  return (
    <header className="mb-14 md:mb-20">
      <Reveal>
        <SectionLabel index={index} label={label} />
      </Reveal>
      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
        <Reveal delay={0.05} className="lg:col-span-8">
          <h2
            id={id}
            className="text-balance text-[clamp(2.4rem,6vw,5.2rem)] font-medium leading-[0.98] tracking-[-0.035em] text-fg"
          >
            {title}
          </h2>
        </Reveal>
        {lede ? (
          <Reveal delay={0.12} className="lg:col-span-4">
            <p className="text-pretty text-base leading-relaxed text-muted md:text-lg">{lede}</p>
          </Reveal>
        ) : null}
      </div>
    </header>
  );
}

export function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
      <span className="text-accent-soft">{index}</span>
      <span className="h-px w-10 bg-line-strong" aria-hidden />
      <span>{label}</span>
    </div>
  );
}
