import { useId } from 'react';
import {
  COURT_HEIGHT,
  COURT_WIDTH,
  WALL_THICKNESS,
  CORNER_GLASS,
  NET_OVERHANG,
  NET_X,
  SERVICE_LINE_FROM_END,
  FAR_SERVICE_LINE,
  CENTER_Y,
  MESH_WIDTH,
} from './geometry';

type Props = { originX: number; originY: number };

// The glass ends stick out past the corners, so they are taller than the court.
const END_GLASS_HEIGHT = COURT_HEIGHT + 2 * WALL_THICKNESS;

export const CourtBase = ({ originX, originY }: Props) => {
  const meshId = useId();
  return (
    <g transform={`translate(${originX} ${originY})`}>
      <defs>
        <pattern id={meshId} width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 0L6 6M6 0L0 6" className="stroke-muted" strokeWidth=".8" opacity=".55" />
        </pattern>
      </defs>
      <rect width={COURT_WIDTH} height={COURT_HEIGHT} className="fill-team-a" />
      <g className="stroke-white" strokeWidth="2.5" fill="none">
        <rect width={COURT_WIDTH} height={COURT_HEIGHT} />
        <path
          d={`M${SERVICE_LINE_FROM_END} ${0}V${COURT_HEIGHT}M${FAR_SERVICE_LINE} ${0}V${COURT_HEIGHT}M${SERVICE_LINE_FROM_END} ${CENTER_Y}H${FAR_SERVICE_LINE}`}
        />
      </g>
      <rect
        className="fill-glass"
        x={-WALL_THICKNESS}
        y={-WALL_THICKNESS}
        width={WALL_THICKNESS}
        height={END_GLASS_HEIGHT}
      />
      <rect
        className="fill-glass"
        x={COURT_WIDTH}
        y={-WALL_THICKNESS}
        width={WALL_THICKNESS}
        height={END_GLASS_HEIGHT}
      />
      {[-WALL_THICKNESS, COURT_HEIGHT].map((wallY) => (
        <g key={wallY}>
          <rect className="fill-glass" x={0} y={wallY} width={CORNER_GLASS} height={WALL_THICKNESS} />
          <rect
            className="fill-glass"
            x={COURT_WIDTH - CORNER_GLASS}
            y={wallY}
            width={CORNER_GLASS}
            height={WALL_THICKNESS}
          />
          <rect x={CORNER_GLASS} y={wallY} width={MESH_WIDTH} height={WALL_THICKNESS} fill={`url(#${meshId})`} />
        </g>
      ))}
      <line
        x1={NET_X}
        y1={-NET_OVERHANG}
        x2={NET_X}
        y2={COURT_HEIGHT + NET_OVERHANG}
        className="stroke-ink"
        strokeWidth="5"
      />
    </g>
  );
};
