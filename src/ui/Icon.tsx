// Minimal functional icon set (stroke icons, 16px grid). Only icons that carry meaning.
type P = { size?: number; className?: string };
const s = (size = 14) => ({
  width: size,
  height: size,
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export const PlayIcon = ({ size, className }: P) => (
  <svg {...s(size)} className={className}>
    <path d="M4.5 3.2v9.6L12.5 8z" fill="currentColor" stroke="none" />
  </svg>
);
export const StopIcon = ({ size, className }: P) => (
  <svg {...s(size)} className={className}>
    <rect x="4" y="4" width="8" height="8" rx="1" fill="currentColor" stroke="none" />
  </svg>
);
export const CheckIcon = ({ size, className }: P) => (
  <svg {...s(size)} className={className}>
    <path d="M3.5 8.5l3 3 6-7" />
  </svg>
);
export const XIcon = ({ size, className }: P) => (
  <svg {...s(size)} className={className}>
    <path d="M4 4l8 8M12 4l-8 8" />
  </svg>
);
export const ResetIcon = ({ size, className }: P) => (
  <svg {...s(size)} className={className}>
    <path d="M3 8a5 5 0 1 0 1.6-3.7M3 3v3h3" />
  </svg>
);
export const ChevronIcon = ({ size, className }: P) => (
  <svg {...s(size)} className={className}>
    <path d="M6 4l4 4-4 4" />
  </svg>
);
export const SearchIcon = ({ size, className }: P) => (
  <svg {...s(size)} className={className}>
    <circle cx="7" cy="7" r="4.5" />
    <path d="M10.5 10.5L14 14" />
  </svg>
);
export const MenuIcon = ({ size, className }: P) => (
  <svg {...s(size)} className={className}>
    <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" />
  </svg>
);
export const LockIcon = ({ size, className }: P) => (
  <svg {...s(size)} className={className}>
    <rect x="3.5" y="7" width="9" height="6.5" rx="1.2" />
    <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
  </svg>
);
