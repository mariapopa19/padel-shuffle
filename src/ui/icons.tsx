import type { ReactNode } from 'react';

type IconProps = Readonly<{ className?: string }>;

/** Yellow padel ball: marks the server and the brand. */
export function BallIcon({ className = 'size-4.25 shrink-0' }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className}>
      <circle cx="8" cy="8" r="7" fill="#d6ec2f" stroke="rgba(0,0,0,.4)" />
      <path
        d="M3.4 3.6c2.8 2 2.8 6.8 0 8.8M12.6 3.6c-2.8 2-2.8 6.8 0 8.8"
        fill="none"
        stroke="#fff"
        strokeWidth="1.3"
      />
    </svg>
  );
}

export function LineIcon({ children, className = 'size-6' }: IconProps & Readonly<{ children: ReactNode }>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export function SunIcon({ className = 'size-5.5' }: IconProps) {
  return (
    <LineIcon className={className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </LineIcon>
  );
}

export function MoonIcon({ className = 'size-5.5' }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
    </LineIcon>
  );
}
