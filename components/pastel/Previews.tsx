/**
 * Small animated illustrations of each project. They describe what the product
 * does — no invented numbers or metrics.
 */

const INK = "#40344F";

export function ProjectPreview({ id }: { id: string }) {
  switch (id) {
    case "foodverse":
      return <FoodPreview />;
    case "smartroute":
      return <RoutePreview />;
    case "careerflow":
      return <CareerPreview />;
    case "bondly":
      return <BondlyPreview />;
    case "industrialtwin":
      return <TwinPreview />;
    case "zolra":
      return <ZolraPreview />;
    default:
      return <DietPreview />;
  }
}

function RoutePreview() {
  const blocks = [
    [40, 30, 70, 46],
    [140, 30, 50, 70],
    [230, 30, 90, 40],
    [40, 110, 50, 60],
    [120, 130, 80, 40],
    [240, 100, 60, 70],
    [330, 90, 40, 80],
  ];
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden>
      <rect width="400" height="200" fill="#EEF6FF" />
      {blocks.map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx="10" fill="#fff" stroke={INK} strokeOpacity="0.25" />
      ))}
      {/* Disruption */}
      <g>
        <rect x="205" y="80" width="26" height="26" rx="7" fill="#F8DDE8" stroke="#D9668F" strokeWidth="1.5" />
        <path d="M212 87 l12 12 M224 87 l-12 12" stroke="#D9668F" strokeWidth="2" strokeLinecap="round" />
      </g>
      <path
        d="M25 185 V95 H105 V115 H110 V185 H220 V120 H310 V80 H385"
        pathLength={1}
        className="draw-path"
        fill="none"
        stroke="#5B8FD6"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="25" cy="185" r="7" fill="#fff" stroke="#5B8FD6" strokeWidth="3" />
      <g className="pulse-soft">
        <circle cx="385" cy="80" r="9" fill="#5B8FD6" />
        <circle cx="385" cy="80" r="3.5" fill="#fff" />
      </g>
      <text x="22" y="20" fontSize="11" fontWeight="700" fill={INK} opacity="0.55" fontFamily="ui-sans-serif">
        RL AGENT · REROUTING AROUND DISRUPTION
      </text>
    </svg>
  );
}

function CareerPreview() {
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden>
      <rect width="400" height="200" fill="#F3EEFF" />
      <g className="float-a">
        <rect x="50" y="26" width="150" height="160" rx="14" fill="#fff" stroke={INK} strokeOpacity="0.3" />
        <circle cx="78" cy="56" r="12" fill="#E9DFFF" />
        <rect x="98" y="48" width="80" height="7" rx="3.5" fill={INK} opacity="0.75" />
        <rect x="98" y="60" width="54" height="6" rx="3" fill={INK} opacity="0.25" />
        {[86, 102, 118, 134, 150].map((y, i) => (
          <rect key={y} x="68" y={y} width={i % 2 ? 96 : 116} height="6" rx="3" fill={INK} opacity="0.15" />
        ))}
      </g>
      <g transform="translate(290 80)">
        <circle r="44" fill="#fff" stroke="#E2D8FA" strokeWidth="10" />
        <circle r="44" fill="none" stroke="#8A6FD6" strokeWidth="10" strokeLinecap="round" pathLength={1} className="draw-path" transform="rotate(-90)" />
        <text y="5" textAnchor="middle" fontSize="13" fontWeight="700" fill={INK} fontFamily="ui-sans-serif">
          ATS
        </text>
      </g>
      {["Keywords", "Format", "Impact"].map((t, i) => (
        <g key={t} transform={`translate(236 ${148 + i * 0})`}>
          <rect x={i * 52} y="0" width="48" height="22" rx="11" fill="#fff" stroke="#8A6FD6" strokeOpacity="0.4" />
          <text x={i * 52 + 24} y="15" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={INK} fontFamily="ui-sans-serif">
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}

function BondlyPreview() {
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden>
      <rect width="400" height="200" fill="#FDEEF4" />
      <rect x="150" y="14" width="100" height="186" rx="22" fill="#fff" stroke={INK} strokeOpacity="0.35" strokeWidth="1.5" />
      <rect x="182" y="24" width="36" height="6" rx="3" fill={INK} opacity="0.15" />
      <g className="pulse-soft" transform="translate(200 82)">
        <path d="M0 22 s-26 -15 -26 -31 c0 -9 7 -15 14 -15 c5 0 9 3 12 7 c3 -4 7 -7 12 -7 c7 0 14 6 14 15 c0 16 -26 31 -26 31Z" fill="#F29BBB" stroke={INK} strokeWidth="1.5" />
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(166 ${128 + i * 20})`}>
          <circle cx="6" cy="6" r="6" fill={["#F8DDE8", "#E9DFFF", "#FFF2C6"][i]} stroke={INK} strokeOpacity="0.3" />
          <rect x="18" y="3" width={[52, 40, 58][i]} height="6" rx="3" fill={INK} opacity="0.2" />
        </g>
      ))}
      <g className="float-a">
        <rect x="40" y="50" width="86" height="40" rx="12" fill="#fff" stroke={INK} strokeOpacity="0.2" />
        <text x="83" y="75" textAnchor="middle" fontSize="11" fontWeight="700" fill="#B0466F" fontFamily="ui-sans-serif">
          Memories
        </text>
      </g>
      <g className="float-b">
        <rect x="276" y="110" width="94" height="40" rx="12" fill="#fff" stroke={INK} strokeOpacity="0.2" />
        <text x="323" y="135" textAnchor="middle" fontSize="11" fontWeight="700" fill="#B0466F" fontFamily="ui-sans-serif">
          Celebrations
        </text>
      </g>
    </svg>
  );
}

function TwinPreview() {
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full overflow-hidden" aria-hidden>
      <rect width="400" height="200" fill="#FFF8DF" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${40 + i * 58} 40)`}>
          <rect width="46" height="130" rx="8" fill="#fff" stroke={INK} strokeOpacity="0.35" />
          {[0, 1, 2, 3, 4, 5].map((r) => (
            <g key={r}>
              <rect x="7" y={10 + r * 19} width="32" height="12" rx="3" fill="#FFF2C6" />
              <circle cx="33" cy={16 + r * 19} r="2" fill={r === 2 && i === 1 ? "#D9668F" : "#4FB57E"} className={r === 2 && i === 1 ? "pulse-soft" : undefined} />
            </g>
          ))}
        </g>
      ))}
      <rect x="230" y="40" width="140" height="130" rx="14" fill="#fff" stroke={INK} strokeOpacity="0.25" />
      <text x="244" y="60" fontSize="10" fontWeight="700" fill={INK} opacity="0.55" fontFamily="ui-sans-serif">
        COOLING · SENSOR TWIN
      </text>
      <svg x="236" y="70" width="128" height="90" viewBox="0 0 128 90">
        <g className="wave-line">
          <path d="M0 50 q15 -30 30 0 t30 0 t30 0 t30 0 t30 0 t30 0" fill="none" stroke="#E0A526" strokeWidth="2.5" />
          <path d="M0 64 q15 -14 30 0 t30 0 t30 0 t30 0 t30 0 t30 0" fill="none" stroke="#8CC8FF" strokeWidth="2" />
        </g>
      </svg>
    </svg>
  );
}

function DietPreview() {
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden>
      <rect width="400" height="200" fill="#EAF8EF" />
      <g transform="translate(120 100)">
        <circle r="70" fill="#fff" stroke={INK} strokeOpacity="0.25" />
        <circle r="48" fill="none" stroke="#DDF3E5" strokeWidth="18" />
        <circle r="48" fill="none" stroke="#7FD3A2" strokeWidth="18" pathLength={1} className="draw-path" transform="rotate(-90)" />
        <text y="-2" textAnchor="middle" fontSize="12" fontWeight="700" fill={INK} fontFamily="ui-sans-serif">
          Daily
        </text>
        <text y="13" textAnchor="middle" fontSize="12" fontWeight="700" fill={INK} fontFamily="ui-sans-serif">
          target
        </text>
      </g>
      {["Breakfast", "Lunch", "Dinner"].map((m, i) => (
        <g key={m} transform={`translate(226 ${46 + i * 42})`} className={i === 1 ? "float-a" : undefined}>
          <rect width="140" height="32" rx="10" fill="#fff" stroke={INK} strokeOpacity="0.2" />
          <circle cx="16" cy="16" r="6" fill={["#FFF2C6", "#FBE4D6", "#E9DFFF"][i]} stroke={INK} strokeOpacity="0.3" />
          <text x="30" y="20" fontSize="11" fontWeight="600" fill={INK} fontFamily="ui-sans-serif">
            {m}
          </text>
          <rect x="92" y="13" width="36" height="6" rx="3" fill="#7FD3A2" opacity="0.7" />
        </g>
      ))}
    </svg>
  );
}

/** Weekly founder check-ins with one at-risk alert — what the cohort tools do, no real data. */
function ZolraPreview() {
  const rows = [
    { name: "Startup A", ok: true },
    { name: "Startup B", ok: false },
    { name: "Startup C", ok: true },
  ];
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden>
      <rect width="400" height="200" fill="#F1EDFF" />
      <text x="40" y="38" fontSize="12" fontWeight="700" fill={INK} fontFamily="ui-sans-serif">
        Weekly check-ins
      </text>
      {rows.map((r, i) => (
        <g key={r.name} transform={`translate(40 ${52 + i * 44})`} className={!r.ok ? "float-a" : undefined}>
          <rect width="220" height="34" rx="10" fill="#fff" stroke={r.ok ? INK : "#FF6FA5"} strokeOpacity={r.ok ? 0.2 : 0.9} strokeWidth={r.ok ? 1 : 2} />
          <circle cx="18" cy="17" r="7" fill={r.ok ? "#BCEFD9" : "#FFD3E2"} stroke={INK} strokeOpacity="0.3" />
          <text x="34" y="21" fontSize="11" fontWeight="600" fill={INK} fontFamily="ui-sans-serif">
            {r.name}
          </text>
          <text x="208" y="21" textAnchor="end" fontSize="10.5" fontWeight="700" fill={r.ok ? "#2F8F5B" : "#D6366F"} fontFamily="ui-sans-serif">
            {r.ok ? "On track" : "At risk"}
          </text>
        </g>
      ))}
      <g transform="translate(290 60)">
        <rect width="80" height="96" rx="14" fill="#fff" stroke={INK} strokeOpacity="0.2" />
        <text x="40" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fill={INK} fontFamily="ui-sans-serif">
          CSV import
        </text>
        {[0, 1, 2].map((i) => (
          <rect key={i} x="16" y={38 + i * 16} width="48" height="8" rx="4" fill="#DCCBFF" opacity={0.9 - i * 0.2} />
        ))}
      </g>
    </svg>
  );
}

function FoodPreview() {
  const agents = ["Taste", "Budget", "Nutrition", "Nearby"];
  return (
    <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden>
      <rect width="400" height="200" fill="#FFF3E8" />
      <text x="22" y="22" fontSize="11" fontWeight="700" fill={INK} opacity="0.55" fontFamily="ui-sans-serif">
        AGENTS · RAG · RANKED PICKS
      </text>
      {agents.map((a, i) => (
        <g key={a} transform={`translate(30 ${40 + i * 38})`}><g className={i % 2 ? "float-a" : undefined}>
          <rect width="92" height="28" rx="14" fill="#fff" stroke={INK} strokeOpacity="0.25" />
          <circle cx="16" cy="14" r="6" fill="#FFB27A" />
          <text x="28" y="18" fontSize="10.5" fontWeight="600" fill={INK} fontFamily="ui-sans-serif">{a}</text>
          <path d={`M92 14 C 130 14, 130 ${84 - i * 38}, 160 ${84 - i * 38}`} fill="none" stroke="#FF8A3D" strokeOpacity="0.6" strokeWidth="2" pathLength={1} className="draw-path" />
        </g></g>
      ))}
      <g transform="translate(190 96)">
        <circle r="26" fill="#FF8A3D" className="pulse-soft" />
        <text y="4" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff" fontFamily="ui-sans-serif">Plan</text>
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(250 ${46 + i * 44})`}>
          <rect width="120" height="34" rx="10" fill="#fff" stroke={INK} strokeOpacity={i === 0 ? 0.8 : 0.2} strokeWidth={i === 0 ? 2 : 1} />
          <rect x="12" y="10" width={70 - i * 14} height="6" rx="3" fill={INK} opacity="0.6" />
          <rect x="12" y="20" width="44" height="5" rx="2.5" fill="#FFB27A" />
          <text x="108" y="22" textAnchor="end" fontSize="10" fontWeight="700" fill="#A04A12" fontFamily="ui-sans-serif">#{i + 1}</text>
        </g>
      ))}
    </svg>
  );
}
