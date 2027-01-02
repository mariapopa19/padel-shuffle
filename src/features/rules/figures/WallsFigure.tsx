import { useTranslation } from 'react-i18next';

type Kind = 'glass' | 'mesh';

const LABEL_KEYS = {
  glass: { good: 'lIn', bad: 'lOut' },
  mesh: { good: 'lFenceIn', bad: 'lFenceOut' },
};

// Paths from the prototype: the good shot bounces first, the bad one does not.
const SHOTS = {
  glass: {
    good: 'M108 100Q240 10 352 129L429 92L398 80',
    bad: 'M108 100Q290 -5 428 86',
    cross: 'M420 78l16 16M436 78l-16 16',
  },
  mesh: {
    good: 'M108 100Q240 10 352 129L428 96L420 129',
    bad: 'M90 96Q62 40 32 78',
    cross: 'M38 62l16 16M54 62l-16 16',
  },
};

type PanelProps = { kind: Kind; good: boolean; y: number };

const Panel = ({ kind, good, y }: PanelProps) => {
  const { t } = useTranslation();
  const shot = SHOTS[kind];
  const wallClass = kind === 'glass' ? 'fill-glass' : 'fill-surface-2 stroke-muted';
  const wallDash = kind === 'mesh' ? '2 3' : undefined;
  return (
    <g transform={`translate(0 ${y})`}>
      <text x={30} y={22} className={`figure-text ${good ? 'fill-team-a' : 'fill-bad'}`}>
        {t(LABEL_KEYS[kind][good ? 'good' : 'bad'])}
      </text>
      <rect x={21} y={70} width={9} height={60} strokeDasharray={wallDash} className={wallClass} />
      <rect x={430} y={70} width={9} height={60} strokeDasharray={wallDash} className={wallClass} />
      <line x1={18} y1={130} x2={442} y2={130} strokeWidth={3} className="stroke-ink" />
      <line x1={230} y1={111} x2={230} y2={130} strokeWidth={4} className="stroke-ink" />
      <circle cx={98} cy={104} r={9} className="fill-team-a" />
      <circle cx={392} cy={104} r={9} className="fill-team-b" />
      {good ? (
        <>
          <path d={shot.good} fill="none" strokeWidth={3} className="stroke-team-a" />
          <circle cx={352} cy={128} r={5} className="fill-ink" />
        </>
      ) : (
        <>
          <path d={shot.bad} fill="none" strokeWidth={3} strokeDasharray="7 5" className="stroke-bad" />
          <path d={shot.cross} strokeWidth={3.5} className="stroke-bad" />
        </>
      )}
    </g>
  );
};

export const WallsFigure = ({ kind }: { kind: Kind }) => {
  const { t } = useTranslation();
  const keys = LABEL_KEYS[kind];
  return (
    <svg
      viewBox="0 0 460 310"
      role="img"
      aria-label={`${t(keys.good)}. ${t(keys.bad)}.`}
      className="block h-auto w-full"
    >
      <Panel kind={kind} good y={0} />
      <Panel kind={kind} good={false} y={160} />
    </svg>
  );
};
