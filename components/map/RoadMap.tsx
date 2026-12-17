"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { LocateIcon, MinusIcon, PlusIcon } from "@/components/ui/icons";
import { toast } from "@/components/ui/Toaster";
import { ROAD, dist } from "@/lib/network";
import { ORDER, TYPES } from "@/lib/pinTypes";
import { SAMPLE_PINS } from "@/lib/pins";
import { AREAS } from "@/lib/places";
import { planRoutes, snapToRoad } from "@/lib/routing";
import { btnPrimary, btnSize } from "@/lib/styles";
import type { Pin, PinType, Point } from "@/lib/types";
import BaseMap from "./BaseMap";
import { Glyph, PinIconSvg } from "./Glyph";
import PinCard from "./PinCard";
import RoutePanel from "./RoutePanel";
import { useMapView } from "./useMapView";

const ALL_ON = Object.fromEntries(ORDER.map((t) => [t, true])) as Record<
  PinType,
  boolean
>;
const circle =
  "grid size-11 place-items-center rounded-full border border-line bg-raised text-ink shadow-[0_2px_8px_rgba(20,26,40,.1)]";

export default function RoadMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const { view, viewRef, size, set, go, stop, zoomAt, fitBox } =
    useMapView(mapRef);

  const [pins, setPins] = useState<Pin[]>(SAMPLE_PINS);
  const [visible, setVisible] = useState(ALL_ON);
  const [trip, setTrip] = useState({ from: "kilimani", to: "jkia" });
  const [pick, setPick] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [picking, setPicking] = useState<PinType | null>(null);
  const [dragging, setDragging] = useState(false);

  const routes = useMemo(
    () => planRoutes(pins, trip.from, trip.to),
    [pins, trip],
  );
  const route = routes[pick] ?? routes[0];
  const selectedPin = selected === null ? null : pins[selected];
  const { k, x: tx, y: ty } = view;
  const sx = (x: number) => x * k + tx;
  const sy = (y: number) => y * k + ty;

  const fitRoute = useCallback(() => {
    if (!routes.length) return fitBox(0, 0, 1900, 1300);
    const xs = routes.flatMap((r) => r.pts.map((p) => p[0]));
    const ys = routes.flatMap((r) => r.pts.map((p) => p[1]));
    fitBox(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys));
  }, [routes, fitBox]);

  // Frame the route on first layout and whenever the trip changes,
  // but not when a driver adds a report.
  const fitted = useRef("");
  useEffect(() => {
    const key = `${trip.from}>${trip.to}`;
    if (!size.w || fitted.current === key) return;
    fitted.current = key;
    fitRoute();
  }, [size.w, trip, fitRoute]);

  // Keep the card beside its pin, inside the map.
  useLayoutEffect(() => {
    const card = cardRef.current;
    if (!card || !selectedPin) return;
    const cw = card.offsetWidth,
      ch = card.offsetHeight;
    const px = selectedPin.x * k + tx,
      py = selectedPin.y * k + ty;
    let top = py - ch - 26;
    if (top < 60) top = py + 26;
    card.style.left = `${Math.max(10, Math.min(size.w - cw - 10, px - cw / 2))}px`;
    card.style.top = `${Math.max(10, Math.min(size.h - ch - 10, top))}px`;
  });

  const endPick = () => setPicking(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setSelected(null);
      setPicking(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const changeTrip = (from: string, to: string) => {
    setSelected(null);
    setPick(0);
    setTrip({ from, to });
  };

  const openFromList = (id: number) => {
    const p = pins[id];
    setSelected(id);
    const nk = Math.max(viewRef.current.k, 1.6);
    const cx = window.innerWidth >= 900 ? (420 + size.w) / 2 : size.w / 2;
    go({ k: nk, x: cx - p.x * nk, y: size.h * 0.62 - p.y * nk });
    if (window.innerWidth < 900)
      mapRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleLayer = (t: PinType) => {
    if (visible[t] && selectedPin?.type === t) setSelected(null);
    setVisible({ ...visible, [t]: !visible[t] });
  };

  const report = (x: number, y: number, type: PinType) => {
    const hit = snapToRoad(x, y);
    if (hit.d * viewRef.current.k > 90)
      return toast("Tap a little closer to a road.");
    const id = pins.length;
    setPins([
      ...pins,
      {
        id,
        type,
        rid: hit.rid,
        x: hit.x,
        y: hit.y,
        a: hit.a,
        b: hit.b,
        f: hit.f,
        st: "p",
        title: `${TYPES[type].one} on ${ROAD[hit.rid].name}`,
        desc: "Reported by you.",
        age: 0,
        seen: 1,
        feats: type === "washroom" ? [] : undefined,
        fee: "Fee not known yet",
        hrs: "Hours not known yet",
      },
    ]);
    setVisible({ ...visible, [type]: true });
    setPick(0);
    setSelected(id);
    endPick();
    toast("Reported. Nearby drivers will be asked to confirm.");
  };

  /* ---------- Pan, pinch and tap ---------- */
  const pointers = useRef(new Map<number, Point>());
  const moved = useRef(0);
  const pinch = useRef(0);
  const isUi = (t: EventTarget) => !!(t as Element).closest("[data-map-ui]");

  const onPointerDown = (e: React.PointerEvent) => {
    if (isUi(e.target)) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, [e.clientX, e.clientY]);
    moved.current = 0;
    stop();
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      pinch.current = dist(a, b);
    }
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const prev = pointers.current.get(e.pointerId);
    if (!prev) return;
    pointers.current.set(e.pointerId, [e.clientX, e.clientY]);
    if (pointers.current.size === 1) {
      const dx = e.clientX - prev[0],
        dy = e.clientY - prev[1];
      moved.current += Math.abs(dx) + Math.abs(dy);
      const v = viewRef.current;
      set({ k: v.k, x: v.x + dx, y: v.y + dy });
    } else if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      const d = dist(a, b);
      const r = e.currentTarget.getBoundingClientRect();
      zoomAt(
        d / pinch.current,
        (a[0] + b[0]) / 2 - r.left,
        (a[1] + b[1]) / 2 - r.top,
      );
      pinch.current = d;
      moved.current = 99;
    }
  };

  const onPointerEnd = (e: React.PointerEvent) => {
    if (!pointers.current.delete(e.pointerId)) return;
    setDragging(false);
    if (
      e.type === "pointercancel" ||
      pointers.current.size ||
      moved.current >= 6
    )
      return;
    const r = e.currentTarget.getBoundingClientRect();
    const v = viewRef.current;
    if (picking)
      report(
        (e.clientX - r.left - v.x) / v.k,
        (e.clientY - r.top - v.y) / v.k,
        picking,
      );
    else setSelected(null);
  };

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
        aria-label="Road map of Nairobi with road reports"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        className={`relative h-[64svh] min-h-[420px] touch-none select-none overflow-hidden bg-map-land map:h-[calc(100svh-64px)] map:max-h-[960px] map:min-h-[560px] [@media(max-height:500px)]:!h-[calc(100svh-120px)] [@media(max-height:500px)]:!min-h-0 ${picking ? "cursor-crosshair" : dragging ? "cursor-grabbing" : "cursor-grab"}`}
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
                  <g key={i}>
                    <path
                      d={path(r.pts)}
                      stroke="transparent"
                      strokeWidth="18"
                      className="cursor-pointer"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={() => setPick(i)}
                    />
                    <path
                      d={path(r.pts)}
                      stroke="#8790A6"
                      strokeWidth="4"
                      strokeDasharray="2 8"
                      pointerEvents="none"
                    />
                  </g>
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

          {pins.map(
            (p) =>
              visible[p.type] && (
                <g
                  key={p.id}
                  transform={`translate(${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)})`}
                  className="cursor-pointer"
                  onPointerDown={(e) => e.stopPropagation()}
                  onPointerUp={(e) => e.stopPropagation()}
                  onClick={() => setSelected(p.id)}
                >
                  <circle r="20" fill="transparent" />
                  <g
                    className={`transition-transform duration-200 ${p.id === selected ? "scale-[1.3]" : ""}`}
                  >
                    <Glyph type={p.type} pending={p.st === "p"} />
                  </g>
                </g>
              ),
          )}
        </svg>

        <div
          data-map-ui
          role="group"
          aria-label="Map layers"
          className="absolute left-3.5 right-3.5 top-3.5 z-[3] flex gap-2 overflow-x-auto p-0.5 [scrollbar-width:none] map:left-[416px]"
        >
          {ORDER.map((t) => (
            <button
              key={t}
              aria-pressed={visible[t]}
              onClick={() => toggleLayer(t)}
              className="inline-flex h-9 shrink-0 items-center gap-2 rounded-full border border-line bg-raised pl-2 pr-3.5 text-[13px] font-semibold shadow-[0_2px_8px_rgba(20,26,40,.08)] aria-[pressed=false]:opacity-55 aria-[pressed=false]:shadow-none aria-[pressed=false]:[&_svg]:grayscale"
            >
              <PinIconSvg type={t} size={22} />
              {TYPES[t].name}{" "}
              <b className="font-bold opacity-60 tabular-nums">
                {pins.filter((p) => p.type === t).length}
              </b>
            </button>
          ))}
        </div>

        <div
          data-map-ui
          className="absolute bottom-[88px] right-3.5 z-[3] flex flex-col gap-2"
        >
          <button
            className={circle}
            aria-label="Zoom in"
            onClick={() => zoomAt(1.4, size.w / 2, size.h / 2)}
          >
            <PlusIcon className="size-5" />
          </button>
          <button
            className={circle}
            aria-label="Zoom out"
            onClick={() => zoomAt(1 / 1.4, size.w / 2, size.h / 2)}
          >
            <MinusIcon className="size-5" />
          </button>
          <button
            className={circle}
            aria-label="Show whole route"
            onClick={fitRoute}
          >
            <LocateIcon className="size-5" />
          </button>
        </div>

        <button
          data-map-ui
          onClick={() => {
            setSelected(null);
            setPicking("pothole");
          }}
          className={`${btnPrimary} ${btnSize.md} absolute bottom-6 right-3.5 z-[3] shadow-[0_10px_24px_-8px_rgba(0,105,90,.55)]`}
        >
          <PlusIcon className="size-[18px]" />
          Report on the road
        </button>

        <UpdatedStamp />

        {picking && (
          <div
            data-map-ui
            className="absolute bottom-6 left-1/2 z-[4] w-[min(560px,calc(100%-28px))] -translate-x-1/2 cursor-auto rounded-lg bg-navy-700 p-3.5 text-paper shadow-[0_18px_40px_-12px_rgba(20,26,40,.5)]"
          >
            <p className="mb-2.5 text-sm font-semibold">
              Tap the map where you saw it.{" "}
              <span className="font-medium opacity-65">
                We&apos;ll snap it to the nearest road.
              </span>
            </p>
            <div className="flex gap-2 overflow-x-auto [scrollbar-width:none]">
              {ORDER.filter((t) => t !== "scout").map((t) => (
                <button
                  key={t}
                  aria-pressed={picking === t}
                  onClick={() => setPicking(t)}
                  className="inline-flex h-9 shrink-0 items-center gap-2 rounded-full border border-paper/20 bg-paper/8 pl-2 pr-3.5 text-[13px] font-semibold aria-pressed:border-teal-500 aria-pressed:bg-teal-500 aria-pressed:text-navy-900"
                >
                  <PinIconSvg type={t} size={22} />
                  {TYPES[t].one}
                </button>
              ))}
            </div>
            <button
              onClick={endPick}
              className="mt-2.5 py-2 text-[13px] font-semibold opacity-75"
            >
              Cancel
            </button>
          </div>
        )}

        {selectedPin && (
          <PinCard
            key={selectedPin.id}
            ref={cardRef}
            pin={selectedPin}
            onClose={() => setSelected(null)}
            onSeen={() =>
              setPins(
                pins.map((p) =>
                  p.id === selectedPin.id ? { ...p, seen: p.seen + 1 } : p,
                ),
              )
            }
          />
        )}
      </div>

      <RoutePanel
        from={trip.from}
        to={trip.to}
        onTrip={changeTrip}
        routes={routes}
        pick={route ? routes.indexOf(route) : 0}
        onPick={setPick}
        visible={visible}
        onPin={openFromList}
      />
    </main>
  );
}

function UpdatedStamp() {
  const [s, setS] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setS((n) => (n + 1) % 30), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="absolute bottom-3 left-3.5 z-[2] rounded-full bg-map-land/80 px-[9px] py-[3px] text-[11.5px] text-map-label map:left-[416px]">
      {s < 2 ? "Updated just now" : `Updated ${s}s ago`}
    </span>
  );
}
