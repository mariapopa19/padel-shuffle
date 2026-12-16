import { useTranslation } from 'react-i18next';
import { Card, CardTitle } from '../../ui/Card';
import { PlayerRow } from './PlayerRow';
import { Button } from '../../ui/Button';
import { Note } from '../../ui/Text';
import { MAX_PLAYERS, type Gender, type PlayerRowData } from './types';

type PlayerRowProps = {
  player: PlayerRowData;
  index: number;
  otherPlayers: PlayerRowData[];
  onRename: (name: string) => void;
  onGender: (gender: Gender) => void;
  onCouple: (partnerId: string | null) => void;
  onRemove: () => void;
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
