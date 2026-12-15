import { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardTitle } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Note } from '../../ui/Text';
import type { ScheduleItem } from './types';

export type PairChip = {
  key: string;
  label: string; // "Ana & Ioana"
  state: 'played' | 'planned' | 'none';
  times: number;
};

type Props = {
  items: ScheduleItem[];
  /** Index of the match after which every partner pair has played (null = not yet). */
  fullRoundAt: number | null;
  pairs: PairChip[];
  pairsPlayed: number;
  onRegenerate: () => void;
};

const PAIR_CHIP_CLASSES: Record<PairChip['state'], string> = {
  played: 'border-transparent bg-ink text-bg',
  planned: 'border-ink',
  none: 'border-dashed border-line text-muted',
};

export const ScheduleScreen = ({ items, fullRoundAt, pairs, pairsPlayed, onRegenerate }: Props) => {
  const { t } = useTranslation();
  return (
    <>
      <Card>
        <CardTitle>{t('tabSched')}</CardTitle>
        <ul className="m-0 list-none p-0">
          {items.map((item, index) => {
            const isCurrent = item.kind === 'live' || item.kind === 'pending';
            return (
              <Fragment key={item.id}>
                <li
                  className={[
                    'grid grid-cols-[26px_minmax(0,1fr)_auto] items-center gap-2 border-b py-2.5',
                    isCurrent ? 'rounded-xl border-transparent bg-surface px-2' : 'border-line',
                  ].join(' ')}
                >
                  <span className="font-display text-lg font-bold text-muted">{index + 1}</span>
                  <div className={item.kind === 'done' ? 'opacity-75' : ''}>
                    {isCurrent && (
                      <span className="mr-1.5 inline-block rounded-full bg-ball px-[9px] py-px align-[2px] text-xs font-bold text-on-ball">
                        {item.kind === 'live' ? t('nowPlaying') : t('upNext')}
                      </span>
                    )}
                    <span className="font-semibold text-team-a">{item.teamA}</span>
                    {item.kind === 'done' ? (
                      <b className="mx-1 font-display text-[22px] font-bold whitespace-nowrap">
                        {item.scoreA}–{item.scoreB}
                      </b>
                    ) : (
                      <span className="mx-[5px] text-sm text-muted">{t('vs')}</span>
                    )}
                    <span className="font-semibold text-team-b">{item.teamB}</span>
                    {item.sittingOut.length > 0 && (
                      <span className="block text-[13px] text-muted">
                        {t('sittingN', { names: item.sittingOut.join(', ') })}
                      </span>
                    )}
                  </div>
                </li>
                {index === fullRoundAt && (
                  <li className="border-b-2 border-dashed border-line px-1 py-2.5 text-center text-[13px] font-semibold text-muted">
                    {t('roundDone')}
                  </li>
                )}
              </Fragment>
            );
          })}
        </ul>
        <Button label={t('replan')} onClick={onRegenerate} className="mt-2.5 w-full" />
        <Note>{t('schedNote')}</Note>
      </Card>

      <Card>
        <CardTitle subtitle={`${pairsPlayed}/${pairs.length}`}>{t('pairsT')}</CardTitle>
        <p className="m-0 flex flex-wrap gap-x-3.5 gap-y-1.5 text-label text-muted">
          <span>
            <i className="mr-1.25 inline-block size-3.5 rounded-full bg-ink align-[-2px]" />
            {t('legPlayed')}
          </span>
          <span>
            <i className="mr-1.25 inline-block size-3.5 rounded-full border-2 border-ink align-[-2px]" />
            {t('legPlanned')}
          </span>
          <span>
            <i className="mr-1.25 inline-block size-3.5 rounded-full border-2 border-dashed border-muted align-[-2px]" />
            {t('legNot')}
          </span>
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {pairs.map((pair) => (
            <span
              key={pair.key}
              className={`rounded-full border-2 px-3 py-1.25 text-sm font-semibold ${PAIR_CHIP_CLASSES[pair.state]}`}
            >
              {pair.label}
              {pair.state === 'played' && (
                <small className="ml-1.5 text-label opacity-75">{t('timesN', { count: pair.times })}</small>
              )}
            </span>
          ))}
        </div>
      </Card>
    </>
  );
};
