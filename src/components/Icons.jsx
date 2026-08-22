// Brand shapes, drawn by hand. No emoji anywhere in this project.
// Every icon inherits `currentColor` and is hidden from screen readers —
// the surrounding button carries the label.

export function ArrowLeft({ className = "", size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 34 34"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M14 8 L4 17 L14 26 Z" fill="currentColor" />
      <rect x="17" y="14.2" width="13" height="5.6" rx="2.8" fill="currentColor" />
    </svg>
  );
}

export function ArrowRight({ className = "", size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 34 34"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M20 8 L30 17 L20 26 Z" fill="currentColor" />
      <rect x="4" y="14.2" width="13" height="5.6" rx="2.8" fill="currentColor" />
    </svg>
  );
}

export function ArrowUpRight({ className = "", size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 15 L15 5 M7 5 h8 v8"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Close({ className = "", size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 4 L18 18 M18 4 L4 18"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Scoop({ className = "", size = 26 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 26 26"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* three scoops sitting in a tub */}
      <circle cx="8.4" cy="9.6" r="3.6" fill="currentColor" />
      <circle cx="17.6" cy="9.6" r="3.6" fill="currentColor" />
      <circle cx="13" cy="7.2" r="4.2" fill="currentColor" />
      <path
        d="M4 12.6h18l-1.7 8.1a2.2 2.2 0 0 1-2.2 1.8H7.9a2.2 2.2 0 0 1-2.2-1.8L4 12.6Z"
        fill="currentColor"
        opacity=".55"
      />
    </svg>
  );
}

export function Pin({ className = "", size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M11 20s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="11" cy="9" r="2.6" fill="currentColor" />
    </svg>
  );
}

export function Clock({ className = "", size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="11" cy="11" r="8.4" stroke="currentColor" strokeWidth="2" />
      <path
        d="M11 6.4V11l3.2 2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Phone({ className = "", size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M7.4 3.5 9.2 7 7.6 9a11 11 0 0 0 5.4 5.4l2-1.6 3.5 1.8v3.1c0 .9-.8 1.6-1.7 1.5C8.6 18.6 3.4 13.4 2.8 5.2c-.1-.9.6-1.7 1.5-1.7h3.1Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Wave({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 44c118-6 172 26 268 22s118-38 226-34 148 44 268 38 168-40 260-36 178 30 178 30V120H0z"
        fill="currentColor"
      />
    </svg>
  );
}
