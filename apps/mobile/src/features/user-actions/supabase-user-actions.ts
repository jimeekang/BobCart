import { DomainError, Result, type ResultShape } from '@bobcart/shared';
import type { ShoppingList, WeeklyPlan } from '@bobcart/core';

type QueryError = { message: string };
type QueryResult<TValue> = Promise<{
  data?: TValue | null;
  error: QueryError | null;
}>;
type SavedPlanRpcRow = {
  meal_plan_id: string;
  shopping_list_id: string;
};

type ShoppingItemPayload = {
  ingredient_id: string | null;
  name_en: string;
  name_ko: string;
  quantity: string;
  store: string;
  category: string;
  estimated_price_cents: number;
  pantry_excluded: boolean;
  checked: boolean;
};

type SaveMealPlanRpcArgs = {
  p_budget_cents: number;
  p_estimated_total_cents: number;
  p_items: ShoppingItemPayload[];
  p_price_confidence: WeeklyPlan['priceConfidence'];
  p_prompt_version: WeeklyPlan['promptVersion'];
  p_recipe_ids: string[];
  p_title_en: string;
  p_title_ko: string;
  p_user_id: string;
};

type FeedbackInsert = {
  user_id: string;
  meal_plan_id: string | null;
  rating: number;
  reason: string;
  comment: string;
};

type InsertOnly<TRecord> = {
  insert(record: TRecord | TRecord[]): QueryResult<null>;
};

export type SupabaseUserActionClient = {
  from(table: 'feedback'): InsertOnly<FeedbackInsert>;
  rpc(
    fn: 'save_meal_plan_with_items',
    args: SaveMealPlanRpcArgs,
  ): { single(): QueryResult<SavedPlanRpcRow> };
};

export type SavedPlanResult = {
  mealPlanId: string;
  shoppingListId: string;
};

const toError = (code: string, error: QueryError) =>
  new DomainError(code, error.message);

export class SupabaseUserActionRepository {
  constructor(private readonly client: SupabaseUserActionClient) {}

  async saveMealPlan(
    userId: string,
    budgetCents: number,
    plan: WeeklyPlan,
    shoppingList: ShoppingList,
  ): Promise<ResultShape<SavedPlanResult>> {
    const { data, error } = await this.client
      .rpc(
        'save_meal_plan_with_items',
        mapSaveMealPlanArgs(userId, budgetCents, plan, shoppingList),
      )
      .single();
    if (error || !data) {
      return Result.err(
        toError('meal_plan_save_failed', error ?? fallbackError),
      );
    }

    return Result.ok({
      mealPlanId: data.meal_plan_id,
      shoppingListId: data.shopping_list_id,
    });
  }

  async submitFeedback(input: {
    userId: string;
    mealPlanId: string | null;
  }): Promise<ResultShape<void>> {
    const { error } = await this.client.from('feedback').insert({
      comment: 'Useful mock weekly plan and mart comparison flow.',
      meal_plan_id: input.mealPlanId,
      rating: 4,
      reason: 'mvp_mock_deals',
      user_id: input.userId,
    });
    return error
      ? Result.err(toError('feedback_save_failed', error))
      : Result.ok(undefined);
  }
}

const fallbackError = { message: 'Supabase returned no data.' };

const mapSaveMealPlanArgs = (
  userId: string,
  budgetCents: number,
  plan: WeeklyPlan,
  shoppingList: ShoppingList,
): SaveMealPlanRpcArgs => ({
  p_budget_cents: budgetCents,
  p_estimated_total_cents: plan.estimatedTotalCents,
  p_items: mapShoppingItems(shoppingList),
  p_price_confidence: plan.priceConfidence,
  p_prompt_version: plan.promptVersion,
  p_recipe_ids: plan.recipes.map((recipe) => recipe.id),
  p_title_en: plan.title,
  p_title_ko: `선택한 예산 이하 ${plan.recipes.length}끼`,
  p_user_id: userId,
});

const mapShoppingItems = (shoppingList: ShoppingList) =>
  shoppingList.groups.flatMap((group) =>
    group.items.map((item) => ({
      category: item.category,
      checked: false,
      estimated_price_cents: item.estimatedPriceCents,
      ingredient_id: null,
      name_en: item.name,
      name_ko: item.nameKo,
      pantry_excluded: item.pantryExcluded,
      quantity: item.quantity,
      store: item.store,
    })),
  );
