import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { site } from "@/lib/site";

export const alt = `${site.name} | ML engineer making neural networks small enough for robots & chips`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const C = {
  paper: "#f7f4ef",
  card: "#fffdf8",
  ink: "#24211e",
  inkSoft: "#6b6359",
  line: "#e2d9cd",
  orange: "#ee6a1f",
  red: "#c9382a",
};

// A smooth curve and its quantized staircase: a nod to the quantization research.
function curves() {
  const W = 360;
  const H = 220;
  const f = (t: number) => 0.8 * Math.sin(Math.PI * 1.6 * t - 0.6) + 0.15 * Math.sin(Math.PI * 5 * t);
  const sy = (v: number) => H / 2 - v * (H / 2.2);
  const step = 0.25;
  let smooth = "";
  let stairs = "";
  let prev = NaN;
  const N = 240;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const x = (t * W).toFixed(1);
    const v = f(t);
    const q = Math.round(v / step) * step;
    smooth += `${i ? "L" : "M"}${x},${sy(v).toFixed(1)}`;
    stairs += i === 0 ? `M${x},${sy(q).toFixed(1)}` : q !== prev ? `L${x},${sy(prev).toFixed(1)}L${x},${sy(q).toFixed(1)}` : `L${x},${sy(q).toFixed(1)}`;
    prev = q;
  }
  return { W, H, smooth, stairs };
}

export default async function Image() {
  const dir = join(process.cwd(), "src/assets/fonts");
  const [archivoBold, archivoMedium, plexMono] = await Promise.all([
    readFile(join(dir, "archivo-800.woff")),
    readFile(join(dir, "archivo-500.woff")),
    readFile(join(dir, "ibm-plex-mono-500.woff")),
  ]);
  const { W, H, smooth, stairs } = curves();
  const domain = new URL(site.url).hostname.replace(/^www\./, "");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: C.paper,
          padding: "64px 72px 56px",
          fontFamily: "Archivo",
          color: C.ink,
          position: "relative",
        }}
      >
        {/* ceiling rail, as on the site */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 10, background: C.orange, display: "flex" }} />

        {/* quantization motif */}
        <div
          style={{
            position: "absolute",
            right: 64,
            top: 120,
            display: "flex",
            padding: 20,
            background: C.card,
            border: `2px solid ${C.line}`,
            borderRadius: 20,
          }}
        >
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
            <path d={smooth} fill="none" stroke={C.inkSoft} strokeWidth={2.5} strokeDasharray="6 6" />
            <path d={stairs} fill="none" stroke={C.orange} strokeWidth={5} strokeLinejoin="round" />
          </svg>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 650 }}>
          <div
            style={{
              display: "flex",
              fontFamily: "Plex Mono",
              fontSize: 22,
              letterSpacing: 2.5,
              color: C.orange,
              textTransform: "uppercase",
            }}
          >
            Quantization · TinyML · Edge AI
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 26,
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -1.2,
            }}
          >
            <div style={{ display: "flex" }}>ML engineer making</div>
            <div style={{ display: "flex" }}>neural networks</div>
            <div style={{ display: "flex", whiteSpace: "nowrap" }}>
              <span style={{ color: C.orange }}>small enough</span>&nbsp;for
            </div>
            <div style={{ display: "flex" }}>robots &amp; chips.</div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg width={44} height={53} viewBox="0 0 28 34">
              <circle cx="14" cy="2.6" r="1.6" fill={C.red} />
              <path
                d="M14 4.2 C 9.5 6.5 5.6 15 5.2 26 L 22.8 26 C 22.4 15 18.5 6.5 14 4.2 Z"
                fill={C.card}
                stroke={C.ink}
                strokeWidth={1.3}
                strokeLinejoin="round"
              />
              <path
                d="M14 4.6 L 14 26 M9.8 9.5 Q 8.6 18 8.8 26 M18.2 9.5 Q 19.4 18 19.2 26"
                fill="none"
                stroke={C.ink}
                strokeWidth={0.7}
                opacity={0.75}
              />
              <path
                d="M14 24.5 v-3.2 c0 -2.4 -3.4 -2.6 -3.4 -0.4 c0 1.3 1.6 1.4 1.7 0.4 M14 21.3 c0 -2.4 3.4 -2.6 3.4 -0.4 c0 1.3 -1.6 1.4 -1.7 0.4"
                fill="none"
                stroke={C.ink}
                strokeWidth={0.9}
                strokeLinecap="round"
              />
              <path
                d="M3.4 25.4 L 13.2 25.4 L 12.6 31.6 L 4.2 31.6 Z M14.8 25.4 L 24.6 25.4 L 23.8 31.6 L 15.4 31.6 Z"
                fill={C.ink}
              />
            </svg>
            <div style={{ display: "flex", fontSize: 34, fontWeight: 800 }}>{site.name}</div>
          </div>
          <div style={{ display: "flex", fontFamily: "Plex Mono", fontSize: 24, color: C.inkSoft }}>{domain}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo", data: archivoBold, weight: 800, style: "normal" },
        { name: "Archivo", data: archivoMedium, weight: 500, style: "normal" },
        { name: "Plex Mono", data: plexMono, weight: 500, style: "normal" },
      ],
    },
  );
}
