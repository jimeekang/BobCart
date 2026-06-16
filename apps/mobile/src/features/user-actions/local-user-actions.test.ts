import { describe, expect, it } from 'vitest';
import {
  buildShoppingList,
  buildWeeklyPlan,
  defaultOnboarding,
  recipeSeed,
} from '@bobcart/core';
import { LocalUserActionRepository } from './local-user-actions';

describe('LocalUserActionRepository', () => {
  it('persists sample-login meal plans and feedback locally', async () => {
    const storage = new MemoryStorage();
    const repository = new LocalUserActionRepository(storage);
    const plan = buildWeeklyPlan(defaultOnboarding, recipeSeed);
    const shoppingList = buildShoppingList(plan);

    const saved = await repository.saveMealPlan(
      sampleUserId,
      defaultOnboarding.budgetCents,
      plan,
      shoppingList,
    );
    const feedback = await repository.submitFeedback({
      mealPlanId: saved.ok ? saved.value.mealPlanId : null,
      userId: sampleUserId,
    });

    expect(saved.ok).toBe(true);
    expect(feedback.ok).toBe(true);
    expect(storage.value()).toContain(sampleUserId);
    expect(storage.value()).toContain(plan.title);
    expect(storage.value()).toContain('mvp_mock_deals');
  });
});

const sampleUserId = '11111111-1111-4111-8111-111111111111';

class MemoryStorage {
  private data = new Map<string, string>();

  async getItem(key: string) {
    return this.data.get(key) ?? null;
  }

  async setItem(key: string, value: string) {
    this.data.set(key, value);
  }

  value() {
    return [...this.data.values()].join('\n');
  }
}
