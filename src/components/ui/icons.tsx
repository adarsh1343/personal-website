/* Small line icons, drawn on a 20px grid. Decorative: always aria-hidden. */

type IconProps = { className?: string };

const base = {
  viewBox: "0 0 20 20",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export function ArrowUpRightIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M6.5 13.5l7-7M8 6.5h5.5V12" />
    </svg>
  );
}

export function ArrowRightIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M4.5 10h11M11 5.5l4.5 4.5-4.5 4.5" />
    </svg>
  );
}

export function ArrowDownIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M10 4.5v11M5.5 11l4.5 4.5 4.5-4.5" />
    </svg>
  );
}

/** Two corners pulling apart: "this opens into a window". */
export function ExpandIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M11.5 4.5h4v4M8.5 15.5h-4v-4M15.5 4.5L11 9M4.5 15.5L9 11" />
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg {...base} strokeWidth={1.8} className={className}>
      <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" />
    </svg>
  );
}

export function MailIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect x="2.75" y="4.5" width="14.5" height="11" rx="2.5" />
      <path d="M3.5 6l6.5 4.75L16.5 6" />
    </svg>
  );
}

export function CopyIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect x="7" y="7" width="9.5" height="9.5" rx="2" />
      <path d="M13 7V5.5A2 2 0 0011 3.5H5.5a2 2 0 00-2 2V11a2 2 0 002 2H7" />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg {...base} strokeWidth={1.9} className={className}>
      <path d="M4.5 10.5l3.5 3.5 7.5-8" />
    </svg>
  );
}

export function LinkedInIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M4.4 7.6h2.6V16H4.4zM5.7 3.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM8.7 7.6h2.5v1.15h.04c.35-.66 1.2-1.36 2.47-1.36 2.64 0 3.13 1.74 3.13 4V16h-2.6v-4.1c0-.98-.02-2.24-1.36-2.24-1.37 0-1.58 1.07-1.58 2.17V16H8.7z" />
    </svg>
  );
}

export function GitHubIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M10 2.2a7.9 7.9 0 00-2.5 15.4c.4.07.54-.17.54-.38v-1.33c-2.2.48-2.66-1.06-2.66-1.06-.36-.92-.88-1.16-.88-1.16-.72-.49.05-.48.05-.48.8.06 1.22.82 1.22.82.7 1.21 1.85.86 2.3.66.07-.51.28-.86.5-1.06-1.75-.2-3.6-.88-3.6-3.9 0-.86.31-1.57.82-2.12-.08-.2-.36-1 .08-2.09 0 0 .66-.21 2.17.81a7.5 7.5 0 013.95 0c1.5-1.02 2.17-.81 2.17-.81.43 1.09.16 1.89.08 2.09.5.55.81 1.26.81 2.12 0 3.03-1.85 3.7-3.61 3.89.29.25.54.73.54 1.48v2.19c0 .21.14.46.55.38A7.9 7.9 0 0010 2.2z" />
    </svg>
  );
}

export function DocumentIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M11.5 2.75H6a1.75 1.75 0 00-1.75 1.75v11A1.75 1.75 0 006 17.25h8a1.75 1.75 0 001.75-1.75V7z" />
      <path d="M11.5 2.75V7h4.25M7.5 10.5h5M7.5 13.5h5" />
    </svg>
  );
}
