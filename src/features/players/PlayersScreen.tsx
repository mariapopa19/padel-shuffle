import { NewSessionCard } from './NewSessionCard';
import { PlayersCard } from './PlayersCard';
import { SettingsCard } from './SettingsCard';
import type { Gender, PlayerRowData, SettingsData } from './types';

type Props = {
  players: PlayerRowData[];
  settings: SettingsData;
  confirmingNew: boolean;
  showSampleNote?: boolean;
  onAdd: () => void;
  rowHandlers: (id: string) => {
    onRename: (name: string) => void;
    onGender: (gender: Gender) => void;
    onCouple: (partnerId: string | null) => void;
    onRemove: () => void;
  };
  onSettings: (next: SettingsData) => void;
  onNew: () => void;
  onConfirmNew: () => void;
  onCancelNew: () => void;
};

export const PlayerScreen = ({
  players,
  settings,
  confirmingNew,
  showSampleNote,
  onAdd,
  rowHandlers,
  onSettings,
  onNew,
  onConfirmNew,
  onCancelNew,
}: Props) => (
  <>
    <PlayersCard players={players} showSampleNote={showSampleNote ?? false} onAdd={onAdd} rowHandlers={rowHandlers} />
    <SettingsCard settings={settings} onChange={onSettings} />
    <NewSessionCard confirming={confirmingNew} onNew={onNew} onConfirm={onConfirmNew} onCancel={onCancelNew} />
  </>
);
