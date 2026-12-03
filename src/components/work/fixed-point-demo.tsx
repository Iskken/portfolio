"use client";

import { useId, useMemo, useState } from "react";

// Illustration only: rounds a smooth curve onto a signed fixed-point grid.
const W = 640;
const H = 300;
const PAD = { l: 44, r: 12, t: 12, b: 28 };
const Y_MAX = 2.2;
const N = 400;

const curve = (x: number) => 1.6 * Math.sin(Math.PI * x) + 0.25 * Math.sin(3.4 * Math.PI * x);

function format(total: number, frac: number) {
  const step = 2 ** -frac;
  const max = 2 ** (total - frac - 1) - step;
  const min = -(2 ** (total - frac - 1));
  return { step, min, max };
}

const sx = (x: number) => PAD.l + ((x + 1) / 2) * (W - PAD.l - PAD.r);
const sy = (y: number) => PAD.t + ((Y_MAX - y) / (2 * Y_MAX)) * (H - PAD.t - PAD.b);

export function FixedPointDemo() {
  const [total, setTotal] = useState(6);
  const [frac, setFrac] = useState(2);
  const id = useId();
  const f = Math.min(frac, total - 1);
  const { step, min, max } = format(total, f);

  const { floatPath, quantPath, mse, clipped } = useMemo(() => {
    let fp = "";
    let qp = "";
    let err = 0;
    let clip = 0;
    let prevQ = NaN;
    for (let i = 0; i <= N; i++) {
      const x = -1 + (2 * i) / N;
      const y = curve(x);
      const r = Math.round(y / step) * step;
      const q = Math.min(max, Math.max(min, r));
      if (r !== q) clip++;
      err += (q - y) ** 2;
      fp += `${i ? "L" : "M"}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`;
      // draw the quantized output as a true staircase
      qp += i === 0 ? `M${sx(x).toFixed(1)},${sy(q).toFixed(1)}` : q !== prevQ ? `L${sx(x).toFixed(1)},${sy(prevQ).toFixed(1)}L${sx(x).toFixed(1)},${sy(q).toFixed(1)}` : `L${sx(x).toFixed(1)},${sy(q).toFixed(1)}`;
      prevQ = q;
    }
    return { floatPath: fp, quantPath: qp, mse: err / (N + 1), clipped: clip / (N + 1) };
  }, [step, min, max]);

  const levels: number[] = [];
  if (step >= 0.125) for (let v = Math.ceil(-Y_MAX / step) * step; v <= Y_MAX; v += step) levels.push(v);

  return (
    <div className="rounded-2xl border border-line bg-card p-4 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-display text-lg font-bold">
          Format <span className="text-orange tabular-nums">{total}/{f}</span>
        </p>
        <p className="font-mono text-xs text-ink-soft">Illustration of rounding, not experimental data</p>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 h-auto w-full" role="img" aria-labelledby={`${id}-desc`}>
        <desc id={`${id}-desc`}>
          A smooth curve and its fixed-point version in format {total}/{f}: step {step}, range {min} to {max}.
        </desc>
        {/* clipped zones */}
        {max < Y_MAX ? <rect x={PAD.l} y={sy(Y_MAX)} width={W - PAD.l - PAD.r} height={sy(max) - sy(Y_MAX)} fill="var(--color-red)" opacity="0.08" /> : null}
        {min > -Y_MAX ? <rect x={PAD.l} y={sy(min)} width={W - PAD.l - PAD.r} height={sy(-Y_MAX) - sy(min)} fill="var(--color-red)" opacity="0.08" /> : null}
        {/* grid levels */}
        {levels.map((v) => (
          <line key={v} x1={PAD.l} x2={W - PAD.r} y1={sy(v)} y2={sy(v)} stroke="var(--color-line)" strokeWidth="1" />
        ))}
        {[-2, -1, 0, 1, 2].map((v) => (
          <text key={v} x={PAD.l - 8} y={sy(v) + 4} textAnchor="end" fontSize="11" fill="var(--color-ink-soft)" fontFamily="var(--font-mono)">
            {v}
          </text>
        ))}
        <line x1={PAD.l} x2={W - PAD.r} y1={sy(0)} y2={sy(0)} stroke="var(--color-ink-soft)" strokeWidth="0.75" opacity="0.5" />
        <path d={floatPath} fill="none" stroke="var(--color-ink-soft)" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d={quantPath} fill="none" stroke="var(--color-orange)" strokeWidth="2.5" strokeLinejoin="round" />
        <g fontSize="11" fontFamily="var(--font-mono)">
          <line x1={W - 190} x2={W - 170} y1={H - 10} y2={H - 10} stroke="var(--color-ink-soft)" strokeDasharray="4 4" strokeWidth="1.5" />
          <text x={W - 165} y={H - 6} fill="var(--color-ink-soft)">float</text>
          <line x1={W - 120} x2={W - 100} y1={H - 10} y2={H - 10} stroke="var(--color-orange)" strokeWidth="2.5" />
          <text x={W - 95} y={H - 6} fill="var(--color-ink-soft)">fixed-point</text>
        </g>
      </svg>

      <div className="mt-4 grid gap-5 sm:grid-cols-2">
        <label className="space-y-2" htmlFor={`${id}-total`}>
          <span className="flex justify-between text-sm font-medium">
            Total bits <span className="font-mono tabular-nums">{total}</span>
          </span>
          <input
            id={`${id}-total`}
            type="range"
            min={3}
            max={12}
            value={total}
            onChange={(e) => setTotal(Number(e.target.value))}
            className="w-full accent-orange"
          />
        </label>
        <label className="space-y-2" htmlFor={`${id}-frac`}>
          <span className="flex justify-between text-sm font-medium">
            Fractional bits <span className="font-mono tabular-nums">{f}</span>
          </span>
          <input
            id={`${id}-frac`}
            type="range"
            min={0}
            max={total - 1}
            value={f}
            onChange={(e) => setFrac(Number(e.target.value))}
            className="w-full accent-orange"
          />
        </label>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-line pt-4 font-mono text-sm sm:grid-cols-4" aria-live="polite">
        <div>
          <dt className="text-xs uppercase tracking-[0.1em] text-ink-soft">Step</dt>
          <dd className="tabular-nums">{step}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.1em] text-ink-soft">Range</dt>
          <dd className="tabular-nums">
            {min} … {max}
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.1em] text-ink-soft">Clipped</dt>
          <dd className={`tabular-nums ${clipped > 0 ? "text-red" : ""}`}>{(clipped * 100).toFixed(0)}%</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.1em] text-ink-soft">Error (MSE)</dt>
          <dd className="tabular-nums">{mse < 0.0001 ? mse.toExponential(1) : mse.toFixed(4)}</dd>
        </div>
      </dl>
    </div>
  );
}
