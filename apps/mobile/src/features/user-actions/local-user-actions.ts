import { Result, type ResultShape } from '@bobcart/shared';
import type { ShoppingList, WeeklyPlan } from '@bobcart/core';

type LocalActionStorage = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
};

type StoredActions = {
  feedback: {
    comment: string;
    mealPlanId: string | null;
    reason: string;
    userId: string;
  }[];
  plans: {
    budgetCents: number;
    id: string;
    itemCount: number;
    shoppingListId: string;
    title: string;
    totalCents: number;
    userId: string;
  }[];
};

const storageKey = 'bobcart.localTestUserActions.v1';

export class LocalUserActionRepository {
  constructor(private readonly storage: LocalActionStorage) {}

  async saveMealPlan(
    userId: string,
    budgetCents: number,
    plan: WeeklyPlan,
    shoppingList: ShoppingList,
  ): Promise<ResultShape<{ mealPlanId: string; shoppingListId: string }>> {
    const current = await this.load();
    const mealPlanId = `local_plan_${current.plans.length + 1}`;
    const shoppingListId = `local_list_${current.plans.length + 1}`;
    current.plans.push({
      budgetCents,
      id: mealPlanId,
      itemCount: shoppingList.groups.reduce(
        (sum, group) => sum + group.items.length,
        0,
      ),
      shoppingListId,
      title: plan.title,
      totalCents: shoppingList.estimatedTotalCents,
      userId,
    });
    await this.save(current);
    return Result.ok({ mealPlanId, shoppingListId });
  }

  async submitFeedback(input: {
    userId: string;
    mealPlanId: string | null;
  }): Promise<ResultShape<void>> {
    const current = await this.load();
    current.feedback.push({
      comment: 'Useful mock weekly plan and mart comparison flow.',
      mealPlanId: input.mealPlanId,
      reason: 'mvp_mock_deals',
      userId: input.userId,
    });
    await this.save(current);
    return Result.ok(undefined);
  }

  private async load(): Promise<StoredActions> {
    const stored = await this.storage.getItem(storageKey);
    if (!stored) return { feedback: [], plans: [] };
    try {
      return JSON.parse(stored) as StoredActions;
    } catch {
      return { feedback: [], plans: [] };
    }
  }

  private async save(actions: StoredActions) {
    await this.storage.setItem(storageKey, JSON.stringify(actions));
  }
}
