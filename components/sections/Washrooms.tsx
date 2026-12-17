import { Glyph } from "@/components/map/Glyph";
import { CheckIcon, VerifiedStamp } from "@/components/ui/icons";
import { eyebrow, h2, lead, wrap } from "@/lib/styles";

const criteria = [
  [
    "Lit and visible",
    "A well-lit approach from the parking area, not a dark corner behind the building.",
  ],
  ["Lockable stalls", "Doors that lock properly from the inside."],
  [
    "Sanitary bins, water and soap",
    "Checked at the visit, and flagged by drivers when they run out.",
  ],
  [
    "Someone around",
    "An attendant on site, or a staffed forecourt within sight.",
  ],
];
const rows = [
  ["Open", "24 hours"],
  ["Cost", "Free"],
  ["Last checked", "5 hours ago"],
];
const tags = [
  "Lit at night",
  "Attendant on site",
  "Sanitary bins",
  "Lockable stalls",
  "Baby changing",
];

export default function Washrooms() {
  return (
    <section
      id="washrooms"
      className="relative overflow-hidden bg-navy-800 py-22 text-cream"
    >
      <div
        className={`${wrap} grid grid-cols-1 items-center gap-9 min-[901px]:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] min-[901px]:gap-14`}
      >
        <div>
          <p className={`${eyebrow} !text-teal-300`}>
            Women-friendly washrooms
          </p>
          <h2 className={h2}>A decent stop, found before you need it.</h2>
          <p className={`${lead} !text-cream/72`}>
            Long drives, school runs, late shifts. We map washrooms that women
            drivers say they would actually use, and we tell you exactly why
            each one made the list.
          </p>
          <ul className="mt-[30px] grid gap-0.5">
            {criteria.map(([title, text]) => (
              <li
                key={title}
                className="grid grid-cols-[28px_minmax(0,1fr)] gap-3 border-t border-cream/12 py-3 text-[15px]"
              >
                <CheckIcon className="mt-0.5 size-[22px] text-teal-500" />
                <div>
                  <b className="block font-bold">{title}</b>
                  <span className="text-sm text-cream/66">{text}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* This card keeps its light colours in both themes. */}
        <div
          aria-label="Example washroom listing"
          className="rounded-xl bg-paper p-6 text-navy-700 shadow-[0_30px_60px_-24px_rgba(0,0,0,.5)]"
        >
          <div className="flex items-center gap-3.5">
            <svg
              viewBox="-24 -24 48 48"
              className="size-[46px] shrink-0"
              aria-hidden="true"
            >
              <Glyph type="washroom" />
            </svg>
            <div>
              <h3 className="text-[21px] tracking-[-0.02em]">
                Safari Rest Stop
              </h3>
              <p className="mt-[3px] text-[13px] text-[#6b6459]">
                Mombasa Road · 0.4 km off your route
              </p>
            </div>
          </div>
          <div className="mt-3.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e1f3ef] py-1 pl-[5px] pr-2.5 text-xs font-semibold text-[#0b7a68]">
              <VerifiedStamp className="size-4" fg="#0B7A68" tick="#E1F3EF" />
              Confirmed by a Scout
            </span>
          </div>
          <div className="my-4 h-px bg-[#ded6c4]" />
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between py-[5px] text-sm">
              <span className="text-[#6b6459]">{k}</span>
              <span className="font-bold">{v}</span>
            </div>
          ))}
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-[#ede7dc] px-[11px] py-[5px] text-xs font-semibold"
              >
                {t}
              </span>
            ))}
          </div>
          <p className="mt-3.5 text-[13px] text-[#6b6459]">Sample listing</p>
        </div>
      </div>
    </section>
  );
}
