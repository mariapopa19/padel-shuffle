import { useTranslation } from 'react-i18next';
import { CourtBase } from './CourtBase';

export const CourtFigure = () => {
  const { t } = useTranslation();
  const [boxTop, boxBottom] = t('lSB').split('|'); // `|` is our line-break marker

  return (
    <svg viewBox="0 0 460 290" role="img" aria-label={t('lDim')} className="block h-auto w-full">
      <CourtBase originX={30} originY={40} />
      <text x={22} y={26} className="figure-text fill-ink">
        {t('lGlass')}
      </text>
      <text x={170} y={26} textAnchor="middle" className="figure-text fill-ink">
        {t('lMesh')}
      </text>
      <text x={240} y={26} className="figure-text fill-ink">
        {t('lNet')}
      </text>
      <text x={160} y={88} textAnchor="middle" className="fill-white text-[16px] font-semibold">
        {boxTop}
        <tspan x={160} dy={19}>
          {boxBottom}
        </tspan>
      </text>
      <text x={91} y={280} textAnchor="middle" className="figure-text fill-ink">
        {t('lSL')}
      </text>
      <text x={369} y={280} textAnchor="middle" className="figure-text fill-ink">
        {t('lDim')}
      </text>
    </svg>
  );
};
