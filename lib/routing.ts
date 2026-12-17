import { NODES, ROAD, ROADS, dist, type RoadClass } from "./network";
import { TYPES } from "./pinTypes";
import type { Pin, Point } from "./types";

const KM = 0.0125; // km per map unit
const SPEED: Record<RoadClass, number> = { A: 46, B: 32, C: 22 };

interface Edge { to: string; l: number; c: RoadClass; rid: string }
export interface Route { km: number; min: number; via: string; pts: Point[]; list: { p: Pin; d: number }[] }

const adj: Record<string, Edge[]> = {};
for (const r of ROADS) {
  for (let i = 0; i < r.n.length - 1; i++) {
    const a = r.n[i], b = r.n[i + 1], l = dist(NODES[a], NODES[b]);
    (adj[a] ??= []).push({ to: b, l, c: r.c, rid: r.id });
    (adj[b] ??= []).push({ to: a, l, c: r.c, rid: r.id });
  }
}

const key = (a: string, b: string) => (a < b ? `${a}|${b}` : `${b}|${a}`);
const onEdge = (pins: Pin[], a: string, b: string) => pins.filter((p) => key(p.a, p.b) === key(a, b));

function dijkstra(pins: Pin[], s: string, t: string, penalised?: Set<string>) {
  const cost = (e: Edge, from: string) => {
    let w = e.l * (e.c === "C" ? 1.8 : e.c === "B" ? 1.3 : 1);
    for (const p of onEdge(pins, from, e.to)) {
      // Mombasa Road's closure is a single lane, so it only adds delay.
      w += p.type === "closure" && p.rid !== "mombasa" ? 2000 : TYPES[p.type].delay * 30;
    }
    return w * (penalised?.has(key(from, e.to)) ? 2.6 : 1);
  };
  const D: Record<string, number> = { [s]: 0 };
  const P: Record<string, { from: string; e: Edge }> = {};
  const done = new Set<string>();
  for (;;) {
    let u: string | null = null, best = Infinity;
    for (const k in D) if (!done.has(k) && D[k] < best) { best = D[k]; u = k; }
    if (u === null || u === t) break;
    done.add(u);
    for (const e of adj[u] ?? []) {
      const w = D[u] + cost(e, u);
      if (w < (D[e.to] ?? Infinity)) { D[e.to] = w; P[e.to] = { from: u, e }; }
    }
  }
  if (!(t in P)) return null;
  const path = [t], edges: Edge[] = [];
  for (let c = t; c !== s; c = P[c].from) { edges.unshift(P[c].e); path.unshift(P[c].from); }
  return { path, edges };
}

function describe(pins: Pin[], { path, edges }: { path: string[]; edges: Edge[] }): Route {
  let length = 0, min = 0;
  const lengthByRoad: Record<string, number> = {};
  const list: Route["list"] = [];
  edges.forEach((e, i) => {
    const a = path[i];
    for (const p of onEdge(pins, a, path[i + 1])) {
      list.push({ p, d: (length + (p.a === a ? p.f : 1 - p.f) * e.l) * KM });
    }
    length += e.l;
    min += ((e.l * KM) / SPEED[e.c]) * 60;
    if (e.c !== "C") lengthByRoad[e.rid] = (lengthByRoad[e.rid] ?? 0) + e.l;
  });
  list.sort((x, y) => x.d - y.d);
  for (const o of list) min += TYPES[o.p.type].delay;
  const longest = Object.entries(lengthByRoad).sort((x, y) => y[1] - x[1])[0];
  return { km: length * KM, min: Math.round(min), list, via: longest ? ROAD[longest[0]].name : "local roads", pts: path.map((k) => NODES[k]) };
}

/** Up to two routes, fastest first. */
export function planRoutes(pins: Pin[], s: string, t: string): Route[] {
  if (s === t) return [];
  const first = dijkstra(pins, s, t);
  if (!first) return [];
  const routes = [describe(pins, first)];
  const used = new Set(first.edges.map((_, i) => key(first.path[i], first.path[i + 1])));
  const second = dijkstra(pins, s, t, used);
  if (second && second.path.join() !== first.path.join()) routes.push(describe(pins, second));
  return routes.sort((a, b) => a.min - b.min);
}

/** Closest point on any road to (x, y), used to snap a new report. */
export function snapToRoad(x: number, y: number) {
  let best = { d: Infinity, x: 0, y: 0, a: "", b: "", f: 0, rid: "" };
  for (const r of ROADS) {
    for (let i = 0; i < r.n.length - 1; i++) {
      const a = NODES[r.n[i]], b = NODES[r.n[i + 1]];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const f = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy)));
      const px = a[0] + dx * f, py = a[1] + dy * f, d = Math.hypot(x - px, y - py);
      if (d < best.d) best = { d, x: px, y: py, a: r.n[i], b: r.n[i + 1], f, rid: r.id };
    }
  }
  return best;
}
