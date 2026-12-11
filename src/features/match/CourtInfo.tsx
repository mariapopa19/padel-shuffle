import { formatDuration, useNow } from '../../shared/time';
import { SmallButton } from '../../ui/Button';
import { Label } from '../../ui/Text';
import type { CourtView } from './types';
import { useTranslation } from 'react-i18next';

const useCourtTimeLeft = (court: CourtView) => {
  const now = useNow(1000);
  const courtDurationMs = court.courtMinutes * 60_000;
  const timeLeftMs = court.courtStartedAt ? courtDurationMs - (now - court.courtStartedAt) : courtDurationMs;
  return { timeLeftMs, isOverTime: timeLeftMs < 0 };
};

const TILE_CLASS = 'rounded-xl bg-surface px-2.5 py-2 max-[440px]:px-[7px] max-[440px]:py-1.5';
const TILE_VALUE_CLASS =
  'font-display text-[23px] leading-[1.15] font-bold whitespace-nowrap tabular-nums max-[440px]:text-xl';

export const InfoTiles = ({ view }: { view: CourtView }) => {
  const { t } = useTranslation();
  const { timeLeftMs, isOverTime } = useCourtTimeLeft(view);

  return (
    <div className="mb-3 grid grid-cols-4 gap-1.5 max-[440px]:gap-1 phone-land:hidden">
      <div className={TILE_CLASS}>
        <Label>{isOverTime ? t('overTime') : t('courtLeft')}</Label>
        <b className={`${TILE_VALUE_CLASS} ${isOverTime ? 'text-bad' : ''}`}>{formatDuration(Math.abs(timeLeftMs))}</b>
      </div>
      <div className={TILE_CLASS}>
        <Label>{t('played')}</Label>
        <b className={TILE_VALUE_CLASS}>{view.matchesPlayed}</b>
      </div>
      <div className={TILE_CLASS}>
        <Label>{t('pairs')}</Label>
        <b className={TILE_VALUE_CLASS}>
          {view.pairsPlayed}/{view.pairsTotal}
        </b>
      </div>
      <div className={TILE_CLASS}>
        <Label>{t('fit')}</Label>
        <b className={TILE_VALUE_CLASS}>{view.stillFit}</b>
      </div>
    </div>
  );
};

export const CourtClockNote = ({ view, onStart }: { view: CourtView; onStart: () => void }) => {
  const { t } = useTranslation();
  if (view.courtStartedAt) return null;
  return (
    <p className="-mt-1 mb-2.5 flex flex-wrap items-center justify-between gap-2 text-sm text-muted phone-land:hidden">
      <span>{t('clockNote')}</span>
      <SmallButton label={t('clockNow')} onClick={onStart} />
    </p>
  );
};

const COMPACT_NUMBER_CLASS = 'font-display text-[19px] leading-[1.2] font-bold tabular-nums';

export const CompactCourtLine = ({ view }: { view: CourtView }) => {
  const { t } = useTranslation();
  const { timeLeftMs, isOverTime } = useCourtTimeLeft(view);
  return (
    <p className="m-0 hidden flex-wrap justify-between gap-x-2.5 gap-y-1 text-[15px] text-muted phone-land:flex phone-land:[grid-area:cl]">
      <span>
        {t('courtShort')}{' '}
        <b className={`${COMPACT_NUMBER_CLASS} ${isOverTime ? 'text-bad' : 'text-ink'}`}>
          {isOverTime ? '+' : ''}
          {formatDuration(Math.abs(timeLeftMs))}
        </b>
      </span>
      <span>
        {t('fit')} <b className={`${COMPACT_NUMBER_CLASS} text-ink`}>{view.stillFit}</b>
      </span>
    </p>
  );
};
