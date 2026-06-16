import { useCallback, useState } from 'react';
import type { AuthSession, ShoppingList } from '@bobcart/core';
import type { OnboardingPreferences } from '@bobcart/shared';
import {
  initialMainActionState,
  saveCurrentPlan,
  submitFeedback,
} from './main-actions';
import type { getMainAppModel } from './main-app-model';

type SaveResult = {
  ok: boolean;
  value?: { mealPlanId: string };
};

export type UserActionRepository = {
  saveMealPlan(
    userId: string,
    budgetCents: number,
    plan: ReturnType<typeof getMainAppModel>['plan'],
    shoppingList: ShoppingList,
  ): Promise<SaveResult>;
  submitFeedback(input: {
    userId: string;
    mealPlanId: string | null;
  }): Promise<{ ok: boolean }>;
};

export function useMainActions({
  actionRepository,
  model,
  preferences,
  session,
  shoppingList,
}: {
  actionRepository: UserActionRepository | null;
  model: ReturnType<typeof getMainAppModel>;
  preferences: OnboardingPreferences;
  session: AuthSession | null;
  shoppingList: ShoppingList;
}) {
  const [actions, setActions] = useState(initialMainActionState);

  const handleSavePlan = useCallback(async () => {
    let savedPlanId: string | null = null;
    if (actionRepository && session) {
      const result = await actionRepository.saveMealPlan(
        session.userId,
        preferences.budgetCents,
        model.plan,
        shoppingList,
      );
      if (result.ok) savedPlanId = result.value?.mealPlanId ?? null;
    }
    setActions((current) =>
      saveCurrentPlan(current, model.plan.title, savedPlanId),
    );
  }, [
    actionRepository,
    model.plan,
    preferences.budgetCents,
    session,
    shoppingList,
  ]);

  const handleSubmitFeedback = useCallback(async () => {
    if (actionRepository && session) {
      await actionRepository.submitFeedback({
        mealPlanId: actions.lastSavedPlanId,
        userId: session.userId,
      });
    }
    setActions((current) => submitFeedback(current));
  }, [actionRepository, actions.lastSavedPlanId, session]);

  return {
    actions,
    handleSavePlan,
    handleSubmitFeedback,
  };
}
