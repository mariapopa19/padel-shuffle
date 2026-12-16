import { useTranslation } from 'react-i18next';
import { Segmented } from '../../ui/Segmented';
import type { Gender, PlayerRowData } from './types';

const FIELD_CLASS = `min-h-11 w-full rounded-[10px] border border-line bg-bg px-2.5 text-base focus-ring`;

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
        'phone:grid-cols-[minmax(0,1fr)_50px_44px] phone:border-b phone:border-line phone:pb-2.5',
        "phone:[grid-template-areas:'n_g_g'_'c_c_x']",
      ].join(' ')}
    >
      <input
        className={`${FIELD_CLASS} phone:[grid-area:n]`}
        value={player.name}
        placeholder={t('playerN', { number: index + 1 })}
        aria-label={t('playerN', { number: index + 1 })}
        maxLength={24}
        autoComplete="off"
        onChange={(event) => onRename(event.target.value)}
      />
      <div className="phone:[grid-area:g]">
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
        className={`${FIELD_CLASS} phone:[grid-area:c]`}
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
        className={`size-11 cursor-pointer rounded-[10px] bg-surface-2 text-[22px] phone:[grid-area:x] focus-ring`}
      >
        ×
      </button>
    </li>
  );
};
