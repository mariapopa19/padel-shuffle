export const TARGET_POINTS = [16, 24, 32] as const;
export const SERVES_IN_A_ROW = [2, 4] as const;
export const MAX_PLAYERS = 6;

export type Gender = 'M' | 'F';
export type PlayerRowData = { id: string; name: string; gender: Gender; partnerId: string | null };
export type SettingsData = {
  courtMinutes: number;
  targetPoints: (typeof TARGET_POINTS)[number];
  servesInARow: (typeof SERVES_IN_A_ROW)[number];
  avoidMenVsWomen: boolean;
};
