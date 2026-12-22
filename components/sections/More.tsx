import { ArrowIcon, VerifiedStamp } from "@/components/ui/icons";
import { eyebrow, h2, wrap } from "@/lib/styles";

const ROAD = "M10 74 C50 70 60 30 95 34 S130 20 140 12";

const cards = [
  {
    title: "Verified, not claimed",
    text: "Every garage checked by a person, not a form.",
    href: "#app",
    bg: "from-teal-500 to-teal-700",
    art: <VerifiedStamp className="size-24" fg="#F8F5EE" tick="#00967D" />,
  },
  {
    title: "A Scout, on the way",
    text: "Second opinion, ride home, or company on the road.",
    href: "#app",
    bg: "from-navy-700 to-navy-900",
    art: (
      <svg viewBox="-14 -14 28 28" className="size-24" aria-hidden="true">
        <circle r="12" fill="#00C9A4" stroke="#F8F5EE" strokeWidth="1.6" />
        <polygon points="4.6,-3.6 1.4,1.4 -3.6,4.6 -0.4,-0.4" fill="#28324B" />
      </svg>
    ),
  },
  // {
  //   title: "The price, before you commit",
  //   text: "Flat, confirmed, and unchanged afterwards.",
  //   href: "#app",
  //   bg: "from-[#d9cfb8] to-[#b0a184]",
  //   art: (
  //     <span className="text-[54px] font-extrabold tracking-[-0.03em] text-navy-700">
  //       <span className="mr-[.14em] align-[.42em] text-[60%] opacity-55">
  //         KES
  //       </span>
  //       800
  //     </span>
  //   ),
  // },
  {
    title: "Plan the whole trip",
    text: "Live road reports and decent stops along your route.",
    href: "#map",
    bg: "from-[#8e7f6a] to-[#463f35]",
    art: (
      <svg width="150" height="90" viewBox="0 0 150 90" aria-hidden="true">
        <path
          d={ROAD}
          stroke="#F8F5EE"
          strokeOpacity=".6"
          strokeWidth="9"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d={ROAD}
          stroke="#6FE3CC"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
        />
        <g transform="translate(62,46)">
          <path
            d="M0 -11 L11 7 L-11 7 Z"
            fill="#F63340"
            stroke="#F63340"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <rect
            x="-1.2"
            y="-3.4"
            width="2.4"
            height="6"
            rx="1.2"
            fill="#F8F5EE"
          />
        </g>
        <g transform="translate(116,26)">
          <rect x="-10" y="-10" width="20" height="20" rx="6" fill="#0B7A68" />
          <circle cy="-3" r="2.8" fill="#F8F5EE" />
          <path d="M-4.5 6 L0 0 L4.5 6 Z" fill="#F8F5EE" />
        </g>
      </svg>
    ),
  },
];

export default function More() {
  return (
    <section id="more" className="py-22">
      <div className={wrap}>
        <p className={eyebrow}>More from Voita</p>
        <h2 className={h2}>The road is one part. Here&apos;s the rest.</h2>
        <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,230px),1fr))] gap-3.5">
          {cards.map((c) => (
            <a
              key={c.title}
              href={c.href}
              className={`relative flex aspect-4/4 flex-col justify-end overflow-hidden rounded-xl bg-linear-160 p-[22px] before:absolute before:inset-0 before:bg-linear-to-b before:from-transparent before:from-40% before:to-navy-900/72 ${c.bg}`}
            >
              <span className="absolute inset-x-0 top-0 grid h-[62%] place-items-center">
                {c.art}
              </span>
              <span className="absolute right-[18px] top-[18px] z-[2] grid size-10 place-items-center rounded-full border-[1.5px] border-paper/85 text-paper">
                <ArrowIcon className="size-[18px]" />
              </span>
              <h3 className="relative z-[2] text-2xl leading-[1.1] text-paper">
                {c.title}
              </h3>
              <p className="relative z-[2] mt-2 text-[13.5px] text-paper/84">
                {c.text}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
