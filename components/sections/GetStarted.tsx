import { CheckIcon } from "@/components/ui/icons";
import { btnPrimary, btnSize, eyebrow, h2, lead, wrap } from "@/lib/styles";

// Wording taken from "Voita Get Started Steps.pdf".
const steps = [
  ["Register", "Download the Voita app and create your account."],
  [
    "Explore",
    "Discover Voita's features, road intelligence, automotive services and expert assistance.",
  ],
  [
    "Subscribe",
    "Choose your preferred subscription plan and unlock the full Voita experience.",
  ],
  [
    "Drive with confidence",
    "Receive timely road alerts and access the information, expert support and service providers you need, wherever your journey takes you.",
  ],
];

const plans = [
  {
    name: "Monthly",
    price: "KES 310",
    per: "per month",
    note: "",
    best: false,
  },
  {
    name: "Annual",
    price: "KES 3,200",
    per: "per year",
    note: "Save KES 520 compared to monthly payments.",
    best: true,
  },
];

export default function GetStarted() {
  return (
    <section id="start" className="border-y border-line bg-raised py-22">
      <div className={wrap}>
        <p className={eyebrow}>Join Voita</p>
        <h2 className={h2}>Get started in four simple steps.</h2>
        <p className={lead}>Voita: everything about your car, in one place.</p>

        <ol className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,230px),1fr))] gap-3.5">
          {steps.map(([title, text], i) => (
            <li
              key={title}
              className="rounded-lg border border-line bg-base p-5"
            >
              <span className="mb-4 grid size-11 place-items-center rounded-full bg-teal-500 text-lg font-extrabold text-navy-900">
                {i + 1}
              </span>
              <h3 className="text-[19px] tracking-[-0.02em]">{title}</h3>
              <p className="mt-2 text-sm text-muted">{text}</p>
            </li>
          ))}
        </ol>

        <h3 className="mb-3.5 mt-12 text-[15px] tracking-[-0.01em]">
          Choose your plan
        </h3>
        <div className="grid max-w-[720px] grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-3.5">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-lg border-[1.5px] bg-base p-5 ${p.best ? "border-teal-600" : "border-line"}`}
            >
              {p.best && (
                <span className="absolute right-4 top-4 rounded-full bg-ver-bg px-2.5 py-1 text-xs font-bold text-ver">
                  Save KES 520
                </span>
              )}
              <p className="text-[13px] font-bold text-muted">{p.name}</p>
              <p className="mt-2 text-[34px] font-extrabold leading-none tracking-[-0.03em] tabular-nums">
                {p.price}
              </p>
              <p className="mt-1 text-sm font-semibold text-muted">{p.per}</p>
              {p.note && (
                <p className="mt-4 flex items-start gap-2 text-sm">
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-ver" />
                  {p.note}
                </p>
              )}
            </div>
          ))}
        </div>

        <a className={`${btnPrimary} ${btnSize.lg} mt-8`} href="#app">
          Get the app
        </a>
      </div>
    </section>
  );
}
