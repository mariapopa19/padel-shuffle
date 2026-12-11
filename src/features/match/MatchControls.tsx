import { useTranslation } from 'react-i18next';
import { Button } from '../../ui/Button';
import type { MatchActions, MatchView } from './types';
import { ConfirmBox } from '../../ui/ConfirmBox';
import { Note } from '../../ui/Text';

const CONTROLS_CLASS = 'mt-3 grid gap-2 phone-land:m-0 phone-land:gap-1.5 phone-land:[grid-area:ctl]';

/** Bottom of the match screen: Start / Stop / confirm early stop. */
export const MatchControls = ({ view, actions }: { view: MatchView; actions: MatchActions }) => {
  const { t } = useTranslation();
  const totalPoints = view.teamA.score + view.teamB.score;
  const targetReached = totalPoints >= view.target;

  if (view.status === 'pending') {
    return (
      <div className={CONTROLS_CLASS}>
        <Button variant="go" size="xl" label={t('start')} onClick={actions.onStart} />
        <div className="grid grid-cols-2 gap-2">
          <Button label={t('reshuffle')} shortLabel={t('reshuffleS')} onClick={actions.onReshuffle} />
          <Button label={t('rot')} shortLabel={t('rotS')} onClick={actions.onRotateServe} />
        </div>
        <Note className="mt-0 mb-0 phone-land:hidden">{t('tapHint')}</Note>
      </div>
    );
  }

  if (view.confirmStop) {
    return (
      <div className={CONTROLS_CLASS}>
        <ConfirmBox
          message={t('confirmStop', { played: totalPoints, target: view.target })}
          confirmLabel={t('yes')}
          cancelLabel={t('no')}
          onConfirm={actions.onConfirmStop}
          onCancel={actions.onCancelStop}
        />
      </div>
    );
  }

  return (
    <div className={CONTROLS_CLASS}>
      {targetReached && (
        <p className="m-0 rounded-xl bg-ball px-3.5 py-2.5 font-semibold text-on-ball phone-land:hidden">
          {t('done16', { target: view.target })}
        </p>
      )}
      <Button variant="stop" size="xl" pulse={targetReached} label={t('stop')} onClick={actions.onStop} />
      {totalPoints === 0 && <Button label={t('rot')} shortLabel={t('rotS')} onClick={actions.onRotateServe} />}
    </div>
  );
};
