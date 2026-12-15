import type { CourtView, MatchActions, MatchView } from './types';
import { useWakeLock } from '../../shared/time';
import { CompactCourtLine, CourtClockRow, InfoTiles } from './CourtInfo';
import { Note } from '../../ui/Text';
import { useTranslation } from 'react-i18next';
import { TeamPanel } from './TeamPanel';
import { ScoreStrip } from './ScoreStrip';
import { Chip } from '../../ui/Chip';
import { MatchControls } from './MatchControls';

type Props = {
  match: MatchView;
  court: CourtView;
  actions: MatchActions;
  showSampleNote?: boolean;
};

/**
 * Portrait: one column (tiles, title, scoreboard, strip, sit-outs, controls, notes).
 * Sideways: `.match-layout` turns it into team A | middle column | team B (see index.css).
 * Every child that belongs in the middle column gets a grid-area: mh, strip, cl, sit, ctl.
 */
export const MatchScreen = ({ match, court, actions, showSampleNote }: Props) => {
  const { t } = useTranslation();
  useWakeLock(match.status === 'live');

  const totalPoints = match.teamA.score + match.teamB.score;
  const targetReached = totalPoints >= match.target;
  const isLive = match.status === 'live';

  return (
    <div className="match-layout">
      <InfoTiles view={court} />
      <CourtClockRow
        view={court}
        onStart={actions.onStartCourtClock}
        onStop={actions.onStopCourtClock}
        onChangeStart={actions.onChangeCourtStart}
      />
      {showSampleNote && <Note className="mt-0 mb-2 phone-land:hidden">{t('sample')}</Note>}

      <div className="mt-1 mb-2 flex flex-wrap items-baseline justify-between gap-2 phone-land:m-0 phone-land:[grid-area:mh]">
        <h1 className="m-0 font-display text-[32px] leading-[1.05] font-bold phone-land:text-2xl">
          {t('matchN', { number: match.number })}
        </h1>
        <span className="text-sm text-muted">{isLive ? t('live') : t('pending')}</span>
      </div>

      <div className="grid grid-cols-2 gap-2 phone-land:contents">
        <TeamPanel
          side="a"
          team={match.teamA}
          serve={match.serve}
          locked={targetReached}
          canMinus={isLive && match.teamA.score > 0}
          onPoint={() => actions.onPoint('a')}
          onMinus={() => actions.onMinus('a')}
        />
        <TeamPanel
          side="b"
          team={match.teamB}
          serve={match.serve}
          locked={targetReached}
          canMinus={isLive && match.teamB.score > 0}
          onPoint={() => actions.onPoint('b')}
          onMinus={() => actions.onMinus('b')}
        />
      </div>

      <ScoreStrip totalPoints={totalPoints} target={match.target} startedAt={match.startedAt} serve={match.serve} />
      <CompactCourtLine view={court} onStart={actions.onStartCourtClock} />

      {match.sittingOut.length > 0 && (
        <p className="mt-3 mb-0 flex flex-wrap items-center gap-1.5 phone-land:m-0 phone-land:gap-1 phone-land:[grid-area:sit]">
          <span className="mr-0.5 text-label text-muted">{t('sitting')}</span>
          {match.sittingOut.map((player) => (
            <Chip key={player.id}>{player.name}</Chip>
          ))}
        </p>
      )}

      <MatchControls view={match} actions={actions} />

      {match.next && (
        <Note className="mt-2 mb-0 phone-land:hidden">
          {t('afterThis')}: <span className="font-semibold text-team-a">{match.next.teamA}</span>
          <span className="mx-1.5 text-sm text-muted">{t('vs')}</span>
          <span className="font-semibold text-team-b">{match.next.teamB}</span>
        </Note>
      )}
      {match.last && (
        <Note className="mt-2 mb-0 phone-land:hidden">
          {t('last', {
            teamA: match.last.teamA,
            scoreA: match.last.scoreA,
            scoreB: match.last.scoreB,
            teamB: match.last.teamB,
            duration: match.last.duration,
          })}
        </Note>
      )}
      {match.allPairsPlayed && <Note className="mt-2 mb-0 phone-land:hidden">{t('allPairs')}</Note>}
    </div>
  );
};
