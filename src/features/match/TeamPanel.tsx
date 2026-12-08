import { useTranslation } from 'react-i18next';
import type { ServeView, Side, TeamView } from './types';
import { BallIcon } from '../../ui/icons';

type Props = {
  side: Side;
  team: TeamView;
  serve: ServeView;
  locked: boolean;
  canMinus: boolean;
  onPoint: () => void;
  onMinus: () => void;
};

/** Half of the scoreboard. The whole coloured area is the "+1" button; "−1" sits at the bottom. */
export const TeamPanel = ({ side, team, serve, locked, canMinus, onPoint, onMinus }: Props) => {
  const { t } = useTranslation();
  const teamNames = `${team.players[0].name} & ${team.players[1].name}`;
  return (
    <div
      className={[
        'relative min-h-[clamp(220px,37vh,350px)] rounded-[18px] text-white phone-land:min-h-0',
        side === 'a' ? 'bg-team-a phone-land:[grid-area:a]' : 'bg-team-b phone-land:[grid-area:b]',
      ].join(' ')}
    >
      <button
        type="button"
        onClick={locked ? undefined : onPoint}
        aria-disabled={locked}
        aria-label={`${t('addPt')}: ${teamNames}`}
        className={[
          'absolute inset-0 flex flex-col items-center justify-center gap-1.5 rounded-[18px] px-2 pt-3.5 pb-16.5 text-center',
          'phone-land:gap-1 phone-land:pt-2.5 phone-land:pb-15',
          'focus-visible:outline-4 focus-visible:outline-offset-[-6px] focus-visible:outline-ball',
          locked ? 'cursor-default' : 'cursor-pointer active:bg-white/12',
        ].join(' ')}
      >
        <span className="flex flex-col gap-0.5 text-lg leading-[1.2] font-semibold phone-land:text-[17px]">
          {team.players.map((player) => (
            <span key={player.id} className="inline-flex items-center justify-center gap-1.5 wrap-anywhere">
              {serve?.playerId === player.id && <BallIcon />}
              {player.name}
              {serve?.playerId === player.id && (
                <small className="hidden text-[13px] font-semibold opacity-85 phone-land:inline">
                  {serve.serveNo}/{serve.of}
                </small>
              )}
            </span>
          ))}
        </span>
        <span className="font-display text-[clamp(92px,27vw,150px)] leading-[.9] font-bold tabular-nums phone-land:text-[clamp(60px,31vh,150px)]">
          {team.score}
        </span>
        {team.coupleMatch && (
          <span className="rounded-full bg-white/22 px-2.5 py-0.75 text-[13px] font-semibold">{t('coupleTag')}</span>
        )}
      </button>
      <button
        type="button"
        onClick={onMinus}
        disabled={!canMinus}
        aria-label={t('minus')}
        className="absolute bottom-3 left-1/2 h-11 min-w-18 -translate-x-1/2 cursor-pointer rounded-[22px] bg-black/28 text-[19px] leading-none font-semibold text-white disabled:cursor-default disabled:opacity-35 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-team-a"
      >
        −1
      </button>
    </div>
  );
};
