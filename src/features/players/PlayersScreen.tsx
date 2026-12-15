import { useTranslation } from 'react-i18next';
import { Card, CardTitle } from '../../ui/Card';
import { Stepper } from '../../ui/Stepper';
import { Segmented } from '../../ui/Segmented';
import { Note } from '../../ui/Text';
import { Button } from '../../ui/Button';
import { ConfirmBox } from '../../ui/ConfirmBox';
import {
  MAX_PLAYERS,
  SERVES_IN_A_ROW,
  TARGET_POINTS,
  type Gender,
  type PlayerRowData,
  type SettingsData,
} from './types';

const COURT_STEP = 5;
const MIN_COURT_MINUTES = 10;
const MAX_COURT_MINUTES = 300;

const FOCUS_CLASS = 'focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-team-a';
const FIELD_CLASS = `min-h-11 w-full rounded-[10px] border border-line bg-bg px-2.5 text-base ${FOCUS_CLASS}`;
const SETTING_ROW_CLASS =
  'flex flex-wrap items-center justify-between gap-2.5 border-t border-line py-2 first:border-t-0';

export const SettingsCard = ({
  settings,
  onChange,
}: {
  settings: SettingsData;
  onChange: (next: SettingsData) => void;
}) => {
  const { t } = useTranslation();
  const updateSetting = <K extends keyof SettingsData>(key: K, value: SettingsData[K]) =>
    onChange({ ...settings, [key]: value });
  return (
    <Card>
      <CardTitle>{t('settings')}</CardTitle>
      <div className={SETTING_ROW_CLASS}>
        <span>{t('courtTime')}</span>
        <Stepper
          value={t('minutesN', { count: settings.courtMinutes })}
          decrementLabel={t('minusMinutes', { count: COURT_STEP })}
          incrementLabel={t('plusMinutes', { count: COURT_STEP })}
          onDecrement={() =>
            updateSetting('courtMinutes', Math.max(MIN_COURT_MINUTES, settings.courtMinutes - COURT_STEP))
          }
          onIncrement={() =>
            updateSetting('courtMinutes', Math.min(MAX_COURT_MINUTES, settings.courtMinutes + COURT_STEP))
          }
        />
      </div>
      <div className={SETTING_ROW_CLASS}>
        <span>{t('target')}</span>
        <Segmented
          value={settings.targetPoints}
          onChange={(targetPoints) => updateSetting('targetPoints', targetPoints)}
          options={TARGET_POINTS.map((points) => ({ value: points, label: String(points) }))}
        />
      </div>
      <div className={SETTING_ROW_CLASS}>
        <span>{t('serves')}</span>
        <Segmented
          value={settings.servesInARow}
          onChange={(servesInARow) => updateSetting('servesInARow', servesInARow)}
          options={SERVES_IN_A_ROW.map((serves) => ({ value: serves, label: String(serves) }))}
        />
      </div>
      <label className={`${SETTING_ROW_CLASS} cursor-pointer`}>
        <span>{t('noMvW')}</span>
        <input
          type="checkbox"
          checked={settings.avoidMenVsWomen}
          onChange={(event) => updateSetting('avoidMenVsWomen', event.target.checked)}
          className={`m-0 size-[26px] accent-team-a ${FOCUS_CLASS}`}
        />
      </label>
    </Card>
  );
};

type PlayerRowProps = {
  player: PlayerRowData;
  index: number;
  otherPlayers: PlayerRowData[];
  onRename: (name: string) => void;
  onGender: (gender: Gender) => void;
  onCouple: (partnerId: string | null) => void;
  onRemove: () => void;
};

/** One editable player. Wide screens: one row. Phones (< 540px): name on top, gender + couple + delete below. */
export const PlayerRow = ({ player, index, otherPlayers, onRename, onGender, onCouple, onRemove }: PlayerRowProps) => {
  const { t } = useTranslation();
  return (
    <li
      className={[
        'grid grid-cols-[minmax(0,1.2fr)_auto_minmax(0,1fr)_44px] items-center gap-1.5',
        'max-[540px]:grid-cols-[minmax(0,1fr)_50px_44px] max-[540px]:border-b max-[540px]:border-line max-[540px]:pb-2.5',
        "max-[540px]:[grid-template-areas:'n_g_g'_'c_c_x']",
      ].join(' ')}
    >
      <input
        className={`${FIELD_CLASS} max-[540px]:[grid-area:n]`}
        value={player.name}
        placeholder={t('playerN', { number: index + 1 })}
        aria-label={t('playerN', { number: index + 1 })}
        maxLength={24}
        autoComplete="off"
        onChange={(event) => onRename(event.target.value)}
      />
      <div className="max-[540px]:[grid-area:g]">
        <Segmented
          value={player.gender}
          onChange={onGender}
          options={[
            { value: 'M', label: t('male'), ariaLabel: t('man') },
            { value: 'F', label: t('female'), ariaLabel: t('woman') },
          ]}
        />
      </div>
      <select
        className={`${FIELD_CLASS} max-[540px]:[grid-area:c]`}
        aria-label={t('couple')}
        value={player.partnerId ?? ''}
        onChange={(event) => onCouple(event.target.value || null)}
      >
        <option value="">{t('none')}</option>
        {otherPlayers.map((otherPlayer) => (
          <option key={otherPlayer.id} value={otherPlayer.id}>
            {t('coupleWith', { name: otherPlayer.name.trim() || '?' })}
          </option>
        ))}
      </select>
      <button
        type="button"
        aria-label={t('remove')}
        onClick={onRemove}
        className={`size-11 cursor-pointer rounded-[10px] bg-surface-2 text-[22px] max-[540px]:[grid-area:x] ${FOCUS_CLASS}`}
      >
        ×
      </button>
    </li>
  );
};

export const PlayersCard = ({
  players,
  showSampleNote,
  onAdd,
  rowHandlers,
}: {
  players: PlayerRowData[];
  showSampleNote: boolean;
  onAdd: () => void;
  rowHandlers: (playerId: string) => Omit<PlayerRowProps, 'player' | 'index' | 'otherPlayers'>;
}) => {
  const { t } = useTranslation();
  return (
    <Card>
      <CardTitle subtitle={`${players.length}/${MAX_PLAYERS}`}>{t('players')}</CardTitle>
      {showSampleNote && <Note className="mt-0 mb-2.5">{t('sample')}</Note>}
      <ul className="m-0 grid list-none gap-2 p-0">
        {players.map((player, index) => (
          <PlayerRow
            key={player.id}
            player={player}
            index={index}
            otherPlayers={players.filter((otherPlayer) => otherPlayer.id !== player.id)}
            {...rowHandlers(player.id)}
          />
        ))}
      </ul>
      <Button
        label={`+ ${t('add')}`}
        onClick={onAdd}
        disabled={players.length >= MAX_PLAYERS}
        className="mt-2.5 w-full"
      />
      <Note>{t('maxNote')}</Note>
    </Card>
  );
};

export const NewSessionCard = ({
  confirming,
  onNew,
  onConfirm,
  onCancel,
}: {
  confirming: boolean;
  onNew: () => void;
  onConfirm: () => void;
  onCancel: () => void;
}) => {
  const { t } = useTranslation();
  return (
    <Card>
      <CardTitle>{t('newSession')}</CardTitle>
      <Note className="m-0">{t('newHint')}</Note>
      {confirming ? (
        <div className="mt-2.5">
          <ConfirmBox
            message={t('confirmNew')}
            confirmLabel={t('confirmYes')}
            cancelLabel={t('cancel')}
            onConfirm={onConfirm}
            onCancel={onCancel}
          />
        </div>
      ) : (
        <Button variant="primary" label={t('newSession')} onClick={onNew} className="mt-2.5 w-full" />
      )}
    </Card>
  );
};
