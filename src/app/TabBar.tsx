import type { ReactNode } from 'react';
import { LineIcon } from '../ui/icons';
import { useTranslation } from 'react-i18next';

export type TabKey = 'match' | 'schedule' | 'players' | 'standings' | 'rules';

const TABS: { key: TabKey; labelKey: string }[] = [
  { key: 'match', labelKey: 'tabMatch' },
  { key: 'schedule', labelKey: 'tabSched' },
  { key: 'players', labelKey: 'tabPlayers' },
  { key: 'standings', labelKey: 'tabStand' },
  { key: 'rules', labelKey: 'tabRules' },
];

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

/** Bottom tab bar; becomes a left rail when the phone is sideways. */
export const TabBar = ({ current, onSelect }: { current: TabKey; onSelect: (tab: TabKey) => void }) => {
  const { t } = useTranslation();
  return (
    <nav
      className={[
        'fixed inset-x-0 bottom-0 z-5 grid grid-cols-5 border-t border-line bg-bg pb-[env(safe-area-inset-bottom)]',
        'phone-land:top-0 phone-land:right-auto phone-land:w-[calc(76px+env(safe-area-inset-left))] phone-land:grid-cols-1 phone-land:grid-rows-5',
        'phone-land:border-t-0 phone-land:border-r phone-land:pb-0 phone-land:pl-[env(safe-area-inset-left)]',
      ].join(' ')}
    >
      {TABS.map((tab) => {
        const isActive = tab.key === current;
        return (
          <button
            key={tab.key}
            type="button"
            aria-current={isActive ? 'page' : undefined}
            onClick={() => onSelect(tab.key)}
            className={`flex cursor-pointer flex-col items-center gap-0.5 px-1 pt-2 pb-2.5 text-center text-[13px] leading-[1.2] font-semibold focus-visible:outline-[3px] focus-visible:outline-offset-[-3px] focus-visible:outline-team-a phone-land:justify-center phone-land:px-0.5 phone-land:py-1 ${
              isActive ? 'text-ink' : 'text-muted'
            }`}
          >
            <LineIcon className={`size-6 ${isActive ? 'text-team-a' : ''}`}>{TAB_ICON_SHAPES[tab.key]}</LineIcon>
            {t(tab.labelKey)}
          </button>
        );
      })}
    </nav>
  );
};
