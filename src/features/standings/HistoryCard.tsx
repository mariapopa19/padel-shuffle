import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { HistoryItem } from './types';
import { Card, CardTitle } from '../../ui/Card';
import { Note } from '../../ui/Text';
import { SmallButton } from '../../ui/Button';

type Props = {
  items: HistoryItem[];
  onSave: (matchId: string, scoreA: number, scoreB: number) => void;
};

const SCORE_INPUT_CLASS = 'min-h-11 w-[72px] rounded-[10px] border border-line bg-bg px-2 text-base';

export const HistoryCard = ({ items, onSave }: Props) => {
  const { t } = useTranslation();
  const [editingMatchId, setEditingMatchId] = useState<string | null>(null);
  const [draftScore, setDraftScore] = useState({ scoreA: 0, scoreB: 0 });

  return (
    <Card>
      <CardTitle>{t('history')}</CardTitle>
      {items.length === 0 && <Note className="m-0">{t('noMatches')}</Note>}
      <ul className="m-0 list-none p-0">
        {items.map((match, index) => (
          <li
            key={match.id}
            className="grid grid-cols-[26px_minmax(0,1fr)_auto] items-center gap-2 border-b border-line py-2.5 last:border-b-0"
          >
            <span className="font-display text-lg font-bold text-muted">{index + 1}</span>
            {editingMatchId === match.id ? (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="font-semibold text-team-a">
                    {match.teamA}{' '}
                    <input
                      type="number"
                      min={0}
                      inputMode="numeric"
                      className={SCORE_INPUT_CLASS}
                      value={draftScore.scoreA}
                      onChange={(event) => setDraftScore({ ...draftScore, scoreA: Number(event.target.value) })}
                    />
                  </label>
                  <label className="font-semibold text-team-b">
                    {match.teamB}{' '}
                    <input
                      type="number"
                      min={0}
                      inputMode="numeric"
                      className={SCORE_INPUT_CLASS}
                      value={draftScore.scoreB}
                      onChange={(event) => setDraftScore({ ...draftScore, scoreB: Number(event.target.value) })}
                    />
                  </label>
                </div>
                <span className="flex flex-wrap gap-2">
                  <SmallButton
                    label={t('save')}
                    onClick={() => {
                      onSave(match.id, draftScore.scoreA, draftScore.scoreB);
                      setEditingMatchId(null);
                    }}
                  />
                  <SmallButton label={t('cancel')} onClick={() => setEditingMatchId(null)} />
                </span>
              </>
            ) : (
              <>
                <div>
                  <span className="font-semibold text-team-a">{match.teamA}</span>
                  <b className="mx-1 font-display text-title font-bold whitespace-nowrap">
                    {match.scoreA}–{match.scoreB}
                  </b>
                  <span className="font-semibold text-team-b">{match.teamB}</span>
                  <span className="block text-label text-muted">{match.duration}</span>
                </div>
                <SmallButton
                  label={t('edit')}
                  onClick={() => {
                    setDraftScore({ scoreA: match.scoreA, scoreB: match.scoreB });
                    setEditingMatchId(match.id);
                  }}
                />
              </>
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
};
