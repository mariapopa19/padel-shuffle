import type { ComponentType } from 'react';
import type { FigureId, FigureProps } from '../types';
import { CourtFigure } from './CourtFigure';
import { ServeFigure } from './ServeFigure';
import { WallsFigure } from './WallsFigure';
import { ServeBar } from './ServeBar';

export const FIGURES: Record<FigureId, ComponentType<FigureProps>> = {
  court: CourtFigure,
  serve: ServeFigure,
  walls: () => <WallsFigure kind="glass" />,
  fence: () => <WallsFigure kind="mesh" />,
  serveBar: ServeBar,
};
