import { PinIconSvg } from "@/components/map/Glyph";
import { PendingStamp, VerifiedStamp } from "@/components/ui/icons";
import { ORDER, TYPES } from "@/lib/pinTypes";
import { countType } from "@/lib/pins";
import { eyebrow, h2, lead, wrap } from "@/lib/styles";

const ic = "mb-4 size-[52px]";
const steps = [
  {
    title: "A driver reports it",
    text: "Two taps from the app while parked, or by voice on the move. It appears straight away with a dashed edge.",
    icon: <PendingStamp className={ic} />,
  },
  {
    title: "Other drivers see it",
    text: "Drivers passing nearby are asked one question: still there? Each answer updates the count, never the status.",
    icon: (
      <svg viewBox="0 0 52 52" className={ic} aria-hidden="true">
        <circle cx="26" cy="26" r="22" fill="var(--s-sunk)" />
        <g fill="var(--t2)">
          <circle cx="19" cy="22" r="5" />
          <circle cx="33" cy="22" r="5" />
          <path d="M10 38c1-6 5-8 9-8s8 2 9 8M24 38c1-6 5-8 9-8s8 2 9 8" />
        </g>
      </svg>
    ),
  },
  {
    title: "A Scout confirms it",
    text: "A Voita Scout on site checks it in person. Only then does it get the confirmed stamp.",
    icon: <VerifiedStamp className={ic} />,
  },
  // {
  //   title: "It clears itself",
  //   text: "When drivers say it's gone, the pin fades out. Floods clear in hours, potholes when they're filled.",
  //   icon: (
  //     <svg viewBox="0 0 52 52" className={ic} aria-hidden="true">
  //       <circle cx="26" cy="26" r="22" fill="var(--s-sunk)" />
  //       <path
  //         d="M17 26.5l6 6 12-13"
  //         stroke="var(--t2)"
  //         strokeWidth="3.2"
  //         fill="none"
  //         strokeLinecap="round"
  //         strokeLinejoin="round"
  //       />
  //     </svg>
  //   ),
  // },
];

export default function Reports() {
  return (
    <section id="reports" className="py-22">
      <div className={wrap}>
        <p className={eyebrow}>What&apos;s on the map</p>
        <h2 className={h2}>
          Everything worth knowing about the road, on one map.
        </h2>
        <p className={lead}>
          Every pin has a shape you can read at a glance from the driver&apos;s
          seat. Red triangles are reserved for things that can hurt you or your
          car. Green and teal mean a person from Voita has checked it.
        </p>
        <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,270px),1fr))] gap-3.5">
          {ORDER.map((t) => (
            <div
              key={t}
              className="grid grid-cols-[44px_minmax(0,1fr)] items-start gap-3.5 rounded-lg border border-line bg-raised p-5"
            >
              <PinIconSvg type={t} size={44} />
              <div>
                <h3 className="text-[17px] leading-tight tracking-[-0.015em]">
                  {TYPES[t].name}
                </h3>
                <p className="mt-1.5 text-sm text-muted">{TYPES[t].d}</p>
                <p className="mt-2.5 text-[12.5px] font-bold tabular-nums">
                  {countType(t)} on the sample map
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className={`${eyebrow} mt-24`}>How a report becomes trusted</p>
        <h2 className={h2}>Someone said it. Then someone checked.</h2>
        <p className={lead}>
          Road reports, washrooms and garages all follow the same path. Anything
          a driver adds starts with a dashed edge, and only a person from Voita
          on site can mark it confirmed.
        </p>
        <div className="mt-11 grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] overflow-hidden rounded-xl border border-line">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="relative border-r border-line bg-raised px-[22px] pb-[26px] pt-6 last:border-r-0"
            >
              <span className="absolute right-[22px] top-6 text-[13px] font-bold text-muted">
                {i + 1}
              </span>
              {s.icon}
              <h3 className="text-[19px] tracking-[-0.02em]">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 max-w-[78ch] rounded-lg bg-sunk px-[22px] py-[18px] text-[14.5px] text-muted">
          <b className="text-ink">Nothing here rewards a bad day.</b> You can
          earn a badge when your first report is confirmed. You will never earn
          one for breakdowns, near misses or time spent in traffic.
        </p>
      </div>
    </section>
  );
}
