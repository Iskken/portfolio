// Robust lead–lag links from the Echoes of Longevity paper (significant under both AIC- and BIC-selected VAR orders).
const NODES = {
  PubMed: { x: 110, y: 70 },
  News: { x: 530, y: 70 },
  Reddit: { x: 110, y: 330 },
  YouTube: { x: 530, y: 330 },
} as const;

type Platform = keyof typeof NODES;

const LINKS: {
  from: Platform;
  to: Platform;
  topics: string;
  lag: string;
  label: { x: number; y: number; anchor: "start" | "middle" | "end" };
}[] = [
  { from: "PubMed", to: "News", topics: "Exercise · Mitochondria", lag: "12-week lead", label: { x: 320, y: 100, anchor: "middle" } },
  { from: "YouTube", to: "News", topics: "Cardiovascular disease", lag: "8–12-week lead", label: { x: 516, y: 195, anchor: "end" } },
  { from: "PubMed", to: "YouTube", topics: "Mitochondria · Obesity", lag: "12-week lead", label: { x: 250, y: 250, anchor: "middle" } },
  { from: "Reddit", to: "YouTube", topics: "Epigenetics", lag: "6–10-week lead", label: { x: 320, y: 362, anchor: "middle" } },
];

const R = 46;

function edge(from: Platform, to: Platform) {
  const a = NODES[from];
  const b = NODES[to];
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  return { x1: a.x + ux * R, y1: a.y + uy * R, x2: b.x - ux * (R + 6), y2: b.y - uy * (R + 6) };
}

export function LeadLagMap() {
  return (
    <div className="rounded-2xl border border-line bg-card p-4 sm:p-6">
      <svg viewBox="0 0 640 400" className="hidden h-auto w-full sm:block" role="img" aria-labelledby="leadlag-title">
        <title id="leadlag-title">
          Lead–lag links between platforms: PubMed leads News and YouTube, YouTube leads News, Reddit leads YouTube.
        </title>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--color-orange)" />
          </marker>
        </defs>
        {LINKS.map((l) => {
          const e = edge(l.from, l.to);
          return <line key={l.from + l.to} {...e} stroke="var(--color-orange)" strokeWidth="2.5" markerEnd="url(#arrow)" />;
        })}
        {LINKS.map((l) => (
          <g key={`t-${l.from}${l.to}`} textAnchor={l.label.anchor}>
            <text x={l.label.x} y={l.label.y} fontSize="14" fontWeight="600" fill="var(--color-ink)">
              {l.topics}
            </text>
            <text x={l.label.x} y={l.label.y + 17} fontSize="12" fill="var(--color-ink-soft)" fontFamily="var(--font-mono)">
              {l.lag}
            </text>
          </g>
        ))}
        {(Object.keys(NODES) as Platform[]).map((p) => (
          <g key={p}>
            <circle cx={NODES[p].x} cy={NODES[p].y} r={R} fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="1.5" />
            <text x={NODES[p].x} y={NODES[p].y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--color-ink)">
              {p}
            </text>
          </g>
        ))}
      </svg>

      <ul className="space-y-3 sm:hidden">
        {LINKS.map((l) => (
          <li key={l.from + l.to} className="border-b border-line pb-3 last:border-0 last:pb-0">
            <p className="font-semibold">
              {l.from} <span className="text-orange">→</span> {l.to}
            </p>
            <p className="text-sm text-ink-soft">
              {l.topics} · {l.lag}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
