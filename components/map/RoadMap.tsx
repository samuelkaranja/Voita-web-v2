"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { STATIC_TYPES } from "@/lib/pinTypes";
import { SAMPLE_PINS } from "@/lib/pins";
import { AREAS } from "@/lib/places";
import { planRoutes } from "@/lib/routing";
import type { Pin, Point } from "@/lib/types";
import BaseMap from "./BaseMap";
import { Glyph } from "./Glyph";
import RoutePanel from "./RoutePanel";

/** Fixed framing of the routes, leaving room for the panel on wide screens. */
function fit(w: number, h: number, pts: Point[]) {
  const xs = pts.map((p) => p[0]),
    ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs),
    x1 = Math.max(...xs),
    y0 = Math.min(...ys),
    y1 = Math.max(...ys);
  const left = w >= 900 ? 420 : 32,
    right = 40,
    top = 56,
    bottom = 48;
  const k = Math.max(
    0.1,
    Math.min(
      3,
      Math.min(
        (w - left - right) / Math.max(60, x1 - x0),
        (h - top - bottom) / Math.max(60, y1 - y0),
      ),
    ),
  );
  return {
    k,
    x: left + (w - left - right - (x1 - x0) * k) / 2 - x0 * k,
    y: top + (h - top - bottom - (y1 - y0) * k) / 2 - y0 * k,
  };
}

/**
 * A fixed picture of the selected trip. It takes no touch, wheel or drag input,
 * so the page scrolls normally when a finger or cursor is over it.
 */
export default function RoadMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [pins, setPins] = useState<Pin[]>(SAMPLE_PINS);
  const [trip, setTrip] = useState({ from: "kilimani", to: "jkia" });
  const [pick, setPick] = useState(0);

  useEffect(() => {
    const el = mapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() =>
      setSize({ w: el.clientWidth, h: el.clientHeight }),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const routes = useMemo(
    () => planRoutes(pins, trip.from, trip.to),
    [pins, trip],
  );
  const route = routes[pick] ?? routes[0];
  const shown =
    route?.list.filter((o) => STATIC_TYPES.includes(o.p.type)) ?? [];

  const allPts = routes.length
    ? routes.flatMap((r) => r.pts)
    : ([
        [0, 0],
        [1900, 1300],
      ] as Point[]);
  const {
    k,
    x: tx,
    y: ty,
  } = useMemo(() => fit(size.w, size.h, allPts), [size, routes]); // eslint-disable-line react-hooks/exhaustive-deps
  const sx = (x: number) => x * k + tx;
  const sy = (y: number) => y * k + ty;
  const path = (pts: Point[]) =>
    pts
      .map(
        ([x, y], i) =>
          `${i ? "L" : "M"}${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`,
      )
      .join("");
  const start = route?.pts[0];
  const end = route?.pts[route.pts.length - 1];

  return (
    <main id="map" className="relative grid grid-cols-[minmax(0,1fr)]">
      <div
        ref={mapRef}
        role="img"
        aria-label="Map of the selected route with its speed cameras, speed bumps and potholes numbered"
        className="pointer-events-none relative h-[56svh] min-h-[380px] select-none overflow-hidden bg-map-land map:h-[calc(100svh-64px)] map:max-h-[960px] map:min-h-[560px]"
      >
        {/* hidden until measured, to avoid a jump on first paint */}
        <svg
          aria-hidden="true"
          className={`absolute inset-0 block size-full ${size.w ? "" : "invisible"}`}
        >
          <g transform={`matrix(${k},0,0,${k},${tx},${ty})`}>
            <BaseMap k={k} />
          </g>

          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {routes.map(
              (r, i) =>
                r !== route && (
                  <path
                    key={i}
                    d={path(r.pts)}
                    stroke="#8790A6"
                    strokeWidth="4"
                    strokeDasharray="2 8"
                  />
                ),
            )}
            {route && (
              <>
                <path
                  d={path(route.pts)}
                  stroke="#F8F5EE"
                  strokeOpacity=".6"
                  strokeWidth="9"
                />
                <path d={path(route.pts)} stroke="#00967D" strokeWidth="5" />
              </>
            )}
          </g>
          {start && (
            <g transform={`translate(${sx(start[0])},${sy(start[1])})`}>
              <circle r="17" fill="#00C9A4" opacity=".24" />
              <circle
                r="7.5"
                fill="#28324B"
                stroke="#F8F5EE"
                strokeWidth="2.5"
              />
            </g>
          )}
          {end && (
            <g transform={`translate(${sx(end[0])},${sy(end[1])})`}>
              <path
                d="M0 4 C-13 -8 -13 -26 0 -26 C13 -26 13 -8 0 4 Z"
                fill="#28324B"
                stroke="#F8F5EE"
                strokeWidth="2"
              />
              <rect
                x="-4.5"
                y="-19.5"
                width="9"
                height="9"
                rx="2.5"
                fill="#00C9A4"
              />
            </g>
          )}

          {AREAS.map(
            ([name, x, y, kind]) =>
              (kind || k > 0.7) && (
                <text
                  key={name}
                  x={sx(x)}
                  y={sy(y)}
                  className={`alab ${kind === 1 ? "alab-big" : ""} ${kind === 2 ? "alab-park" : ""}`}
                >
                  {name}
                </text>
              ),
          )}

          {/* numbers match the cards in the panel */}
          {shown.map(({ p }, i) => (
            <g
              key={p.id}
              data-route-pin
              transform={`translate(${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)})`}
            >
              <Glyph type={p.type} pending={p.st === "p"} />
              <g transform="translate(11,-12)">
                <circle
                  r="8.5"
                  fill="#141A28"
                  stroke="#F8F5EE"
                  strokeWidth="1.5"
                />
                <text
                  textAnchor="middle"
                  dy="3.6"
                  fontSize="10"
                  fontWeight="800"
                  fill="#F8F5EE"
                  stroke="none"
                  style={{ paintOrder: "normal" }}
                >
                  {i + 1}
                </text>
              </g>
            </g>
          ))}
        </svg>
      </div>

      <RoutePanel
        from={trip.from}
        to={trip.to}
        routes={routes}
        pick={route ? routes.indexOf(route) : 0}
        onPick={setPick}
        onTrip={(from, to) => {
          setPick(0);
          setTrip({ from, to });
        }}
        onSeen={(id) =>
          setPins((all) =>
            all.map((p) => (p.id === id ? { ...p, seen: p.seen + 1 } : p)),
          )
        }
      />
    </main>
  );
}
