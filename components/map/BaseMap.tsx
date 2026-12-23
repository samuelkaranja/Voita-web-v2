import { memo } from "react";
import { NODES, ROADS, type Road, type RoadClass } from "@/lib/network";
import type { Point } from "@/lib/types";

// Seeded, so server and client draw identical streets and buildings.
function seeded(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

const GREENS: Point[][] = [
  [
    [760, 1205],
    [1000, 1115],
    [1250, 965],
    [1500, 1056],
    [1745, 1146],
    [1760, 1600],
    [760, 1600],
  ],
  [
    [980, 120],
    [1080, 60],
    [1105, 160],
    [1094, 320],
    [1000, 330],
    [940, 240],
  ],
  [
    [862, 600],
    [922, 590],
    [932, 640],
    [872, 652],
  ],
  [
    [190, 1000],
    [420, 975],
    [520, 1060],
    [300, 1130],
    [150, 1062],
  ],
];

const { minor, buildings } = (() => {
  const rnd = seeded(7);
  let minor = "";
  const zones = [
    [480, 360, 820, 520],
    [440, 600, 760, 760],
    [620, 780, 900, 900],
    [960, 580, 1200, 720],
    [1150, 760, 1450, 900],
    [1300, 640, 1700, 860],
    [1550, 150, 1850, 330],
    [1100, 980, 1250, 1080],
    [300, 1180, 600, 1300],
    [1200, 380, 1450, 560],
  ];
  for (const [x0, y0, x1, y1] of zones) {
    for (let x = x0; x < x1; x += 38 + rnd() * 30)
      minor += `M${x.toFixed(0)} ${y0}L${(x + rnd() * 24 - 12).toFixed(0)} ${y1}`;
    for (let y = y0; y < y1; y += 34 + rnd() * 30)
      minor += `M${x0} ${y.toFixed(0)}L${x1} ${(y + rnd() * 20 - 10).toFixed(0)}`;
  }
  const buildings: { x: string; y: string; w: string; h: string }[] = [];
  for (const [x0, y0, x1, y1, n] of [
    [960, 610, 1180, 700, 30],
    [480, 380, 800, 500, 26],
    [1180, 780, 1440, 890, 28],
    [880, 760, 1000, 850, 14],
    [1330, 670, 1680, 840, 30],
  ]) {
    for (let k = 0; k < n; k++) {
      const w = 10 + rnd() * 22,
        h = 8 + rnd() * 18;
      buildings.push({
        x: (x0 + rnd() * (x1 - x0)).toFixed(0),
        y: (y0 + rnd() * (y1 - y0)).toFixed(0),
        w: w.toFixed(0),
        h: h.toFixed(0),
      });
    }
  }
  return { minor, buildings };
})();

const line = (pts: Point[]) => "M" + pts.map((q) => q.join(" ")).join("L");
const points = (r: Road) => r.n.map((k) => NODES[k]);
const CLASSES: RoadClass[] = ["C", "B", "A"];
const PATHS = CLASSES.map((c) => ({
  c,
  d: ROADS.filter((r) => r.c === c)
    .map((r) => line(points(r)))
    .join(""),
}));
const WIDTHS: Record<RoadClass, [number, number]> = {
  A: [13, 9],
  B: [10, 6.5],
  C: [6.5, 4],
};
const LABEL_OFFSET: Record<string, string> = { mombasa: "72%", bypass: "22%" };

/** Static geography. Only re-renders when the zoom level changes. */
function BaseMap({ k }: { k: number }) {
  const s = Math.max(0.55, Math.min(1.9, Math.sqrt(k)));
  return (
    <>
      <rect x="-600" y="-500" width="3300" height="2500" fill="var(--m-land)" />
      {GREENS.map((g, i) => (
        <path key={i} d={`${line(g)}Z`} fill="var(--m-green)" />
      ))}
      <path
        d="M-600 610 C200 590 500 640 900 650 S1400 700 1700 760 S2300 840 2700 850"
        stroke="var(--m-water)"
        strokeWidth="10"
        fill="none"
      />
      <ellipse cx="640" cy="1000" rx="44" ry="22" fill="var(--m-water)" />
      <path
        d={minor}
        stroke="var(--m-minor)"
        strokeWidth={2.6 * s}
        fill="none"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        opacity={k < 0.55 ? 0 : 1}
      />
      <g fill="var(--m-bldg)">
        {buildings.map((b, i) => (
          <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx="2.5" />
        ))}
      </g>
      {(["var(--m-edge)", "var(--m-road)"] as const).map((stroke, layer) => (
        <g
          key={stroke}
          stroke={stroke}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {PATHS.map(({ c, d }) => (
            <path
              key={c}
              d={d}
              strokeWidth={WIDTHS[c][layer] * s}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>
      ))}
      <defs>
        {ROADS.map((r) => {
          const p = points(r);
          // keep labels reading left to right
          return (
            <path
              key={r.id}
              id={`rp-${r.id}`}
              d={line(p[0][0] > p[p.length - 1][0] ? [...p].reverse() : p)}
            />
          );
        })}
      </defs>
      <g
        fontSize={11.5 / k}
        strokeWidth={3 / k}
        display={k < 0.5 ? "none" : undefined}
      >
        {ROADS.filter((r) => r.c !== "C").map((r) => (
          <text key={r.id} className="rlab" dy="4">
            <textPath
              href={`#rp-${r.id}`}
              startOffset={LABEL_OFFSET[r.id] ?? "34%"}
            >
              {r.name}
            </textPath>
          </text>
        ))}
      </g>
    </>
  );
}

export default memo(BaseMap);
