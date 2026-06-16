import { describe, expect, it } from 'vitest';
import {
  buildRetailerDealSeeds,
  mapIngredientRecord,
  mapRecipeRecord,
  parseCsvRecords,
} from './index';

describe('csv import mapping', () => {
  it('parses quoted multiline CSV records', () => {
    const csv =
      '\ufeffid,name,notes\n' +
      'one,"Soy sauce","line 1\nline 2"\n' +
      'two,Rice,"plain"';

    expect(parseCsvRecords(csv)).toEqual([
      { id: 'one', name: 'Soy sauce', notes: 'line 1\nline 2' },
      { id: 'two', name: 'Rice', notes: 'plain' },
    ]);
  });

  it('maps provided ingredient rows into seed records', () => {
    const ingredient = mapIngredientRecord({
      common_dishes: 'stir fry',
      frequency: '127',
      made_from: 'soy beans',
      name_en: 'soy sauce',
      name_ko: '간장',
      rank: '8',
      taste: 'salty',
    });

    expect(ingredient).toMatchObject({
      id: 'ing_soy_sauce',
      category: 'sauces',
      nameEn: 'soy sauce',
      nameKo: '간장',
      popularityRank: 8,
    });
  });

  it('maps recipe rows with categories and instructions', () => {
    const recipe = mapRecipeRecord({
      categories__keys: 'korean; spicy; contains_soy',
      identity__recipe_id: 'rcp_1',
      identity__source_url: 'https://example.test/recipe',
      recipe_en__cuisine: 'Korean',
      recipe_en__ingredients: 'rice\nsoy sauce',
      recipe_en__instructions: '1. Cook rice',
      recipe_en__name: 'Rice bowl',
      recipe_ko__cuisine: '한식',
      recipe_ko__ingredients: '밥\n간장',
      recipe_ko__instructions: '1. 밥을 짓습니다',
      recipe_ko__name: '덮밥',
      verification__needs_verification: 'true',
    });

    expect(recipe.tags).toContain('korean');
    expect(recipe.ingredientsTextEn).toContain('soy sauce');
    expect(recipe.instructionsKo).toContain('밥');
  });
});

describe('sample retailer deals', () => {
  it('creates twenty comparison deals for each major retailer', () => {
    const deals = buildRetailerDealSeeds();
    const counts = deals.reduce<Record<string, number>>((totals, deal) => {
      totals[deal.retailerCode] = (totals[deal.retailerCode] ?? 0) + 1;
      return totals;
    }, {});

    expect(counts).toMatchObject({ aldi: 20, coles: 20, woolworths: 20 });
  });
});
