import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { CourtBase } from './CourtBase';

export const ServeFigure = () => {
  const { t } = useTranslation();
  const arrowId = useId();

  return (
    <svg viewBox="0 0 460 280" role="img" aria-label={t('lTarget')} className="block h-auto w-full">
      <CourtBase originX={30} originY={30} />
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={7} markerHeight={7} orient="auto">
          <path d="M0 0L10 5L0 10z" className="fill-ball" />
        </marker>
      </defs>
      <rect x={230} y={30} width={139} height={100} opacity={0.85} className="fill-ball" />
      <text x={300} y={58} textAnchor="middle" className="fill-on-ball text-[16px] font-semibold">
        {t('lTarget')}
      </text>
      <path
        d="M68 188Q190 40 312 98"
        fill="none"
        strokeWidth={3.5}
        strokeDasharray="7 5"
        markerEnd={`url(#${arrowId})`}
        className="stroke-ball"
      />
      <circle cx={318} cy={102} r={7} fill="none" strokeWidth={2.5} className="stroke-ink" />
      <text x={318} y={122} textAnchor="middle" className="fill-ink text-small font-semibold">
        {t('lBounce')}
      </text>
      <circle cx={58} cy={196} r={11} strokeWidth={2.5} className="fill-team-b stroke-white" />
      <text x={58} y={266} textAnchor="middle" className="figure-text fill-ink">
        {t('lServer')}
      </text>
    </svg>
  );
};
