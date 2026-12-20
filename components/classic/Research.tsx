import { SectionHeader } from "./ui/SectionHeader";
import { Reveal } from "./ui/Reveal";
import { Serif } from "./ui/Serif";
import { research } from "@/content/classic";

const steps = [
  { k: "01", role: "Road network", name: "SUMO + OpenStreetMap" },
  { k: "02", role: "Generative traffic", name: "GAN / diffusion scenarios" },
  { k: "03", role: "RL agent", name: "Learns the routing policy" },
  { k: "04", role: "Reward", name: "Feedback on route quality" },
  { k: "05", role: "Output", name: "Real-time route · dashboard" },
];

const monoStyle = { fontFamily: "var(--font-geist-mono)", letterSpacing: "0.16em" } as const;

/** Conceptual pipeline of the proposed approach — illustrative, not results. */
function Pipeline() {
  const bw = 300;
  const bh = 64;
  const x = 20;
  const gap = 34;
  const y = (i: number) => 16 + i * (bh + gap);
  const H = y(steps.length - 1) + bh + 16;
  const loopX = x + bw + 56;
  const midY = (y(2) + y(3)) / 2 + bh / 2;
  return (
    <svg viewBox={`0 0 420 ${H}`} className="mx-auto h-auto w-full max-w-[440px]" role="img" aria-labelledby="pipeline-title">
      <title id="pipeline-title">
        Conceptual pipeline: a SUMO and OpenStreetMap road network, with traffic simulated by GANs and diffusion models, trains a
        reinforcement-learning agent; reward on route quality feeds back into the agent; the output is a real-time route shown on a dashboard.
      </title>
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#8FB0FF" />
        </marker>
        <marker id="arrow-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#4FD8FF" />
        </marker>
      </defs>
      {steps.slice(0, -1).map((_, i) => (
        <line
          key={i}
          x1={x + bw / 2}
          y1={y(i) + bh}
          x2={x + bw / 2}
          y2={y(i + 1) - 3}
          stroke="#8FB0FF"
          strokeOpacity="0.6"
          className="anim-dash"
          markerEnd="url(#arrow)"
        />
      ))}
      <path
        d={`M ${x + bw} ${y(3) + bh / 2} H ${loopX} V ${y(2) + bh / 2} H ${x + bw + 4}`}
        fill="none"
        stroke="#4FD8FF"
        strokeOpacity="0.8"
        className="anim-dash"
        markerEnd="url(#arrow-c)"
      />
      <text
        x={loopX + 16}
        y={midY}
        fontSize="10"
        fill="#4FD8FF"
        style={monoStyle}
        textAnchor="middle"
        transform={`rotate(90 ${loopX + 16} ${midY})`}
      >
        REWARD
      </text>
      {steps.map((s, i) => {
        const last = i === steps.length - 1;
        return (
          <g key={s.k}>
            <rect
              x={x}
              y={y(i)}
              width={bw}
              height={bh}
              rx="14"
              fill={last ? "rgba(79,216,255,0.08)" : "#0e1116"}
              stroke={last ? "rgba(79,216,255,0.6)" : "rgba(255,255,255,0.12)"}
            />
            <text x={x + 18} y={y(i) + 25} fontSize="10" fill="#6b7280" style={monoStyle}>
              {s.k} · {s.role.toUpperCase()}
            </text>
            <text x={x + 18} y={y(i) + 47} fontSize="15" fill="#eceef2" style={{ fontFamily: "var(--font-geist-sans)" }}>
              {s.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function Research() {
  const [first, ...rest] = research.title.split(" ");
  const meta = [
    { k: "Programme", v: research.program },
    { k: "Supervisor", v: research.supervisor },
  ];
  return (
    <section id="research" aria-labelledby="research-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          id="research-title"
          index="05"
          label="Research"
          title={
            <>
              {first} <Serif className="text-accent-soft">{rest.join(" ")}</Serif>
            </>
          }
          lede={research.subtitle}
        />

        <Reveal>
          <article className="overflow-hidden rounded-[28px] border border-line bg-ink-900/60">
            <dl className="grid border-b border-line sm:grid-cols-3">
              {meta.map((m) => (
                <div key={m.k} className="border-b border-line p-6 sm:border-b-0 sm:border-r md:px-8">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-subtle">{m.k}</dt>
                  <dd className="mt-2 text-[15px] text-fg/90">{m.v}</dd>
                </div>
              ))}
              <div className="p-6 md:px-8">
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-subtle">Publication status</dt>
                <dd className="mt-2 flex items-start gap-2 text-[15px] text-fg/90">
                  <span className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-[#FFB454]" aria-hidden />
                  {research.status}
                </dd>
              </div>
            </dl>

            <div className="grid lg:grid-cols-12">
              <div className="space-y-12 p-6 sm:p-10 lg:col-span-7 lg:border-r lg:border-line">
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-soft">Problem statement</h3>
                  <p className="mt-4 text-pretty font-serif text-[clamp(1.45rem,2.4vw,1.9rem)] leading-[1.3] text-fg/95">
                    {research.problem}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-soft">Proposed approach</h3>
                  <p className="mt-4 text-pretty text-[17px] leading-relaxed text-muted">{research.approach}</p>
                </div>
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-soft">Research objectives</h3>
                  <ol className="mt-5 divide-y divide-line border-y border-line">
                    {research.objectives.map((o, i) => (
                      <li key={o} className="flex gap-5 py-4 text-[15px] leading-relaxed text-fg/85">
                        <span className="pt-0.5 font-mono text-[11px] text-subtle">{String(i + 1).padStart(2, "0")}</span>
                        {o}
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-soft">Methods</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {research.methods.map((m) => (
                      <li key={m} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-fg/80">
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <figure className="flex flex-col justify-center border-t border-line bg-[radial-gradient(60%_50%_at_50%_45%,rgba(79,216,255,0.07),transparent)] p-6 sm:p-10 lg:col-span-5 lg:border-t-0">
                <Pipeline />
                <figcaption className="mt-6 text-center font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
                  Fig. 1 — Conceptual overview of the approach
                </figcaption>
              </figure>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
