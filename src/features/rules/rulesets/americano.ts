import type { RuleSection, RuleSet } from '../types';
import { padelBasics } from './padelBasics';

export const americanoSections: RuleSection[] = [
  { id: 'americano', namespace: 'americano', figure: 'serveBar', bullets: 7 },
  { id: 'playtomic', namespace: 'americano', steps: 4, bullets: 3, foot: true },
];

export const americano: RuleSet = {
  id: 'americano',
  sections: [...padelBasics, ...americanoSections],
};
