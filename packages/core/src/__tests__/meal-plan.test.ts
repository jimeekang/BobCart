import { describe, expect, it } from 'vitest';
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
});
