/** Everything the Match screen shows. The store builds this with selectors; the screen only renders it. */
export type Side = 'a' | 'b';

export type PlayerName = { id: string; name: string };

export type TeamView = {
  players: [PlayerName, PlayerName];
  score: number;
  /** True when this team is a couple playing its first match together. */
  coupleMatch: boolean;
};

export type ServeView = { playerId: string; name: string; serveNo: number; of: number } | null;

export type MatchView = {
  number: number;
  status: 'pending' | 'live';
  teamA: TeamView;
  teamB: TeamView;
  target: number;
  startedAt: number | null;
  serve: ServeView;
  sittingOut: PlayerName[];
  confirmStop: boolean;
  next: { teamA: string; teamB: string } | null;
  last: { teamA: string; teamB: string; scoreA: number; scoreB: number; duration: string } | null;
  allPairsPlayed: boolean;
};

export type CourtView = {
  courtStartedAt: number | null;
  /** Set when someone pressed Stop; the clock then shows the time left at that moment. */
  courtStoppedAt: number | null;
  courtMinutes: number;
  matchesPlayed: number;
  pairsPlayed: number;
  pairsTotal: number;
  stillFit: string; // "~4" or "—", computed by the store
};

export type MatchActions = {
  onPoint: (side: Side) => void;
  onMinus: (side: Side) => void;
  onStart: () => void;
  onStop: () => void;
  onConfirmStop: () => void;
  onCancelStop: () => void;
  onReshuffle: () => void;
  onRotateServe: () => void;
  onStartCourtClock: () => void; // also starts it again after Stop or after the time is up
  onStopCourtClock: () => void;
  onChangeCourtStart: (startedAt: number) => void;
};
