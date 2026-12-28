export type StandingRow = {
  id: string;
  name: string;
  matches: number;
  pointsFor: number;
  pointsAgainst: number;
  avg: number;
};
export type HistoryItem = {
  id: string;
  teamA: string;
  teamB: string;
  scoreA: number;
  scoreB: number;
  duration: string;
};
export type SortBy = 'pts' | 'avg';
