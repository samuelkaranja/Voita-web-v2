import { ArrowIcon } from "@/components/ui/icons";
import { eyebrow, h2, lead, wrap } from "@/lib/styles";

const branches = [
  ["Become a Scout", "Confirm road reports near you and get paid per visit."],
  ["List your garage", "Get visited, verified and found by drivers nearby."],
  [
    "Add your washroom",
    "Petrol stations, malls and rest stops on busy routes.",
  ],
  [
    "Partner with us",
    "Counties, insurers and fleets: road data you can act on.",
  ],
];

export default function Work() {
  return (
    <section
      id="work"
      className="bg-linear-165 from-navy-700 to-navy-900 py-22 text-paper"
    >
      <div className={wrap}>
        <p className={`${eyebrow} !text-teal-300`}>Work with Voita</p>
        <h2 className={h2}>Help keep the road honest.</h2>
        <p className={`${lead} !text-paper/74`}>
          The map is only as good as the people checking it. Scouts confirm
          reports and meet drivers. Garages and stations earn a listing that
          drivers trust.
        </p>
        <div className="mt-9 grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-3">
          {branches.map(([title, text]) => (
            <a
              key={title}
              href="#app"
              className="block rounded-lg border border-paper/16 bg-paper/6 p-5 hover:bg-paper/10"
            >
              <b className="flex items-center justify-between text-lg tracking-[-0.02em]">
                {title}
                <ArrowIcon className="size-5 text-teal-500" />
              </b>
              <span className="mt-1.5 block text-sm text-paper/68">{text}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
