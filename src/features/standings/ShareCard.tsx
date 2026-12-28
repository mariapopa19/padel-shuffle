import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';

type Props = {
  summary: string;
  disabled: boolean;
  onToast: (message: string) => void;
};

export const ShareCard = ({ summary, disabled, onToast }: Props) => {
  const { t } = useTranslation();
  const [fallbackText, setFallbackText] = useState<string | null>(null);
  const shareSummary = async () => {
    try {
      // `navigator` is a browser global (window.navigator) that describes the user's
      // browser and device. It isn't imported or defined in this project.
      // `navigator.share` is the Web Share API, which opens the native share sheet.
      // Only some browsers support it, so we check that it exists before calling it.
      // If it's missing, we fall back to copying the text (navigator.clipboard).
      if (navigator.share) {
        await navigator.share({ text: summary });
        return;
      }

      await navigator.clipboard.writeText(summary);
      onToast(t('copied'));
    } catch {
      setFallbackText(summary);
      onToast(t('copyFail'));
    }
  };
  return (
    <Card>
      <Button variant="primary" label={t('copy')} disabled={disabled} onClick={shareSummary} className="w-full" />
      {fallbackText && (
        <textarea
          readOnly
          value={fallbackText}
          aria-label={t('copy')}
          className="mt-2.5 min-h-42.5 w-full rounded-[10px] border border-line bg-surface p-2.5 font-mono text-sm leading-[1.45]"
        />
      )}
    </Card>
  );
};
