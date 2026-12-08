import { useTranslation } from 'react-i18next';
import { BallIcon } from '../../ui/icons';
import { Label } from '../../ui/basics';
import { formatDuration, useNow } from '../../shared/time';
import type { ServeView } from './types';

/** Count-up timer for the current match. Only this component re-renders every 500 ms. */
export const MatchTimer = ({ startedAt }: { startedAt: number | null }) => {
  const now = useNow(500);
  return <>{formatDuration(startedAt ? now - startedAt : 0)}</>;
};

const TILE_CLASS = 'rounded-xl px-3 py-2 phone-land:px-2.5 phone-land:py-[5px]';
const BIG_NUMBER_CLASS =
  'font-display text-[30px] leading-[1.1] font-bold whitespace-nowrap tabular-nums phone-land:text-[26px]';

/** Points x/16 · match time · who serves. Sideways, the serve tile hides (the ball is on the name). */
export const ScoreStrip = ({
  totalPoints,
  target,
  startedAt,
  serve,
}: {
  totalPoints: number;
  target: number;
  startedAt: number | null;
  serve: ServeView;
}) => {
  const { t } = useTranslation();
  const targetReached = totalPoints >= target;
  return (
    <div className="mt-2 grid grid-cols-[auto_auto_minmax(0,1fr)] gap-2 phone-land:m-0 phone-land:grid-cols-2 phone-land:gap-1.5 phone-land:[grid-area:strip]">
      <div className={`${TILE_CLASS} ${targetReached ? 'bg-ball text-on-ball **:text-on-ball' : 'bg-surface'}`}>
        <Label>{t('points')}</Label>
        <b className={BIG_NUMBER_CLASS}>
          {totalPoints}
          <small className="text-[.62em] font-semibold text-muted">/{target}</small>
        </b>
      </div>
      <div className={`${TILE_CLASS} bg-surface`}>
        <Label>{t('time')}</Label>
        <b className={BIG_NUMBER_CLASS}>
          <MatchTimer startedAt={startedAt} />
        </b>
      </div>
      <div className={`${TILE_CLASS} bg-surface phone-land:hidden`}>
        <Label>{t('serving')}</Label>
        <b className="flex items-center gap-1.5 font-display text-[23px] leading-[1.3] font-bold wrap-anywhere">
          {serve ? (
            <>
              <BallIcon />
              {serve.name}
              <small className="text-[.62em] font-semibold text-muted">
                {serve.serveNo}/{serve.of}
              </small>
            </>
          ) : (
            '—'
          )}
        </b>
      </div>
    </div>
  );
};
