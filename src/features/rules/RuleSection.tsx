import { useTranslation } from 'react-i18next';
import type { RuleSection as RuleSectionData } from './types';
import { FIGURES } from './figures';
import { Card, CardTitle } from '../../ui/Card';
import { Note } from '../../ui/Text';

const PLAYTOMIC_HELP_URL =
  '<https://playerhelp.playtomic.com/hc/en-gb/articles/19831532392081-How-to-upload-results-from-matches-played-outside-Playtomic>';

type Props = { section: RuleSectionData; target: number; serves: number };

export const RuleSection = ({ section, target, serves }: Props) => {
  const { t } = useTranslation();
  const base = `rules.${section.namespace}.${section.id}`;

  // Reads `<base>.<name>.0 … <count - 1>`; the count lives in the data file, the text in the JSON.
  const lines = (name: 'steps' | 'bullets', count = 0) =>
    Array.from({ length: count }, (_, index) => t(`${base}.${name}.${index}`, { target, serves }));
  const steps = lines('steps', section.steps);
  const bullets = lines('bullets', section.bullets);
  const Figure = section.figure ? FIGURES[section.figure] : null;

  return (
    <Card id={`rule-${section.id}`}>
      <CardTitle>{t(`${base}.title`)}</CardTitle>
      {Figure && <Figure target={target} serves={serves} />}
      {steps.length > 0 && (
        <ol className="mt-2.5 list-decimal pl-5.5">
          {steps.map((step) => (
            <li key={step} className="my-1.5">
              {step}
            </li>
          ))}
        </ol>
      )}
      {bullets.length > 0 && (
        <ul className="mt-2.5 list-disc pl-5.5">
          {bullets.map((bullet) => (
            <li key={bullet} className="my-1.5">
              {bullet}
            </li>
          ))}
        </ul>
      )}
      {section.foot && (
        <Note className="mt-2.5 mb-0">
          {t('ptMenus')}{' '}
          <a href={PLAYTOMIC_HELP_URL} target="_blank" rel="noreferrer" className="text-team-a underline">
            {t('ptHelp')}
          </a>
        </Note>
      )}
    </Card>
  );
};
