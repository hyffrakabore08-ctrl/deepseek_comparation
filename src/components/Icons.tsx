import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const strokeProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 44" className={className} fill="none" aria-hidden="true">
      <path
        d="M3 41V22C3 11.5 10.6 3 20 3s17 8.5 17 19v19"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="20" cy="23" r="7.2" fill="currentColor" opacity="0.92" />
      <path
        d="M4 35.5c5.5-5 11-5 16 0s10.5 5 16 0"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M4 41c5.5-4 11-4 16 0s10.5 4 16 0"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.45"
      />
    </svg>
  );
}

export const ArrowRight = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <path d="M4 12h15" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export const ArrowUpRight = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

export const ArrowLeft = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <path d="M20 12H5" />
    <path d="m11 18-6-6 6-6" />
  </svg>
);

export const Menu = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <path d="M4 8h16" />
    <path d="M4 16h16" />
  </svg>
);

export const Close = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <path d="m6 6 12 12" />
    <path d="M18 6 6 18" />
  </svg>
);

export const Compass = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    <path d="M12 3v1.4M12 19.6V21M3 12h1.4M19.6 12H21" />
  </svg>
);

export const Star = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3-5.8 3 1.1-6.5L2.6 9.4l6.5-.9L12 2.6Z" />
  </svg>
);

export const Heart = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <path d="M20.8 4.6a5.4 5.4 0 0 0-7.7 0L12 5.7l-1.1-1.1a5.4 5.4 0 0 0-7.7 7.7l1.1 1.1L12 21.1l7.7-7.7 1.1-1.1a5.4 5.4 0 0 0 0-7.7Z" />
  </svg>
);

export const Check = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <path d="m4.5 12.5 5 5 10-11" />
  </svg>
);

export const MapPin = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <path d="M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);

export const Phone = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <path d="M6.3 3h3l1.5 4.2-2 1.4a13.5 13.5 0 0 0 6.6 6.6l1.4-2L21 14.7v3a2.4 2.4 0 0 1-2.6 2.4C10.2 19.5 4.5 13.8 3.9 5.6A2.4 2.4 0 0 1 6.3 3Z" />
  </svg>
);

export const Mail = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2.4" />
    <path d="m3.8 6.5 8.2 6 8.2-6" />
  </svg>
);

export const Clock = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5.3l3.4 2" />
  </svg>
);

export const Sun = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2.2M12 19.8V22M2 12h2.2M19.8 12H22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M19.1 4.9l-1.6 1.6M6.5 17.5l-1.6 1.6" />
  </svg>
);

export const Sparkle = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <path d="M12 3c.8 4.6 2.4 6.2 7 7-4.6.8-6.2 2.4-7 7-.8-4.6-2.4-6.2-7-7 4.6-.8 6.2-2.4 7-7Z" />
    <path d="M19 16.5c.3 1.8.9 2.4 2.7 2.7-1.8.3-2.4.9-2.7 2.7-.3-1.8-.9-2.4-2.7-2.7 1.8-.3 2.4-.9 2.7-2.7Z" />
  </svg>
);

export const Calendar = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <rect x="3.5" y="5" width="17" height="16" rx="2.4" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </svg>
);

export const Users = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3.4 20a5.6 5.6 0 0 1 11.2 0" />
    <path d="M16 5.2a3.2 3.2 0 0 1 0 6.2M17.6 14.5A5.6 5.6 0 0 1 21 19.9" />
  </svg>
);

export const Wallet = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <path d="M3.5 8.5A2.5 2.5 0 0 1 6 6h12a2.5 2.5 0 0 1 2.5 2.5v9A2.5 2.5 0 0 1 18 20H6a2.5 2.5 0 0 1-2.5-2.5v-9Z" />
    <path d="M3.5 9.5h13a2 2 0 0 1 0 4h-13" />
    <circle cx="16.5" cy="11.5" r=".6" fill="currentColor" />
  </svg>
);

export const Globe = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.6 2.6 4 5.7 4 9s-1.4 6.4-4 9c-2.6-2.6-4-5.7-4-9s1.4-6.4 4-9Z" />
  </svg>
);

export const Plus = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const ChevronDown = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const Quote = (p: IconProps) => (
  <svg viewBox="0 0 32 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M13.2 0v9.1c0 8.3-4.1 13.4-11.9 14.9v-5.2c4-1 6-3.4 6-7.2H0V0h13.2Zm18.8 0v9.1c0 8.3-4.1 13.4-11.9 14.9v-5.2c4-1 6-3.4 6-7.2h-7.3V0H32Z" />
  </svg>
);

export const Instagram = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r=".8" fill="currentColor" stroke="none" />
  </svg>
);

export const Pinterest = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.4 20c.9-1.7 1.4-3.2 1.8-5M11.2 15c3.7 1 6-1.6 5.2-4.6-.6-2.4-3.1-3.6-5.5-2.8-2.4.8-3.6 3.3-2.5 5.5" />
    <path d="M11.2 15 10.4 21" />
  </svg>
);

export const Linkedin = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
    <path d="M8 10.5V17M8 7.2v.1M12 17v-3.8a2.4 2.4 0 0 1 4.8 0V17M12 10.5V17" />
  </svg>
);

export const Download = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <path d="M12 3v12" />
    <path d="m7 10.5 5 5 5-5" />
    <path d="M4 19.5h16" />
  </svg>
);

export const FileCode = (p: IconProps) => (
  <svg {...strokeProps} {...p}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
    <path d="M14 3v5h5" />
    <path d="m10 12-2 2 2 2M14 12l2 2-2 2" />
  </svg>
);
