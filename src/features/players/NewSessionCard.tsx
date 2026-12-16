import { useTranslation } from 'react-i18next';
import { Card, CardTitle } from '../../ui/Card';
import { Note } from '../../ui/Text';
import { ConfirmBox } from '../../ui/ConfirmBox';
import { Button } from '../../ui/Button';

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
