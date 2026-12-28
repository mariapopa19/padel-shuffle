import type { RuleSection } from '../types';

export const padelBasics: RuleSection[] = [
  { id: 'court', namespace: 'basics', figure: 'court', bullets: 3 },
  { id: 'serve', namespace: 'basics', figure: 'serve', bullets: 6 },
  { id: 'rally', namespace: 'basics', figure: 'walls', bullets: 6 },
  { id: 'fence', namespace: 'basics', figure: 'fence', bullets: 7 },
];
