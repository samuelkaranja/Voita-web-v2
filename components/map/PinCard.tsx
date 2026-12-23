"use client";

import type { Ref } from "react";
import { PendingStamp, VerifiedStamp } from "@/components/ui/icons";
import { toast } from "@/components/ui/Toaster";
import { ROAD } from "@/lib/network";
import { TYPES } from "@/lib/pinTypes";
import { btnPrimary, btnSecondary, btnSize } from "@/lib/styles";
import type { Pin } from "@/lib/types";

const ago = (m: number) =>
  m < 1
    ? "just now"
    : m < 60
      ? `${Math.round(m)} min ago`
      : m < 1440
        ? `${Math.round(m / 60)} h ago`
        : `${Math.round(m / 1440)} days ago`;
const drivers = (n: number) => `${n} driver${n === 1 ? "" : "s"}`;

function StatusChip({
  ok,
  children,
}: {
  ok: boolean;
  children: React.ReactNode;
}) {
  const Stamp = ok ? VerifiedStamp : PendingStamp;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full py-1 pl-[5px] pr-2.5 text-xs font-semibold ${ok ? "bg-ver-bg text-ver" : "bg-pen-bg text-pen"}`}
    >
      <Stamp className="size-4" />
      {children}
    </span>
  );
}

interface Props {
  pin: Pin;
  ref?: Ref<HTMLDivElement>;
  /** Giving a number makes this an always-open card in a list, with no close button. */
  index?: number;
  km?: number;
  onClose: () => void;
  onSeen: () => void;
}

export default function PinCard({
  pin: p,
  ref,
  index,
  km,
  onClose,
  onSeen,
}: Props) {
  const inline = index !== undefined;
  const ok = p.st === "v";
  const road = ROAD[p.rid].name;
  const desc = "mt-2 text-sm";
  const meta = "mt-2 text-[12.5px] text-muted";

  let kicker: string = TYPES[p.type].one;
  let body: React.ReactNode;
  let actions: [string, () => void][];

  if (p.type === "scout") {
    kicker = `Scout · No. ${p.no}`;
    body = (
      <>
        <StatusChip ok>Verified by Voita</StatusChip>
        <p className={desc}>{p.does}</p>
        <p className={desc}>★ {p.rating}</p>
        <p className={meta}>
          {p.free
            ? `Available now · about ${p.eta} min away`
            : "On a visit · free in about 30 min"}
        </p>
      </>
    );
    actions = [
      [
        "Request a Scout",
        () =>
          toast(
            "Requests open in the app. Price and Scout are fixed before you confirm.",
          ),
      ],
      [
        "Check their ID",
        () =>
          toast(
            `Scan the QR on ${p.title}'s ID card. It opens their live profile.`,
          ),
      ],
    ];
  } else if (p.type === "garage") {
    kicker = ok ? "Verified garage" : "Garage or mechanic";
    body = (
      <>
        <StatusChip ok={ok}>
          {ok
            ? "Verified by Voita"
            : "Added by the community · awaiting verification"}
        </StatusChip>
        <p className={desc}>
          {p.makes || "Services not listed yet"}
          {p.rating ? ` · ★ ${p.rating}` : ""}
        </p>
        {p.price && (
          <p className={desc}>
            Typical visit <b>{p.price}</b>
          </p>
        )}
        {p.hrs && <p className="mt-1 text-[12.5px] text-muted">{p.hrs}</p>}
        <p className={meta}>
          {ok
            ? `Visited by Voita ${ago(p.age)} · ${road}`
            : `Added ${ago(p.age)} by a driver · ${drivers(p.seen)} vouch for them · ${road}`}
        </p>
      </>
    );
    actions = ok
      ? [
          [
            "Call the garage",
            () => toast("The garage number shows in the app."),
          ],
          ["Add as a stop", () => toast(`${p.title} added as a stop.`)],
        ]
      : [
          [
            "I've used them",
            () => {
              onSeen();
              toast(`Thanks. ${p.seen + 1} drivers vouch for ${p.title}.`);
            },
          ],
          [
            "Report a problem",
            () => toast("Thanks. Voita will look into it before the visit."),
          ],
        ];
  } else {
    const washroom = p.type === "washroom";
    body = (
      <>
        <StatusChip ok={ok}>
          {ok ? "Confirmed by a Scout" : "Reported · not yet confirmed"}
        </StatusChip>
        {p.desc && <p className={desc}>{p.desc}</p>}
        {washroom && (
          <>
            <p className={desc}>
              {p.hrs} · {p.fee}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {p.feats?.map((f) => (
                <span
                  key={f}
                  className="rounded-full bg-sunk px-2.5 py-1 text-xs font-semibold"
                >
                  {f}
                </span>
              ))}
            </div>
          </>
        )}
        <p className={meta}>
          {ok
            ? `Checked ${ago(p.age)} · ${road}`
            : `Reported ${ago(p.age)} · ${drivers(p.seen)} · ${road}`}
        </p>
      </>
    );
    actions = washroom
      ? [
          ["Add as a stop", () => toast(`${p.title} added as a stop.`)],
          [
            "Report a problem",
            () => toast("Thanks. A Scout will check it on the next visit."),
          ],
        ]
      : [
          [
            "Still there",
            () => {
              onSeen();
              toast(`Thanks. ${p.seen + 1} drivers have seen this.`);
            },
          ],
          [
            "It's gone",
            () => {
              toast(
                "Thanks. If two more drivers agree, it clears from the map.",
              );
              onClose();
            },
          ],
        ];
  }

  return (
    <div
      ref={ref}
      data-map-ui
      className={
        inline
          ? "rounded-lg border border-line bg-base p-4"
          : "absolute left-0 top-0 z-[5] w-[300px] cursor-auto rounded-lg border border-line bg-raised p-4 shadow-[0_18px_40px_-14px_rgba(20,26,40,.45)] map:w-[310px]"
      }
    >
      {!inline && (
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-2.5 top-2.5 size-8 rounded-full bg-sunk text-sm"
        >
          ✕
        </button>
      )}
      <div className="flex items-center gap-2 text-xs font-semibold text-muted">
        {inline && (
          <span className="grid size-5 place-items-center rounded-full bg-navy-900 text-[11px] font-extrabold text-paper">
            {index}
          </span>
        )}
        {kicker}
        {km !== undefined && (
          <span className="ml-auto font-bold tabular-nums">
            {km.toFixed(1)} km
          </span>
        )}
      </div>
      <h3
        className={`mb-2 mt-[3px] text-[17px] leading-tight tracking-[-0.015em] ${inline ? "" : "mr-7"}`}
      >
        {p.title}
      </h3>
      {body}
      <div className="mt-3.5 flex gap-2">
        {actions.map(([label, run], i) => (
          <button
            key={label}
            onClick={run}
            className={`${i === 0 ? btnPrimary : btnSecondary} ${btnSize.sm}`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
