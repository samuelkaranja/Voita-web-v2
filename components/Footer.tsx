import { Logo } from "@/components/ui/icons";
import { wrap } from "@/lib/styles";

const links = [
  ["#map", "Road intelligence"],
  ["#reports", "How reports work"],
  ["#groups", "Groups"],
  ["#washrooms", "Washrooms"],
  ["#work", "Work with Voita"],
];

export default function Footer() {
  return (
    <footer className="border-t border-line pb-12 pt-9 text-[13.5px] text-muted">
      <div
        className={`${wrap} flex flex-wrap items-center justify-between gap-5`}
      >
        <Logo />
        <nav className="flex flex-wrap gap-[18px]">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="hover:text-ink">
              {label}
            </a>
          ))}
        </nav>
        <span>Nairobi, Kenya · © 2026 Voita</span>
      </div>
    </footer>
  );
}
