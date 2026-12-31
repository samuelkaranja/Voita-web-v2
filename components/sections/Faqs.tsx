import { FAQS } from "@/lib/faqs";
import { eyebrow, h2, lead, wrap } from "@/lib/styles";

// Lets search engines show these questions in results.
const schema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: [f.a, ...(f.list ?? [])].join(" "),
    },
  })),
}).replace(/</g, "\\u003c");

export default function Faqs() {
  return (
    <section id="faq" className="py-22">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schema }}
      />
      <div
        className={`${wrap} grid grid-cols-1 gap-9 min-[901px]:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] min-[901px]:gap-14`}
      >
        <div>
          <p className={eyebrow}>FAQs</p>
          <h2 className={h2}>Frequently asked questions.</h2>
          <p className={lead}>
            Voita: everything about your car, in one place.
          </p>
        </div>

        <div className="grid content-start gap-2.5">
          {FAQS.map((f) => (
            <details
              key={f.q}
              className="group rounded-lg border border-line bg-raised"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[16px] font-bold tracking-[-0.01em] [&::-webkit-details-marker]:hidden">
                {f.q}
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
              <div className="px-5 pb-5 text-[15px] text-muted">
                <p>{f.a}</p>
                {f.list && (
                  <ul className="mt-2 grid list-disc gap-1 pl-5">
                    {f.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
