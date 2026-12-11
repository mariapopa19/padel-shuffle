import { useTranslation } from 'react-i18next';
import { formatDuration, formatTimeOfDay, parseTimeOfDay, useNow } from '../../shared/time';
import { SmallButton } from '../../ui/Button';
import { Label } from '../../ui/Text';
import type { CourtView } from './types';
import { useState } from 'react';

type CourtClockState = 'notStarted' | 'running' | 'stopped' | 'timeUp';

const useCourtClock = (court: CourtView): { state: CourtClockState; timeLeftMs: number } => {
  const now = useNow(1000);
  const durationMs = court.courtMinutes * 60_000;
  if (!court.courtStartedAt) return { state: 'notStarted', timeLeftMs: durationMs };
  const clockEnd = court.courtStoppedAt ?? now;
  const timeLeftMs = Math.max(0, court.courtStartedAt + durationMs - clockEnd);
  if (court.courtStoppedAt) return { state: 'stopped', timeLeftMs };
  return { state: timeLeftMs === 0 ? 'timeUp' : 'running', timeLeftMs };
};

/** The first tile's label in each state. */
const CLOCK_LABEL_KEY: Record<CourtClockState, string> = {
  notStarted: 'courtLeft',
  running: 'courtLeft',
  stopped: 'clockStopped',
  timeUp: 'courtUp',
};

const TILE_CLASS = 'rounded-xl bg-surface px-2.5 py-2 small-phone:px-[7px] small-phone:py-1.5';
const TILE_VALUE_CLASS =
  'font-display text-tile leading-[1.15] font-bold whitespace-nowrap tabular-nums small-phone:text-xl';

export const InfoTiles = ({ view }: { view: CourtView }) => {
  const { t } = useTranslation();
  const { state, timeLeftMs } = useCourtClock(view);

  return (
    <div className="mb-3 grid grid-cols-4 gap-1.5 small-phone:gap-1 phone-land:hidden">
      <div className={TILE_CLASS}>
        <Label>{t(CLOCK_LABEL_KEY[state])}</Label>
        <b className={`${TILE_VALUE_CLASS} ${state === 'timeUp' ? 'text-bad' : ''}`}>{formatDuration(timeLeftMs)}</b>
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

const CLOCK_ROW_CLASS =
  '-mt-1 mb-2.5 flex flex-wrap items-center justify-between gap-2 text-sm text-muted phone-land:hidden';
const CLOCK_BUTTONS_CLASS = 'flex items-center gap-1.5';

type CourtClockRowProps = {
  view: CourtView;
  onStart: () => void;
  onStop: () => void;
  onChangeStart: (startedAt: number) => void;
};

/**
 * Court clock row above the match (portrait only):
 * - not started: "Court time starts with match 1…"   [Start court time]
 * - running:     "Court time started at 19:05"       [Change] [Stop]
 * - stopped:     "Court time stopped at 19:52"       [Start court time]
 * - time up:     "Court time ended at 20:05"         [Start court time]
 * [Change] swaps the row for a time field             [Save] [Cancel]
 */

export const CourtClockRow = ({ view, onStart, onStop, onChangeStart }: CourtClockRowProps) => {
  const { t } = useTranslation();
  const { state } = useCourtClock(view);
  // Editing only matters to this row, so it lives here and not in the store.
  const [isEditing, setIsEditing] = useState(false);
  const [startInput, setStartInput] = useState('');

  const startEditing = (startedAt: number) => {
    setStartInput(formatTimeOfDay(startedAt));
    setIsEditing(true);
  };
  const saveStart = () => {
    const startedAt = parseTimeOfDay(startInput, Date.now());
    if (startedAt !== null) onChangeStart(startedAt);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <p className={CLOCK_ROW_CLASS}>
        <label htmlFor="court-start">{t('clockStartedAt')}</label>
        <span className={CLOCK_BUTTONS_CLASS}>
          <input
            id="court-start"
            type="time"
            value={startInput}
            onChange={(event) => setStartInput(event.target.value)}
            className="min-h-10 rounded-[10px] border border-line bg-bg px-2 text-ink focus-ring"
          />
          <SmallButton label={t('save')} onClick={saveStart} />
          <SmallButton label={t('cancel')} onClick={() => setIsEditing(false)} />
        </span>
      </p>
    );
  }

  if (!view.courtStartedAt) {
    return (
      <p className={CLOCK_ROW_CLASS}>
        <span>{t('clockNote')}</span>
        <SmallButton label={t('clockNow')} onClick={onStart} />
      </p>
    );
  }

  if (view.courtStoppedAt || state === 'timeUp') {
    const endedText = view.courtStoppedAt
      ? t('clockStoppedAt', { time: formatTimeOfDay(view.courtStoppedAt) })
      : t('clockEndedAt', { time: formatTimeOfDay(view.courtStartedAt + view.courtMinutes * 60_000) });
    return (
      <p className={CLOCK_ROW_CLASS}>
        <span>{endedText}</span>
        <SmallButton label={t('clockNow')} onClick={onStart} />
      </p>
    );
  }

  const startedAt = view.courtStartedAt;
  return (
    <p className={CLOCK_ROW_CLASS}>
      <span>{t('clockFrom', { time: formatTimeOfDay(startedAt) })}</span>
      <span className={CLOCK_BUTTONS_CLASS}>
        <SmallButton label={t('clockEdit')} onClick={() => startEditing(startedAt)} />
        <SmallButton label={t('clockStop')} onClick={onStop} />
      </span>
    </p>
  );
};

const COMPACT_NUMBER_CLASS = 'font-display text-[19px] leading-[1.2] font-bold tabular-nums';

export const CompactCourtLine = ({ view, onStart }: { view: CourtView; onStart: () => void }) => {
  const { t } = useTranslation();
  const { state, timeLeftMs } = useCourtClock(view);
  const isClockIdle = state === 'notStarted' || state === 'stopped';
  return (
    <p className="m-0 hidden flex-wrap justify-between gap-x-2.5 gap-y-1 text-small text-muted phone-land:flex phone-land:[grid-area:cl]">
      {isClockIdle ? (
        <SmallButton label={t('clockNowS')} onClick={onStart} />
      ) : (
        <span>
          {t('courtShort')}{' '}
          <b className={`${COMPACT_NUMBER_CLASS} ${state === 'timeUp' ? 'text-bad' : 'text-ink'}`}>
            {formatDuration(timeLeftMs)}
          </b>
        </span>
      )}
      <span>
        {t('fit')} <b className={`${COMPACT_NUMBER_CLASS} text-ink`}>{view.stillFit}</b>
      </span>
    </p>
  );
};
