import { TYPES } from "@/lib/pinTypes";
import type { PinType } from "@/lib/types";

const Scout = () => (
  <>
    <circle r="13" fill="#00C9A4" stroke="#F8F5EE" strokeWidth="2.4" />
    <polygon points="4.6,-3.6 1.4,1.4 -3.6,4.6 -0.4,-0.4" fill="#28324B" />
  </>
);

const PIN = "M0 7 C-14 -6 -14 -24 0 -24 C14 -24 14 -6 0 7 Z";
const tile = { x: -11, y: -11, width: 22, height: 22, rx: 6.5 };

function Shape({ type, pending }: { type: PinType; pending: boolean }) {
  if (type === "scout") return <Scout />;
  if (type === "garage") {
    return (
      <g transform="translate(0,7)">
        {pending ? (
          <>
            <path
              d={PIN}
              fill="#FDF3D9"
              stroke="#F8BE01"
              strokeWidth="2"
              strokeDasharray="3 2.4"
            />
            <circle cx="0" cy="-15" r="3.6" fill="#8A6600" />
          </>
        ) : (
          <>
            <path d={PIN} fill="#0B7A68" stroke="#F8F5EE" strokeWidth="1.4" />
            <circle cx="0" cy="-15" r="6" fill="#F8F5EE" />
            <path
              d="M-2.8 -15.2 L-0.9 -13.2 L2.9 -17.6"
              stroke="#0B7A68"
              strokeWidth="1.8"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
      </g>
    );
  }
  if (TYPES[type].hz) {
    return (
      <>
        <path
          d="M0 -11 L11.5 8 L-11.5 8 Z"
          fill="#F63340"
          stroke="#F63340"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        {type === "pothole" && (
          <ellipse cx="0" cy="2.4" rx="4.6" ry="2.2" fill="#F8F5EE" />
        )}
        {type === "flood" && (
          <path
            d="M-5.4 0.6q1.35-1.6 2.7 0t2.7 0 2.7 0 2.7 0M-5.4 4.4q1.35-1.6 2.7 0t2.7 0 2.7 0 2.7 0"
            stroke="#F8F5EE"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />
        )}
        {type === "closure" && (
          <rect x="-5" y="0.6" width="10" height="3" rx="1.5" fill="#F8F5EE" />
        )}
      </>
    );
  }
  if (type === "washroom") {
    return (
      <>
        <rect {...tile} fill="#0B7A68" />
        <circle cy="-4" r="3" fill="#F8F5EE" />
        <path d="M-4.8 6.4 L0 -0.6 L4.8 6.4 Z" fill="#F8F5EE" />
      </>
    );
  }
  return (
    <>
      <rect {...tile} fill="#28324B" stroke="#F8F5EE" strokeWidth="1.4" />
      {type === "bump" ? (
        <path
          d="M-6.5 4 H-4 C-2.5 4 -2 -2.5 0 -2.5 S2.5 4 4 4 H6.5"
          stroke="#F8BE01"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      ) : (
        <>
          <rect
            x="-6.5"
            y="-3.6"
            width="10"
            height="7.4"
            rx="1.8"
            fill="#F8F5EE"
          />
          <path d="M3.8 -1.2 L7 -3 V3.4 L3.8 1.6 Z" fill="#F8F5EE" />
        </>
      )}
    </>
  );
}

/** Map marker drawn around (0,0). */
export function Glyph({
  type,
  pending = false,
}: {
  type: PinType;
  pending?: boolean;
}) {
  return (
    <>
      {pending && type !== "garage" && type !== "scout" && (
        <circle
          r="17"
          fill="var(--s-raised)"
          fillOpacity=".9"
          stroke="#F8BE01"
          strokeWidth="2"
          strokeDasharray="3.2 2.6"
        />
      )}
      <Shape type={type} pending={pending} />
    </>
  );
}

export function PinIconSvg({
  type,
  size = 26,
  pending = false,
  className,
}: {
  type: PinType;
  size?: number;
  pending?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="-19 -19 38 38"
      width={size}
      height={size}
      className={`shrink-0 ${className ?? ""}`}
      aria-hidden="true"
    >
      {/* only garages show a pending variant in lists */}
      <Glyph type={type} pending={pending && type === "garage"} />
    </svg>
  );
}
