import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Segmented } from '../ui/Segmented';
import { BallIcon, MoonIcon, SunIcon } from '../ui/icons';
import { TabBar, type TabKey } from './TabBar';
import type { Lang } from '../i18n';

export type Theme = 'light' | 'dark';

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
