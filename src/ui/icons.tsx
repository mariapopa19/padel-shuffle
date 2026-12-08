import type { ReactNode } from 'react';

export type TabKey = 'match' | 'schedule' | 'players' | 'standings' | 'rules';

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

const TAB_ICON_SHAPES: Record<TabKey, ReactNode> = {
  match: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M12 5v14M7 10v4M17 10v4" />
    </>
  ),
  schedule: (
    <>
      <path d="M9 6h11M9 12h11M9 18h11" />
      <circle cx="4.5" cy="6" r="1.3" />
      <circle cx="4.5" cy="12" r="1.3" />
      <circle cx="4.5" cy="18" r="1.3" />
    </>
  ),
  players: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 19c.6-3.3 3-5 6-5s5.4 1.7 6 5" />
      <circle cx="17" cy="9" r="2.6" />
      <path d="M16.5 14c2.4.1 4 1.5 4.5 4" />
    </>
  ),
  standings: <path d="M5 20V11M12 20V5M19 20v-6M3 20h18" />,
  rules: (
    <>
      <path d="M5 4h10a4 4 0 0 1 4 4v12H9a4 4 0 0 1-4-4z" />
      <path d="M9 9h6M9 13h6" />
    </>
  ),
};

function LineIcon({ children, className = 'size-6' }: IconProps & Readonly<{ children: ReactNode }>) {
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

export function TabIcon({ tab, className }: IconProps & Readonly<{ tab: TabKey }>) {
  return <LineIcon className={className}>{TAB_ICON_SHAPES[tab]}</LineIcon>;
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
