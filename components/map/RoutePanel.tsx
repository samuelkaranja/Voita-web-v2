"use client";

import { useRef, useState } from "react";
import { SwapIcon } from "@/components/ui/icons";
import { PLACES } from "@/lib/places";
import { ROAD } from "@/lib/network";
import { ORDER, TYPES } from "@/lib/pinTypes";
import type { Route } from "@/lib/routing";
import { sample } from "@/lib/styles";
import type { Pin, PinType } from "@/lib/types";
import { PinIconSvg } from "./Glyph";

// Reports shown below 900px before "Show all" is pressed.
const PREVIEW = 3;

interface Props {
  from: string;
  to: string;
  onTrip: (from: string, to: string) => void;
  routes: Route[];
  pick: number;
  onPick: (i: number) => void;
  visible: Record<PinType, boolean>;
  onPin: (id: number) => void;
}

function subtitle(p: Pin) {
  if (p.type === "scout")
    return p.free ? "Scout · available now" : "Scout · on a visit";
  if (p.type === "garage")
    return p.st === "v" ? "Verified by Voita" : "Awaiting verification";
  return p.st === "v" ? "Confirmed" : "Reported · not yet confirmed";
}

export default function RoutePanel({
  from,
  to,
  onTrip,
  routes,
  pick,
  onPick,
  visible,
  onPin,
}: Props) {
  const fastest = Math.min(...routes.map((r) => r.min));
  const list = routes[pick]?.list.filter((o) => visible[o.p.type]) ?? [];

  // Expansion belongs to one trip and route, so changing either closes the list.
  const listKey = `${from}>${to}>${pick}`;
  const [expandedKey, setExpandedKey] = useState("");
  const expanded = expandedKey === listKey;
  const headingRef = useRef<HTMLHeadingElement>(null);

  const toggleList = () => {
    setExpandedKey(expanded ? "" : listKey);
    // Collapsing from the bottom would otherwise leave the reader far down the page.
    if (expanded)
      requestAnimationFrame(() =>
        headingRef.current?.scrollIntoView({ block: "nearest" }),
      );
  };

  const field = (
    id: string,
    label: string,
    value: string,
    onChange: (v: string) => void,
    dot: string,
  ) => (
    <div className="flex items-center gap-2.5 rounded-md border border-line bg-base px-3">
      <i className={`size-2.5 shrink-0 ${dot}`} />
      <label
        htmlFor={id}
        className="w-[34px] shrink-0 text-xs font-semibold text-muted"
      >
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-[46px] flex-1 appearance-none border-0 bg-transparent text-base font-semibold text-ink"
      >
        {PLACES.map(([k, n]) => (
          <option key={k} value={k} className="bg-raised">
            {n}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <aside className="border-b border-line bg-raised px-5 pb-[26px] pt-[22px] map:absolute map:left-4 map:top-16 map:z-[4] map:max-h-[calc(100%-88px)] map:w-96 map:overflow-auto map:rounded-xl map:border map:shadow-[0_18px_44px_-18px_rgba(20,26,40,.4)]">
      <h1 className="max-w-[14ch] text-[clamp(30px,3.2vw,34px)]">
        Know the road before you&apos;re on it.
      </h1>
      <p className="mt-2.5 text-[14.5px] text-muted">
        Potholes, floods, bumps, speed cameras, women-friendly washrooms,
        trusted garages and Scouts nearby, reported by drivers and checked by
        Voita.
      </p>

      <div className="mt-[18px] grid grid-cols-[minmax(0,1fr)_44px] items-center gap-2">
        <div className="flex flex-col gap-2">
          {field(
            "from",
            "From",
            from,
            (v) => onTrip(v, to),
            "rounded-full bg-navy-700 shadow-[0_0_0_4px_rgba(0,201,164,.25)]",
          )}
          {field(
            "to",
            "To",
            to,
            (v) => onTrip(from, v),
            "rounded-[3px] bg-teal-600",
          )}
        </div>
        <button
          onClick={() => onTrip(to, from)}
          aria-label="Swap start and destination"
          className="grid size-11 place-items-center rounded-full border border-line bg-raised shadow-[0_2px_8px_rgba(20,26,40,.1)]"
        >
          <SwapIcon className="size-5" />
        </button>
      </div>

      <div className="mt-3.5 grid gap-2">
        {routes.length === 0 && (
          <p className="text-[14.5px] text-muted">
            Pick two different places to see a route.
          </p>
        )}
        {routes.map((r, i) => {
          const counts = ORDER.map(
            (t) =>
              [
                t,
                visible[t] ? r.list.filter((o) => o.p.type === t).length : 0,
              ] as const,
          ).filter(([, n]) => n);
          const hazards = counts.reduce(
            (s, [t, n]) => s + (TYPES[t].hz ? n : 0),
            0,
          );
          const isFastest = r.min === fastest && routes.length > 1;
          return (
            <button
              key={i}
              onClick={() => onPick(i)}
              aria-pressed={i === pick}
              className="grid gap-1.5 rounded-md border-[1.5px] border-line bg-base px-3.5 py-3 text-left aria-pressed:border-teal-600 aria-pressed:bg-[light-dark(#e9fbf7,rgba(0,201,164,.08))]"
            >
              <span className="flex items-baseline justify-between gap-2.5">
                <span className="text-[22px] font-extrabold leading-none tracking-[-0.03em] tabular-nums">
                  {r.min}
                  <small className="ml-0.5 text-[60%] font-bold opacity-55">
                    min
                  </small>
                </span>
                <span className="text-[13px] text-muted">
                  {r.km.toFixed(1)} km · via {r.via}
                </span>
              </span>
              <span className="flex flex-wrap gap-2.5 text-[12.5px] font-semibold">
                {counts.length === 0 && <span>No reports on this route</span>}
                {counts.map(([t, n]) => (
                  <span key={t} className="inline-flex items-center gap-1">
                    <PinIconSvg type={t} size={16} />
                    {n}
                  </span>
                ))}
              </span>
              <span
                className={`text-[11.5px] font-bold ${isFastest ? "text-ver" : "text-muted"}`}
              >
                {isFastest
                  ? "Fastest, including delays from reports"
                  : `${hazards} hazard${hazards === 1 ? "" : "s"} on this route`}
              </span>
            </button>
          );
        })}
      </div>

      <h2
        ref={headingRef}
        className="scroll-mt-20 mb-2 mt-[22px] flex items-baseline justify-between text-[15px] tracking-[-0.01em]"
      >
        On this route
        {routes.length > 0 && (
          <span className="text-[12.5px] font-semibold tracking-normal text-muted">
            {list.length} report{list.length === 1 ? "" : "s"}
          </span>
        )}
      </h2>
      <ol id="route-reports">
        {list.map(({ p, d }, i) => (
          <li
            key={p.id}
            className={
              !expanded && i >= PREVIEW ? "hidden map:list-item" : undefined
            }
          >
            <button
              onClick={() => onPin(p.id)}
              className="grid w-full grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-2.5 border-t border-line px-0.5 py-2.5 text-left hover:bg-sunk"
            >
              <PinIconSvg type={p.type} pending={p.st === "p"} />
              <span>
                <span className="block text-[13.5px] font-semibold leading-[1.3]">
                  {p.title}
                </span>
                <span className="mt-px block text-xs text-muted">
                  {subtitle(p)} · {ROAD[p.rid].name}
                </span>
              </span>
              <span className="text-[12.5px] font-bold text-muted tabular-nums">
                {d.toFixed(1)} km
              </span>
            </button>
          </li>
        ))}
      </ol>
      {list.length > PREVIEW && (
        <button
          onClick={toggleList}
          aria-expanded={expanded}
          aria-controls="route-reports"
          className="flex h-11 w-full items-center justify-center gap-1.5 rounded-full border border-line bg-base text-sm font-semibold map:hidden"
        >
          {expanded ? "Show fewer" : `Show all ${list.length} reports`}
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className={`size-4 ${expanded ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      )}
      <p className={sample}>
        Sample reports for illustration. The map is schematic, not to scale.
      </p>
    </aside>
  );
}
