import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppShell, type Theme } from './app/AppShell';
import type { TabKey } from './app/TabBar';
import type { Lang } from './i18n';
import { Toast } from './ui/Toast';
import { MatchScreen } from './features/match/MatchScreen';
import type { CourtView, MatchActions, MatchView } from './features/match/types';

const playerName = (id: string, name: string) => ({ id, name });
const sampleSettings = { courtMinutes: 60, targetPoints: 16, servesInARow: 4 };
const sampleStartedAt = Date.now() - 312_000;

const urlParams = new URLSearchParams(location.search);

const App = () => {
  const { i18n } = useTranslation();
  const [tab, setTab] = useState<TabKey>((urlParams.get('tab') as TabKey) ?? 'match');
  const [lang, setLang] = useState<Lang>((urlParams.get('lang') as Lang) ?? 'ro');
  const [theme, setTheme] = useState<Theme>((urlParams.get('theme') as Theme) ?? 'light');
  const [scoreA, setScoreA] = useState(Number(urlParams.get('a') ?? 0));
  const [scoreB, setScoreB] = useState(Number(urlParams.get('b') ?? 0));
  const [status, setStatus] = useState<'pending' | 'live'>(urlParams.get('a') ? 'live' : 'pending');
  const [confirmStop, setConfirmStop] = useState(urlParams.get('confirm') === '1');
  const [toastMessage, setToastMessage] = useState('');

  const totalPoints = scoreA + scoreB;
  const servesInARow = sampleSettings.servesInARow;
  const serveOrder = ['p1', 'p3', 'p2', 'p4'];
  const namesById: Record<string, string> = { p1: 'Ana', p2: 'Mihai', p3: 'Ioana', p4: 'Radu' };
  const serverId =
    totalPoints < sampleSettings.targetPoints ? serveOrder[Math.floor(totalPoints / servesInARow) % 4] : null;

  const match: MatchView = {
    number: 1,
    status,
    teamA: { players: [playerName('p1', 'Ana'), playerName('p2', 'Mihai')], score: scoreA, coupleMatch: true },
    teamB: { players: [playerName('p3', 'Ioana'), playerName('p4', 'Radu')], score: scoreB, coupleMatch: true },
    target: sampleSettings.targetPoints,
    startedAt: status === 'live' ? sampleStartedAt : null,
    serve: serverId
      ? { playerId: serverId, name: namesById[serverId], serveNo: (totalPoints % servesInARow) + 1, of: servesInARow }
      : null,
    sittingOut: [playerName('p5', 'Elena'), playerName('p6', 'Andrei')],
    confirmStop,
    next: { teamA: 'Elena & Mihai', teamB: 'Andrei & Ioana' },
    last: null,
    allPairsPlayed: false,
  };

  const court: CourtView = {
    courtStartedAt: status === 'live' ? sampleStartedAt : null,
    courtStoppedAt: null,
    courtMinutes: sampleSettings.courtMinutes,
    matchesPlayed: 0,
    pairsPlayed: 0,
    pairsTotal: 15,
    stillFit: '—',
  };
  const actions: MatchActions = {
    onPoint: (side) => {
      setStatus('live');
      if (totalPoints < sampleSettings.targetPoints) (side === 'a' ? setScoreA : setScoreB)((score) => score + 1);
    },
    onMinus: (side) => (side === 'a' ? setScoreA : setScoreB)((score) => Math.max(0, score - 1)),
    onStart: () => setStatus('live'),
    onStop: () => setConfirmStop(totalPoints < sampleSettings.targetPoints),
    onConfirmStop: () => setConfirmStop(false),
    onCancelStop: () => setConfirmStop(false),
    onReshuffle: () => setToastMessage('Reshuffled'),
    onRotateServe: () => setToastMessage('Server changed'),
    onStartCourtClock: () => setToastMessage('Court time started'),
    onStopCourtClock: () => setToastMessage('Court time stopped'),
    onChangeCourtStart: () => setToastMessage('Court start time changed'),
  };

  useEffect(() => {
    void i18n.changeLanguage(lang);
  }, [lang, i18n]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(() => {
    if (toastMessage === '') return;
    const timer = setTimeout(() => setToastMessage(''), 2000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  return (
    <AppShell
      tab={tab}
      onTab={setTab}
      lang={lang}
      onLang={setLang}
      theme={theme}
      onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      toast={<Toast message={toastMessage} visible={toastMessage !== ''} />}
    >
      {tab === 'match' && <MatchScreen match={match} court={court} actions={actions} showSampleNote />}
    </AppShell>
  );
};

export default App;
