import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Segmented } from '../ui/Segmented';
import { BallIcon, MoonIcon, SunIcon, TabIcon, type TabKey } from '../ui/icons';

export type Lang = 'ro' | 'en';
export type Theme = 'light' | 'dark';

const TABS: { key: TabKey; labelKey: string }[] = [
  { key: 'match', labelKey: 'tabMatch' },
  { key: 'schedule', labelKey: 'tabSched' },
  { key: 'players', labelKey: 'tabPlayers' },
  { key: 'standings', labelKey: 'tabStand' },
  { key: 'rules', labelKey: 'tabRules' },
];

type HeaderProps = {
  lang: Lang;
  onLang: (lang: Lang) => void;
  theme: Theme;
  onToggleTheme: () => void;
  hideWhenSideways: boolean;
};

export const Header = ({ lang, onLang, theme, onToggleTheme, hideWhenSideways }: HeaderProps) => {
  const { t } = useTranslation();
  const themeLabel = theme === 'dark' ? t('themeL') : t('themeD');
  return (
    <header
      className={`sticky top-0 z-5 flex items-center justify-between gap-3 border-b border-line bg-bg px-[max(4vw,14px)] py-2 ${
        hideWhenSideways ? 'phone-land:hidden' : ''
      }`}
    >
      <p className="m-0 flex items-center gap-2 font-display text-2xl leading-none font-bold whitespace-nowrap">
        <BallIcon className="size-6" />
        Padel Shuffle
      </p>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={themeLabel}
          title={themeLabel}
          className="grid size-11 flex-none cursor-pointer place-items-center rounded-xl bg-surface-2 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-team-a"
        >
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>
        <Segmented
          ariaLabel="Language"
          value={lang}
          onChange={onLang}
          options={[
            { value: 'ro', label: 'RO' },
            { value: 'en', label: 'EN' },
          ]}
        />
      </div>
    </header>
  );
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
            <TabIcon tab={tab.key} className={`size-6 ${isActive ? 'text-team-a' : ''}`} />
            {t(tab.labelKey)}
          </button>
        );
      })}
    </nav>
  );
};

type ShellProps = Omit<HeaderProps, 'hideWhenSideways'> & {
  tab: TabKey;
  onTab: (tab: TabKey) => void;
  toast: ReactNode;
  children: ReactNode;
};

export const AppShell = ({ tab, onTab, toast, children, ...headerProps }: ShellProps) => {
  const isMatchTab = tab === 'match';
  return (
    <div className="min-h-dvh phone-land:pl-[calc(76px+env(safe-area-inset-left))]">
      <Header {...headerProps} hideWhenSideways={isMatchTab} />
      <main
        className={`mx-auto max-w-160 px-[max(4vw,14px)] pt-3.5 pb-[calc(100px+env(safe-area-inset-bottom))] ${
          isMatchTab ? 'phone-land:max-w-none phone-land:px-2.5 phone-land:py-2' : 'phone-land:pb-6'
        }`}
      >
        {children}
      </main>
      <TabBar current={tab} onSelect={onTab} />
      {toast}
    </div>
  );
};
