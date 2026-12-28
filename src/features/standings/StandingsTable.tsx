import { useTranslation } from 'react-i18next';
import { Card } from '../../ui/Card';
import { Segmented } from '../../ui/Segmented';
import type { SortBy, StandingRow } from './types';

type Props = {
  rows: StandingRow[];
  sortBy: SortBy;
  onSort: (sortBy: SortBy) => void;
};

const CELL_CLASS = 'border-b border-line px-1.5 py-[9px]';
const NUMBER_CELL_CLASS = `${CELL_CLASS} text-right whitespace-nowrap`;
const NAME_CELL_CLASS = `${CELL_CLASS} w-full text-left [overflow-wrap:anywhere]`;

/** Points difference as "+3", "−2" or "0" (with a real minus sign). */
const formatPointsDifference = (row: StandingRow) => {
  const difference = row.pointsFor - row.pointsAgainst;
  if (difference > 0) return `+${difference}`;
  if (difference < 0) return `−${-difference}`;
  return '0';
};

export const StandingsTable = ({ rows, sortBy, onSort }: Props) => {
  const { t } = useTranslation();
  return (
    <Card>
      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="m-0 font-display text-title leading-[1.1] font-bold">{t('standings')}</h2>
        <Segmented
          value={sortBy}
          onChange={onSort}
          options={[
            { value: 'pts', label: t('sortTotal') },
            { value: 'avg', label: t('sortAvg') },
          ]}
        />
      </div>
      <table className="w-full border-collapse tabular-nums">
        <thead>
          <tr className="text-label text-muted [&>th]:font-semibold">
            <th className={NUMBER_CELL_CLASS}>#</th>
            <th className={NAME_CELL_CLASS}>{t('player')}</th>
            <th className={NUMBER_CELL_CLASS}>{t('mp')}</th>
            <th className={NUMBER_CELL_CLASS}>{t('pts')}</th>
            <th className={NUMBER_CELL_CLASS}>{t('diff')}</th>
            <th className={NUMBER_CELL_CLASS}>{t('avg')}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.id} className={index === 0 ? 'font-bold' : ''}>
              <td className={NUMBER_CELL_CLASS}>{index + 1}</td>
              <td className={NAME_CELL_CLASS}>{row.name}</td>
              <td className={NUMBER_CELL_CLASS}>{row.matches}</td>
              <td className={NUMBER_CELL_CLASS}>{row.pointsFor}</td>
              <td className={NUMBER_CELL_CLASS}>{formatPointsDifference(row)}</td>
              <td className={NUMBER_CELL_CLASS}>{row.avg.toFixed(1)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
};
