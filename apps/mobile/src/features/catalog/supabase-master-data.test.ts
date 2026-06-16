import { describe, expect, it } from 'vitest';

import { loadSupabaseMasterData } from './supabase-master-data';

describe('loadSupabaseMasterData', () => {
  it('maps Supabase recipes, ingredients, and deal products into app seeds', async () => {
    const client = fakeClient({
      recipe_ingredients: [
        {
          category: 'carbs',
          estimated_price_cents: 220,
          ingredient_id: 'ing_rice',
          ingredient_name_en: 'rice',
          ingredient_name_ko: '쌀',
          quantity: 'see recipe',
          recipe_id: 'rcp_1',
        },
      ],
      recipes: [
        {
          budget_band_cents: 3000,
          cuisine_en: 'Korean',
          cuisine_ko: '한식',
          estimated_total_cents: 220,
          id: 'rcp_1',
          name_en: 'Rice bowl',
          name_ko: '덮밥',
          needs_verification: true,
          servings: 2,
          tags: ['korean'],
          time_minutes: 15,
        },
      ],
      retailer_products: [
        {
          id: 'prd_1',
          ingredient_name_en: 'rice',
          ingredient_name_ko: '쌀',
          product_name_en: 'Rice 1',
          product_name_ko: '쌀 1',
          retailer_code: 'coles',
        },
      ],
      weekly_deals: [
        {
          confidence: 'high',
          current_price_cents: 160,
          id: 'deal_1',
          match_label: '1/2 Price',
          postcode: '2000',
          region_code: 'sydney-cbd',
          retailer_code: 'coles',
          retailer_product_id: 'prd_1',
          source: 'mock',
          source_updated_at: '2026-06-01T00:00:00+10:00',
          status: 'active',
          valid_from: '2026-05-20',
          valid_to: '2026-06-02',
          was_price_cents: 320,
        },
      ],
    });

    const data = await loadSupabaseMasterData(client, 3000);

    expect(data.recipes[0]?.nameKo).toBe('덮밥');
    expect(data.recipes[0]?.ingredients[0]?.nameKo).toBe('쌀');
    expect(data.deals[0]?.productNameKo).toBe('쌀 1');
  });
});

type TableName =
  | 'recipe_ingredients'
  | 'recipes'
  | 'retailer_products'
  | 'weekly_deals';

function fakeClient(rows: Record<TableName, unknown[]>) {
  return {
    from(table: TableName) {
      const query = {
        in() {
          return Promise.resolve({ data: rows[table], error: null });
        },
        limit() {
          return Promise.resolve({ data: rows[table], error: null });
        },
        lte() {
          return {
            limit() {
              return Promise.resolve({ data: rows[table], error: null });
            },
          };
        },
        select() {
          return query;
        },
      };
      return query;
    },
  };
}
