import { btnPrimary, btnSecondary, btnSize, eyebrow, h2, lead, wrap } from "@/lib/styles";

export default function Cta() {
  return (
    <section id="app" className="relative overflow-hidden bg-[linear-gradient(175deg,var(--wash),var(--s-base)_70%)] py-24">
      <div className={`${wrap} flex flex-wrap items-end justify-between gap-8`}>
        <div>
          <p className={eyebrow}>Free to drive with</p>
          <h2 className={`${h2} !max-w-[14ch]`}>You never have to face the road alone.</h2>
          <p className={lead}>Road reports on your route, verified garages, and a Scout when you need a person.</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <a className={`${btnPrimary} ${btnSize.lg}`} href="#app">Get the app</a>
          <a className={`${btnSecondary} ${btnSize.lg}`} href="#map">Open the map</a>
        </div>
      </div>
    </section>
  );
}
