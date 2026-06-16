import { describe, expect, it } from 'vitest';
import {
  localizeDeal,
  localizeRecipe,
  recipeSeed,
  sampleWeeklyDeals,
} from '../index';

describe('language display mapping', () => {
  it('keeps recipe English and Korean fields separate', () => {
    const english = localizeRecipe(recipeSeed[0]!, 'en');
    const korean = localizeRecipe(recipeSeed[0]!, 'ko');

    expect(english.displayName).toBe('Miso Ramen (vegan)');
    expect(korean.displayName).toBe('미소 라멘 비건');
    expect(korean.ingredients[0]?.displayName).toBe('간장 250ml');
  });

  it('keeps deal product and ingredient language fields separate', () => {
    const deal = sampleWeeklyDeals[0]!;

    expect(localizeDeal(deal, 'en').displayProductName).toContain('Rice');
    expect(localizeDeal(deal, 'ko').displayIngredientName).toBe('쌀');
  });
});
