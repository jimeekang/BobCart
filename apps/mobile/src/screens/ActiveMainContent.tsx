import type { AppLanguage } from '@bobcart/core';
import { CartTabContent } from './CartTabContent';
import { HomeTabContent } from './HomeTabContent';
import type { MainActionState } from './main-actions';
import type { getMainAppModel } from './main-app-model';
import type { MainTabKey } from './main-app-content';
import type { MainPreferenceSummary } from './main-preference-summary';
import { PlanTabContent } from './PlanTabContent';
import { SavedTabContent } from './SavedTabContent';

export function ActiveMainContent({
  actions,
  language,
  model,
  onSavePlan,
  onSubmitFeedback,
  onPriceEdit,
  onTogglePantryExcluded,
  preferenceSummary,
  tab,
}: {
  readonly actions: MainActionState;
  readonly language: AppLanguage;
  readonly model: ReturnType<typeof getMainAppModel>;
  readonly onPriceEdit: (itemId: string, priceCents: number) => void;
  readonly onSavePlan: () => void;
  readonly onSubmitFeedback: () => void;
  readonly onTogglePantryExcluded: (
    itemId: string,
    pantryExcluded: boolean,
  ) => void;
  readonly preferenceSummary: MainPreferenceSummary;
  readonly tab: MainTabKey;
}) {
  if (tab === 'plan') {
    return (
      <PlanTabContent
        language={language}
        model={model}
        onSavePlan={onSavePlan}
      />
    );
  }
  if (tab === 'cart') {
    return (
      <CartTabContent
        language={language}
        model={model}
        onPriceEdit={onPriceEdit}
        onTogglePantryExcluded={onTogglePantryExcluded}
      />
    );
  }
  if (tab === 'saved') {
    return (
      <SavedTabContent
        actions={actions}
        language={language}
        onSubmitFeedback={onSubmitFeedback}
      />
    );
  }
  return (
    <HomeTabContent
      language={language}
      model={model}
      preferenceSummary={preferenceSummary}
    />
  );
}
