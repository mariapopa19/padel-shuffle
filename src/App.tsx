import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppShell, type Theme } from './app/AppShell';
import type { TabKey } from './app/TabBar';
import type { Lang } from './i18n';
import { Toast } from './ui/Toast';
import { MatchScreen } from './features/match/MatchScreen';
import type { CourtView, MatchActions, MatchView } from './features/match/types';
import { ScheduleScreen } from './features/schedule/ScheduleScreen';
import type { PlayerRowData, SettingsData } from './features/players/types';
import type { ScheduleItem } from './features/schedule/types';
import { PlayerScreen } from './features/players/PlayersScreen';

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
  const [players, setPlayers] = useState<PlayerRowData[]>([
    { id: 'p1', name: 'Ana', gender: 'F', partnerId: 'p2' },
    { id: 'p2', name: 'Mihai', gender: 'M', partnerId: 'p1' },
    { id: 'p3', name: 'Ioana', gender: 'F', partnerId: 'p4' },
    { id: 'p4', name: 'Radu', gender: 'M', partnerId: 'p3' },
    { id: 'p5', name: 'Elena', gender: 'F', partnerId: null },
    { id: 'p6', name: 'Andrei', gender: 'M', partnerId: null },
  ]);
  const [settings, setSettings] = useState<SettingsData>({
    courtMinutes: 60,
    targetPoints: 16,
    servesInARow: 4,
    avoidMenVsWomen: false,
  });
  const [confirmNew, setConfirmNew] = useState(false);

  const scheduleItems: ScheduleItem[] = [
    {
      id: 'm1',
      kind: 'done',
      teamA: 'Ana & Mihai',
      teamB: 'Ioana & Radu',
      scoreA: 16,
      scoreB: 12,
      sittingOut: ['Elena', 'Andrei'],
    },
    { id: 'm2', kind: 'live', teamA: 'Elena & Mihai', teamB: 'Andrei & Ioana', sittingOut: ['Ana', 'Radu'] },
    { id: 'm3', kind: 'pending', teamA: 'Ana & Radu', teamB: 'Elena & Andrei', sittingOut: ['Mihai', 'Ioana'] },
  ];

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
      {tab === 'schedule' && (
        <ScheduleScreen
          items={scheduleItems}
          fullRoundAt={null}
          pairs={[
            { key: 'a', label: 'Ana & Mihai', state: 'played', times: 1 },
            { key: 'b', label: 'Ana & Ioana', state: 'planned', times: 0 },
            { key: 'c', label: 'Ana & Radu', state: 'none', times: 0 },
          ]}
          pairsPlayed={1}
          onRegenerate={() => setToastMessage('Replanned')}
        />
      )}
      {tab === 'players' && (
        <PlayerScreen
          players={players}
          settings={settings}
          confirmingNew={confirmNew}
          showSampleNote
          onAdd={() =>
            setPlayers((list) => [...list, { id: `p${Date.now()}`, name: '', gender: 'F', partnerId: null }])
          }
          rowHandlers={(id) => ({
            onRename: (name) =>
              setPlayers((currentList) =>
                currentList.map((player) => (player.id === id ? { ...player, name } : player)),
              ),
            onGender: (gender) =>
              setPlayers((currentList) =>
                currentList.map((player) => (player.id === id ? { ...player, gender } : player)),
              ),
            onCouple: (partnerId) =>
              setPlayers((currentList) =>
                currentList.map((player) => (player.id === id ? { ...player, partnerId } : player)),
              ),
            onRemove: () => setPlayers((currentList) => currentList.filter((player) => player.id !== id)),
          })}
          onSettings={setSettings}
          onNew={() => setConfirmNew(true)}
          onConfirmNew={() => setConfirmNew(false)}
          onCancelNew={() => setConfirmNew(false)}
        />
      )}
    </AppShell>
  );
};

export default App;
