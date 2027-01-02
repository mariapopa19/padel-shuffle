import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { RuleSetId } from './types';
import { ruleSets } from './rulesets';
import { Segmented } from '../../ui/Segmented';
import { RuleSection } from './RuleSection';

type Props = { target: number; serves: number };

const jumpTo = (sectionId: string) =>
  document.getElementById(`rule-${sectionId}`)?.scrollIntoView({ behavior: 'smooth' });

export const RulesScreen = ({ target, serves }: Props) => {
  const { t } = useTranslation();
  const [ruleSetId, setRuleSetId] = useState<RuleSetId>(ruleSets[0].id);

  const ruleSet = ruleSets.find((set) => set.id === ruleSetId) ?? ruleSets[0];

  const chooseRuleSet = (id: RuleSetId) => {
    setRuleSetId(id);
    window.scrollTo({ top: 0 });
  };

  return (
    <>
      {ruleSets.length > 1 && (
        <div className="mb-3">
          <Segmented
            options={ruleSets.map((set) => ({ value: set.id, label: t(`ruleSetNames.${set.id}`) }))}
            value={ruleSetId}
            onChange={chooseRuleSet}
          />
        </div>
      )}
      <nav className="mb-3 flex flex-wrap gap-2">
        {ruleSet.sections.map((section) => (
          <button
            key={`${section.namespace}-${section.id}`}
            type="button"
            onClick={() => jumpTo(section.id)}
            className="min-h-11 cursor-pointer rounded-full bg-surface-2 px-3.5 text-small font-semibold focus-ring"
          >
            {t(`rules.${section.namespace}.${section.id}.title`)}
          </button>
        ))}
      </nav>
      {ruleSet.sections.map((section) => (
        <RuleSection key={`${section.namespace}-${section.id}`} section={section} target={target} serves={serves} />
      ))}
    </>
  );
};
