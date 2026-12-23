"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";

export interface View {
  k: number;
  x: number;
  y: number;
}

/** Zoom and animated movement for the map. Panning and pinching live in RoadMap. */
export function useMapView(ref: RefObject<HTMLDivElement | null>) {
  const [view, setView] = useState<View>({ k: 1, x: 0, y: 0 });
  const [size, setSize] = useState({ w: 0, h: 0 });
  const viewRef = useRef(view);
  const frame = useRef(0);

  const set = useCallback((v: View) => {
    viewRef.current = v;
    setView(v);
  }, []);

  const stop = useCallback(() => cancelAnimationFrame(frame.current), []);

  const go = useCallback(
    (to: View, animate = true) => {
      stop();
      if (!animate || matchMedia("(prefers-reduced-motion: reduce)").matches)
        return set(to);
      const from = viewRef.current;
      const t0 = performance.now();
      const step = (now: number) => {
        const u = Math.min(1, Math.max(0, (now - t0) / 450));
        const e = u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2;
        const mix = (a: number, b: number) => a + (b - a) * e;
        set({
          k: mix(from.k, to.k),
          x: mix(from.x, to.x),
          y: mix(from.y, to.y),
        });
        if (u < 1) frame.current = requestAnimationFrame(step);
      };
      frame.current = requestAnimationFrame(step);
    },
    [set, stop],
  );

  const zoomAt = useCallback(
    (factor: number, cx: number, cy: number) => {
      const v = viewRef.current;
      const k = Math.max(0.3, Math.min(5, v.k * factor));
      const r = k / v.k;
      set({ k, x: cx - (cx - v.x) * r, y: cy - (cy - v.y) * r });
    },
    [set],
  );

  /** Frame a box of map coordinates, leaving room for the panel and controls. */
  const fitBox = useCallback(
    (x0: number, y0: number, x1: number, y1: number) => {
      const el = ref.current;
      if (!el) return;
      const w = el.clientWidth,
        h = el.clientHeight;
      const wide = w >= 900 && window.innerWidth >= 900;
      const left = wide ? 420 : 24,
        top = wide ? 120 : 70,
        right = 70,
        bottom = wide ? 60 : 90;
      const k = Math.max(
        0.32,
        Math.min(
          3,
          Math.min(
            (w - left - right) / Math.max(60, x1 - x0),
            (h - top - bottom) / Math.max(60, y1 - y0),
          ),
        ),
      );
      go({
        k,
        x: left + (w - left - right - (x1 - x0) * k) / 2 - x0 * k,
        y: top + (h - top - bottom - (y1 - y0) * k) / 2 - y0 * k,
      });
    },
    [go, ref],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() =>
      setSize({ w: el.clientWidth, h: el.clientHeight }),
    );
    ro.observe(el);
    const wheel = (e: WheelEvent) => {
      if ((e.target as Element).closest("[data-map-ui]")) return;
      e.preventDefault();
      stop();
      const r = el.getBoundingClientRect();
      zoomAt(
        Math.exp(-e.deltaY * 0.0018),
        e.clientX - r.left,
        e.clientY - r.top,
      );
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      ro.disconnect();
      el.removeEventListener("wheel", wheel);
      stop();
    };
  }, [ref, zoomAt, stop]);

  return { view, viewRef, size, set, go, stop, zoomAt, fitBox };
}
