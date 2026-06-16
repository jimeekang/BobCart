import { describe, expect, it } from 'vitest';

import {
  buildShoppingList,
  buildWeeklyPlan,
  defaultOnboarding,
  recipeSeed,
} from '@bobcart/core';
import {
  SupabaseUserActionRepository,
  type SupabaseUserActionClient,
} from './supabase-user-actions';

describe('SupabaseUserActionRepository', () => {
  it('saves a bilingual plan with its shopping list and feedback', async () => {
    const calls: Record<string, unknown[]> = { feedback: [], rpc: [] };
    const client = fakeClient(calls);
    const repository = new SupabaseUserActionRepository(client);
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
    expect(calls.rpc[0]).toMatchObject({
      args: {
        p_budget_cents: defaultOnboarding.budgetCents,
        p_items: expect.arrayContaining([
          expect.objectContaining({
            name_en: plan.recipes[0]?.ingredients[0]?.name,
            name_ko: plan.recipes[0]?.ingredients[0]?.nameKo,
          }),
        ]),
        p_user_id: sampleUserId,
      },
      fn: 'save_meal_plan_with_items',
    });
    expect(calls.rpc[0]).toMatchObject({
      args: {
        p_title_en: plan.title,
        p_title_ko: `선택한 예산 이하 ${plan.recipes.length}끼`,
      },
    });
    expect(calls.feedback[0]).toMatchObject({
      meal_plan_id: 'meal-plan-id',
      user_id: sampleUserId,
    });
  });

  it('returns an error when the transactional RPC fails', async () => {
    const client = fakeClient({ feedback: [], rpc: [] }, 'boom');
    const repository = new SupabaseUserActionRepository(client);
    const plan = buildWeeklyPlan(defaultOnboarding, recipeSeed);
    const shoppingList = buildShoppingList(plan);

    const result = await repository.saveMealPlan(
      sampleUserId,
      defaultOnboarding.budgetCents,
      plan,
      shoppingList,
    );

    expect(result.ok).toBe(false);
  });
});

const sampleUserId = '33333333-3333-4333-8333-333333333333';

function fakeClient(
  calls: Record<string, unknown[]>,
  rpcError?: string,
): SupabaseUserActionClient {
  return {
    from(table) {
      return {
        insert(record: unknown) {
          calls[table]?.push(record);
          return Promise.resolve({ data: null, error: null });
        },
      };
    },
    rpc(fn: string, args: unknown) {
      calls.rpc.push({ args, fn });
      return {
        single() {
          return Promise.resolve({
            data: rpcError
              ? null
              : {
                  meal_plan_id: 'meal-plan-id',
                  shopping_list_id: 'list-id',
                },
            error: rpcError ? { message: rpcError } : null,
          });
        },
      };
    },
  } as SupabaseUserActionClient;
}
