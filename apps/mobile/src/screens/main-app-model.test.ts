import { describe, expect, it } from 'vitest';

import {
  applyPriceEdit,
  buildShoppingList,
  defaultOnboarding,
  togglePantryExcluded,
} from '@bobcart/core';
import { getMainAppModel } from './main-app-model';

describe('getMainAppModel', () => {
  it('builds budget-aware English display data', () => {
    const model = getMainAppModel(defaultOnboarding, 'en');

    expect(model.planTotal).toContain('A$');
    expect(model.meals[0]?.name).toBe('Miso rice bowls');
    expect(model.dealTiles).toHaveLength(3);
    expect(model.saleComparisons[0]?.offers).toHaveLength(3);
    expect(model.substitutions[0]?.saving).toContain('A$');
  });

  it('switches recipe and shopping list labels to Korean', () => {
    const model = getMainAppModel(defaultOnboarding, 'ko');

    expect(model.meals[0]?.name).toBe('미소 라이스 볼');
    expect(model.shoppingGroups[0]?.items[0]?.name).toBe('간장 250ml');
    expect(model.shoppingGroups[0]?.items[0]?.badge).toBe('반값');
    expect(model.shoppingGroups[0]?.items[0]?.price).toContain('예상');
    expect(model.saleComparisons[0]?.ingredientName).toBe('쌀');
    expect(model.saleComparisons[0]?.offers[0]?.label).toBe('반값');
    expect(model.substitutions[0]?.note).toBe('동일 레시피');
  });

  it('uses Supabase master data ahead of local fallback data', () => {
    const model = getMainAppModel(defaultOnboarding, 'en', {
      deals: [],
      recipes: [
        {
          budgetBandCents: 3000,
          cuisine: 'Korean',
          cuisineKo: '한식',
          difficulty: 'easy',
          id: 'rcp_db',
          ingredients: [
            {
              category: 'carbs',
              estimatedPriceCents: 220,
              key: 'ing_rice',
              name: 'rice',
              nameKo: '쌀',
              quantity: 'see recipe',
              store: 'aldi',
            },
          ],
          name: 'Database rice bowl',
          nameKo: 'DB 덮밥',
          servings: 2,
          shortName: 'Database rice bowl',
          shortNameKo: 'DB 덮밥',
          sourceNeedsVerification: true,
          tags: ['korean'],
          timeMinutes: 15,
        },
      ],
    });

    expect(model.meals[0]?.name).toBe('Database rice bowl');
  });

  it('uses edited shopping list state for cart display totals', () => {
    const base = getMainAppModel(defaultOnboarding, 'en');
    const firstItem = buildShoppingList(base.plan).groups[0]!.items[0]!;
    const edited = applyPriceEdit(
      buildShoppingList(base.plan),
      firstItem.id,
      1,
    );

    const model = getMainAppModel(defaultOnboarding, 'en', null, edited);

    expect(model.shoppingGroups[0]!.items[0]!.price).toBe('A$0.01 est.');
  });

  it('uses pantry exclusions when calculating cart subtotals', () => {
    const base = getMainAppModel(defaultOnboarding, 'en');
    const list = buildShoppingList(base.plan);
    const firstItem = list.groups[0]!.items[0]!;
    const edited = togglePantryExcluded(list, firstItem.id, true);

    const model = getMainAppModel(defaultOnboarding, 'en', null, edited);

    expect(model.shoppingGroups[0]!.subtotal).toBe(
      `A$${(edited.groups[0]!.subtotalCents / 100).toFixed(2)} est.`,
    );
  });
});
