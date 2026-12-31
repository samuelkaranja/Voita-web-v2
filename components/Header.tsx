"use client";

import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/icons";
import { btnPrimary, btnSize } from "@/lib/styles";

const links = [
  ["map", "Road intelligence"],
  ["reports", "How reports work"],
  ["washrooms", "Washrooms"],
  ["groups", "Groups"],
  ["more", "Garages and Scouts"],
  ["start", "Get started"],
  ["work", "Work with Voita"],
  ["faq", "FAQs"],
];
// Sections without a menu link; no link is highlighted while one is in view.
const unlisted = ["app"];

/** Id of the section currently being read. */
function useActiveSection() {
  const [active, setActive] = useState("map");

  useEffect(() => {
    const sections = [...links.map(([id]) => id), ...unlisted]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
      // page order, which differs from menu order
      .sort((a, b) =>
        a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING
          ? -1
          : 1,
      );

    let frame = 0;
    const update = () => {
      frame = 0;
      // A section becomes active once its top passes this line.
      const line = window.innerHeight * 0.4;
      const current = sections
        .filter((el) => el.getBoundingClientRect().top <= line)
        .pop();
      setActive(current?.id ?? "map");
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return active;
}

export default function Header() {
  const active = useActiveSection();
  const navRef = useRef<HTMLElement>(null);

  // On narrower screens the menu scrolls sideways, so keep the active link visible.
  useEffect(() => {
    const nav = navRef.current;
    const link = nav?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!nav || !link) return;
    const n = nav.getBoundingClientRect(),
      l = link.getBoundingClientRect();
    if (l.left < n.left) nav.scrollBy({ left: l.left - n.left });
    else if (l.right > n.right) nav.scrollBy({ left: l.right - n.right });
  }, [active]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-base/88 backdrop-blur-[14px]">
      <div className="flex h-16 items-center justify-between gap-5 px-6 nav:justify-start">
        <a href="#map" aria-label="Voita home">
          <Logo />
        </a>
        <nav
          ref={navRef}
          className="hidden flex-1 gap-1 overflow-x-auto [scrollbar-width:none] nav:flex"
        >
          {links.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={id === active ? "location" : undefined}
              className="shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink aria-[current=location]:bg-tint aria-[current=location]:text-ink"
            >
              {label}
            </a>
          ))}
        </nav>
        <a className={`${btnPrimary} ${btnSize.sm}`} href="#app">
          Get the app
        </a>
      </div>
    </header>
  );
}
