import { Bunny } from "./Bunny";

/** First-visit splash. Pure CSS: fades itself out, skipped on repeat views and for reduced motion. */
export function Loader() {
  return (
    <div aria-hidden className="loader fixed inset-0 z-[100] grid place-items-center bg-cream">
      <div className="flex flex-col items-center gap-3">
        <Bunny className="w-24" mood="excited" />
        <p className="font-display text-lg font-semibold">Waking Mochi up…</p>
      </div>
    </div>
  );
}
