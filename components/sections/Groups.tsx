"use client";

import { useEffect, useState } from "react";
import { CarIcon, CheckIcon, PeopleIcon, PinIcon } from "@/components/ui/icons";
import { toast } from "@/components/ui/Toaster";
import { GROUPS, type Group } from "@/lib/groups";
import { TYPES } from "@/lib/pinTypes";
import { SAMPLE_PINS } from "@/lib/pins";
import {
  btnSecondary,
  btnSize,
  eyebrow,
  h2,
  lead,
  sample,
  wrap,
} from "@/lib/styles";

const FILTERS = ["All", "Car", "Area", "General", "Joined"];
const STORE = "voita-groups";
const KIND = {
  Area: { Icon: PinIcon, tone: "bg-pen-bg text-pen" },
  Car: { Icon: CarIcon, tone: "bg-ver-bg text-ver" },
  General: { Icon: PeopleIcon, tone: "bg-tint text-ink" },
};

const count = (f: (p: (typeof SAMPLE_PINS)[number]) => unknown) =>
  SAMPLE_PINS.filter(f).length;
const LIVE: Record<NonNullable<Group["tie"]>, string> = {
  area: `${count((p) => ["ngong", "argwings", "kileleshwa", "gichuru"].includes(p.rid) && TYPES[p.type].hz)} live hazards in this area right now`,
  thika: `${count((p) => p.rid === "thika" && p.type !== "scout")} live reports on Thika Highway right now`,
  washroom: `${count((p) => p.type === "washroom")} women-friendly washrooms mapped by members`,
};

const levels = [
  [
    "Contributor",
    "You've added a report, a mechanic or a facility, and other drivers can see it.",
  ],
  [
    "Trusted contributor",
    "Your reports keep being confirmed by Scouts. They show first in your groups.",
  ],
  [
    "Local expert",
    "You know an area or a make better than most. Members can ask you directly.",
  ],
];

export default function Groups() {
  const [filter, setFilter] = useState("All");
  const [joined, setJoined] = useState<string[]>([]);

  useEffect(() => {
    try {
      setJoined(JSON.parse(localStorage.getItem(STORE) || "[]"));
    } catch {}
  }, []);

  const toggle = (g: Group) => {
    const leaving = joined.includes(g.id);
    const next = leaving
      ? joined.filter((id) => id !== g.id)
      : [...joined, g.id];
    setJoined(next);
    try {
      localStorage.setItem(STORE, JSON.stringify(next));
    } catch {}
    toast(
      leaving
        ? `Left ${g.name}.`
        : `Joined ${g.name}. Open the app to read the group.`,
    );
  };

  const list = GROUPS.filter(
    (g) =>
      filter === "All" ||
      (filter === "Joined" ? joined.includes(g.id) : g.kind === filter),
  );

  return (
    <section id="groups" className="py-22">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className={eyebrow}>Groups</p>
            <h2 className={h2}>Drivers talking to drivers.</h2>
            <p className={lead}>
              Join a group for your car, your area, or everyone at once. A
              Subaru group answers a Subaru question faster than any search
              result, and an area group knows which potholes appeared this
              morning.
            </p>
          </div>
          <button
            className={`${btnSecondary} ${btnSize.md}`}
            onClick={() =>
              toast(
                "Groups are started in the app. Pick a car, an area, or a topic.",
              )
            }
          >
            Start a group
          </button>
        </div>

        <div
          role="group"
          aria-label="Filter groups"
          className="mt-9 flex flex-wrap gap-2"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              aria-pressed={f === filter}
              onClick={() => setFilter(f)}
              className="h-11 rounded-full border border-line bg-raised px-[18px] text-sm font-semibold aria-pressed:border-inv aria-pressed:bg-inv aria-pressed:text-on-inv"
            >
              {f}
              {f === "Joined" && joined.length ? ` · ${joined.length}` : ""}
            </button>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-3">
          {list.length === 0 && (
            <p className={lead}>
              You haven&apos;t joined a group yet. Start with your car or your
              area.
            </p>
          )}
          {list.map((g) => {
            const { Icon, tone } = KIND[g.kind];
            return (
              <div
                key={g.id}
                className="grid grid-cols-[46px_minmax(0,1fr)_auto] items-start gap-3.5 rounded-lg border border-line bg-raised p-[18px]"
              >
                <span
                  className={`grid size-[46px] place-items-center rounded-md ${tone}`}
                >
                  <Icon className="size-[22px]" />
                </span>
                <div>
                  <h3 className="text-[17px] leading-tight tracking-[-0.015em]">
                    {g.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{g.desc}</p>
                  {g.tie && (
                    <p className="mt-2.5 text-[12.5px] font-semibold">
                      {LIVE[g.tie]}
                    </p>
                  )}
                  <p className="mt-2.5 flex items-center gap-[7px] text-[12.5px] text-muted tabular-nums">
                    <i className="size-[7px] rounded-full bg-ver" />
                    {g.members} members · active {g.last}
                  </p>
                </div>
                {joined.includes(g.id) ? (
                  <button
                    onClick={() => toggle(g)}
                    aria-label={`Leave ${g.name}`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ver-bg px-3.5 text-[13px] font-semibold text-ver"
                  >
                    <CheckIcon className="size-[15px]" />
                    Joined
                  </button>
                ) : (
                  <button
                    onClick={() => toggle(g)}
                    className={`${btnSecondary} ${btnSize.sm}`}
                  >
                    Join
                  </button>
                )}
              </div>
            );
          })}
        </div>
        <p className={sample}>Sample groups and member counts.</p>

        <div className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] overflow-hidden rounded-xl bg-navy-700 text-cream">
          <div className="border-r border-cream/12 px-[22px] py-6">
            <h3 className="text-[22px] tracking-[-0.02em]">
              Standing is earned by accuracy, not volume.
            </h3>
            <p className="mt-2 text-sm text-cream/82">
              Every report, mechanic and facility you add carries your name and
              your level, so members know whose word they&apos;re taking.
            </p>
          </div>
          {levels.map(([title, text], level) => (
            <div
              key={title}
              className="border-r border-cream/12 px-[22px] py-6 last:border-r-0"
            >
              <div className="mb-4 flex gap-[5px]">
                {[0, 1, 2].map((i) => (
                  <i
                    key={i}
                    className={`h-1.5 w-[26px] rounded-full ${i <= level ? "bg-teal-500" : "bg-cream/18"}`}
                  />
                ))}
              </div>
              <h3 className="text-[19px] tracking-[-0.02em]">{title}</h3>
              <p className="mt-2 text-sm text-cream/70">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
