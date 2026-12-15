type ScheduleBase = { id: string; teamA: string; teamB: string; sittingOut: string[] };
export type ScheduleItem =
  (ScheduleBase & { kind: 'done'; scoreA: number; scoreB: number }) | (ScheduleBase & { kind: 'live' | 'pending' });
