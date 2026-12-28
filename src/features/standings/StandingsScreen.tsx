import { HistoryCard } from './HistoryCard';
import { ShareCard } from './ShareCard';
import { StandingsTable } from './StandingsTable';
import type { HistoryItem, SortBy, StandingRow } from './types';

type Props = {
  rows: StandingRow[];
  sortBy: SortBy;
  history: HistoryItem[];
  summary: string;
  onSort: (sortBy: SortBy) => void;
  onSaveScore: (matchId: string, scoreA: number, scoreB: number) => void;
  onToast: (message: string) => void;
};

export const StandingsScreen = ({ rows, sortBy, history, summary, onSort, onSaveScore, onToast }: Props) => (
  <>
    <StandingsTable rows={rows} sortBy={sortBy} onSort={onSort} />
    <ShareCard summary={summary} disabled={history.length === 0} onToast={onToast} />
    <HistoryCard items={history} onSave={onSaveScore} />
  </>
);
