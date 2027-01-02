import type { FigureProps } from '../types';
import { serveRanges, serveSlot, type ServeRange } from './serveRanges';

const SLOTS = [
  { label: 'A1', color: 'bg-team-a' },
  { label: 'B1', color: 'bg-team-b' },
  { label: 'A2', color: 'bg-team-a-soft' },
  { label: 'B2', color: 'bg-team-b-soft' },
];

const formatRanges = (ranges: ServeRange[]) =>
  ranges.map(([from, to]) => (from === to ? `${from}` : `${from}–${to}`)).join(', ');

export const ServeBar = ({ target, serves }: FigureProps) => {
  const ranges = serveRanges(target, serves);
  return (
    <>
      <div aria-hidden="true" className="mt-1.5 grid auto-cols-fr grid-flow-col gap-0.75">
        {Array.from({ length: target }, (_, index) => (
          <i key={index} className={`block h-7.5 rounded-sm ${SLOTS[serveSlot(index + 1, serves)].color}`} />
        ))}
      </div>
      <ul className="mt-2 flex list-none flex-wrap gap-x-4 gap-y-1.5 p-0 text-small">
        {SLOTS.map((slot, index) => (
          <li key={slot.label} className="inline-flex items-center gap-1.5">
            <i className={`block size-4 rounded-sm ${slot.color}`} />
            <b>{slot.label}</b> {formatRanges(ranges[index])}
          </li>
        ))}
      </ul>
    </>
  );
};
