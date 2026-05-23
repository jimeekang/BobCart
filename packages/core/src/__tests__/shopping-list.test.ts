import { describe, expect, it } from 'vitest';
import {
  applyPriceEdit,
  buildShoppingList,
  buildWeeklyPlan,
  defaultOnboarding,
  recipeSeed,
  togglePantryExcluded,
} from '../index';

describe('shopping list', () => {
  it('groups ingredients by store and recalculates edited prices', () => {
    const plan = buildWeeklyPlan(defaultOnboarding, recipeSeed);
    const list = buildShoppingList(plan);
    const firstItem = list.groups[0]!.items[0]!;
    const edited = applyPriceEdit(list, firstItem.id, 199);

    expect(edited.groups[0]!.items[0]!.estimatedPriceCents).toBe(199);
    expect(edited.estimatedTotalCents).toBeLessThan(list.estimatedTotalCents);
  });

  it('excludes pantry items from totals without removing them', () => {
    const list = buildShoppingList(
      buildWeeklyPlan(defaultOnboarding, recipeSeed),
    );
    const pantryItem = list.groups
      .flatMap((group) => group.items)
      .find((item) => item.category === 'pantry');
    expect(pantryItem).toBeDefined();

    const updated = togglePantryExcluded(list, pantryItem!.id, true);
    const updatedItem = updated.groups
      .flatMap((group) => group.items)
      .find((item) => item.id === pantryItem!.id);

    expect(updatedItem?.pantryExcluded).toBe(true);
    expect(updated.estimatedTotalCents).toBe(
      list.estimatedTotalCents - pantryItem!.estimatedPriceCents,
    );
  });

  it('does not show expired deals as current badges', () => {
    const list = buildShoppingList(
      buildWeeklyPlan(defaultOnboarding, recipeSeed),
    );
    const badges = list.groups.flatMap((group) =>
      group.items.map((item) => item.dealBadge?.label),
    );

    expect(badges).toContain('1/2 price');
    expect(badges).not.toContain('Expired special');
  });
});
