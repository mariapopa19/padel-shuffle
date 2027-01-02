export type FigureId = 'court' | 'serve' | 'walls' | 'fence' | 'serveBar';
export type RuleSetId = 'americano' | 'classic';

export type RuleSection = {
  id: string;
  figure?: FigureId;
  steps?: number;
  bullets?: number;
  foot?: boolean;
  namespace: RuleSetId | 'basics';
};

export type RuleSet = {
  id: RuleSetId;
  sections: RuleSection[];
};

export type FigureProps = { target: number; serves: number };
