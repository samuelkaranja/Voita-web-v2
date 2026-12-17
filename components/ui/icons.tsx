import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const Line = ({ children, strokeWidth = 2, ...p }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    {children}
  </svg>
);

export const ArrowIcon = (p: P) => <Line {...p}><line x1="5" y1="12" x2="19" y2="12" /><polyline points="13 6 19 12 13 18" /></Line>;
export const SwapIcon = (p: P) => <Line {...p}><path d="M7 4v16M7 4L3.5 7.5M7 4l3.5 3.5M17 20V4M17 20l-3.5-3.5M17 20l3.5-3.5" /></Line>;
export const PlusIcon = (p: P) => <Line strokeWidth={2.2} {...p}><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></Line>;
export const MinusIcon = (p: P) => <Line strokeWidth={2.2} {...p}><line x1="5" y1="12" x2="19" y2="12" /></Line>;
export const LocateIcon = (p: P) => <Line {...p}><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="2.5" fill="currentColor" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></Line>;
export const CarIcon = (p: P) => <Line {...p}><path d="M4 16.5v-4L6 8h12l2 4.5v4" /><path d="M4 16.5h16" /><circle cx="8" cy="16.5" r="1.4" /><circle cx="16" cy="16.5" r="1.4" /></Line>;
export const PinIcon = (p: P) => <Line {...p}><path d="M12 21s-7-7.5-7-12a7 7 0 0 1 14 0c0 4.5-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></Line>;
export const PeopleIcon = (p: P) => <Line {...p}><circle cx="9" cy="8" r="3.4" /><path d="M2.5 20c0-3.6 2.9-5.6 6.5-5.6s6.5 2 6.5 5.6" /><path d="M16.5 5.2a3.4 3.4 0 0 1 0 6.4" /><path d="M18 14.8c2.2.6 3.5 2.3 3.5 5.2" /></Line>;
export const CheckIcon = (p: P) => <Line strokeWidth={2.4} {...p}><path d="M5 13l4 4L19 7" /></Line>;

export const Logo = (p: P) => (
  <svg viewBox="60 50 1080 290" aria-hidden="true" {...p} className={`block h-[26px] w-24 ${p.className ?? ""}`}>
    <path d="M108 101 L314 101 L211 295 Z" fill="#F63340" stroke="#F63340" strokeWidth="46" strokeLinejoin="round" />
    <circle cx="438" cy="198" r="100" fill="#F8BE01" />
    <rect x="588" y="78" width="72" height="240" rx="36" fill="var(--t1)" />
    <rect x="678" y="78" width="244" height="82" rx="41" fill="#00C9A4" />
    <rect x="762" y="78" width="76" height="240" rx="38" fill="#00C9A4" />
    <path d="M985 101 L1089 295 L881 295 Z" fill="#F63340" stroke="#F63340" strokeWidth="46" strokeLinejoin="round" />
  </svg>
);

const RING = [[37,20],[35.71,26.51],[32.02,32.02],[26.51,35.71],[20,37],[13.49,35.71],[7.98,32.02],[4.29,26.51],[3,20],[4.29,13.49],[7.98,7.98],[13.49,4.29],[20,3],[26.51,4.29],[32.02,7.98],[35.71,13.49]];

/** Confirmed stamp. `fg` / `tick` override the theme colours on fixed-colour backgrounds. */
export const VerifiedStamp = ({ fg = "var(--ver-fg)", tick = "var(--s-raised)", ...p }: P & { fg?: string; tick?: string }) => (
  <svg viewBox="0 0 40 40" aria-hidden="true" {...p}>
    <g fill={fg}>{RING.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.9" />)}</g>
    <circle fill={fg} cx="20" cy="20" r="12.5" />
    <path stroke={tick} d="M14 20.6L17.8 24.6L26.4 15.4" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

export const PendingStamp = (p: P) => (
  <svg viewBox="0 0 40 40" aria-hidden="true" {...p}>
    <circle stroke="var(--pen-fg)" cx="20" cy="20" r="17" fill="none" strokeWidth="1.4" strokeDasharray="2.4 3.4" />
    <circle fill="var(--pen-bg)" stroke="var(--pen-fg)" cx="20" cy="20" r="12.5" strokeWidth="1.1" />
    <line stroke="var(--pen-fg)" x1="20" y1="20" x2="25.6" y2="14.4" strokeWidth="2.1" strokeLinecap="round" />
    <circle fill="var(--pen-fg)" cx="20" cy="20" r="1.7" />
  </svg>
);
