import { Reveal } from "@/components/ui/Reveal";
import { Star } from "./Decor";

/**
 * Section heading. On desktop it reserves an empty "stage" on the right: Mochi
 * stands at its bottom-right corner and her speech bubble uses the rest, so
 * her words never sit on top of page text.
 */
export function Heading({
  id,
  kicker,
  title,
  intro,
  starColor = "#FFD84D",
}: {
  id: string;
  kicker: string;
  title: React.ReactNode;
  intro?: string;
  starColor?: string;
}) {
  return (
    <div className="mb-12 flex items-end justify-between gap-6 md:mb-14">
      <Reveal className="max-w-[38rem]">
        <p className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-3 py-1 text-[12.5px] font-bold uppercase tracking-[0.12em]">
          <Star className="size-4" color={starColor} /> {kicker}
        </p>
        <h2 id={`${id}-title`} className="mt-5 text-balance font-display text-[clamp(2.1rem,4.4vw,3.4rem)] font-bold leading-[1.04] tracking-[-0.015em]">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-[54ch] text-pretty text-[17px] leading-relaxed text-ink-soft">{intro}</p>}
      </Reveal>
      <div data-mochi-spot={id} aria-hidden className="hidden h-[200px] w-[300px] shrink-0 lg:block xl:w-[340px]" />
    </div>
  );
}
