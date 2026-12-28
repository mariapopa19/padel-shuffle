import { useTranslation } from 'react-i18next';
import { Card, CardTitle } from '../../ui/Card';
import { Segmented } from '../../ui/Segmented';
import { Stepper } from '../../ui/Stepper';
import { SERVES_IN_A_ROW, TARGET_POINTS, type SettingsData } from './types';

const COURT_STEP = 5;
const MIN_COURT_MINUTES = 10;
const MAX_COURT_MINUTES = 300;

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
          className={`m-0 size-6.5 accent-team-a focus-ring`}
        />
      </label>
    </Card>
  );
};
