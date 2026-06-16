import { describe, expect, it } from 'vitest';
import type { RecipeSeed } from '@bobcart/shared';
import {
  buildWeeklyPlan,
  defaultOnboarding,
  recipeSeed,
  visibleRestrictionLabels,
} from '../index';

describe('meal planning fallback', () => {
  it('builds a five-dinner plan inside the selected budget', () => {
    const plan = buildWeeklyPlan(defaultOnboarding, recipeSeed);

    expect(plan.recipes).toHaveLength(5);
    expect(plan.estimatedTotalCents).toBeLessThanOrEqual(5000);
    expect(plan.priceConfidence).toBe('estimate');
    expect(plan.promptVersion).toBe('fallback.recipe-seed.v1');
  });

  it('maps inferred flags to warnings rather than safety claims', () => {
    const labels = visibleRestrictionLabels(recipeSeed[0]!);

    expect(labels).toContain('contains soy');
    expect(labels).not.toContain('allergy safe');
  });

  it('does not exceed the selected total weekly budget', () => {
    const recipes: RecipeSeed[] = Array.from({ length: 3 }, (_, index) => ({
      budgetBandCents: 3000,
      cuisine: 'Korean',
      cuisineKo: '한식',
      difficulty: 'easy',
      id: `expensive_${index}`,
      ingredients: [
        {
          category: 'protein',
          estimatedPriceCents: 3000,
          key: `protein_${index}`,
          name: `Protein ${index}`,
          nameKo: `단백질 ${index}`,
          quantity: '1 pack',
          store: 'coles',
        },
      ],
      name: `Expensive ${index}`,
      nameKo: `비싼 식단 ${index}`,
      servings: 2,
      shortName: `Expensive ${index}`,
      shortNameKo: `비싼 식단 ${index}`,
      sourceNeedsVerification: true,
      tags: ['korean'],
      timeMinutes: 20,
    }));

    const plan = buildWeeklyPlan(
      { ...defaultOnboarding, budgetCents: 5000, mealsCount: 3 },
      recipes,
    );

    expect(plan.estimatedTotalCents).toBeLessThanOrEqual(5000);
    expect(plan.recipes).toHaveLength(1);
  });
});
