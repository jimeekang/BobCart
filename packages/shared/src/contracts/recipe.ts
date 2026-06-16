import { z } from 'zod';
import { retailerSchema } from './onboarding';

export const ingredientCategorySchema = z.enum([
  'protein',
  'carbs',
  'vegetables',
  'sauces',
  'pantry',
]);

export const dealBadgeSchema = z.object({
  label: z.string(),
  source: z.string(),
  confidence: z.enum(['high', 'medium', 'low']),
  validTo: z.string(),
  lastUpdated: z.string(),
  currentPriceCents: z.number().int().nonnegative(),
  wasPriceCents: z.number().int().nonnegative().optional(),
});

export const ingredientLineSchema = z.object({
  key: z.string(),
  name: z.string(),
  nameKo: z.string(),
  quantity: z.string(),
  category: ingredientCategorySchema,
  store: retailerSchema,
  estimatedPriceCents: z.number().int().nonnegative(),
  dealBadge: dealBadgeSchema.optional(),
});

export const recipeSeedSchema = z.object({
  id: z.string(),
  name: z.string(),
  nameKo: z.string(),
  shortName: z.string(),
  shortNameKo: z.string(),
  cuisine: z.string(),
  cuisineKo: z.string(),
  timeMinutes: z.number().int().positive(),
  servings: z.number().int().positive(),
  budgetBandCents: z.number().int().positive(),
  difficulty: z.enum(['easy', 'medium']),
  sourceNeedsVerification: z.boolean(),
  tags: z.array(z.string()),
  ingredients: z.array(ingredientLineSchema).min(1),
});

export type DealBadge = z.infer<typeof dealBadgeSchema>;
export type IngredientLine = z.infer<typeof ingredientLineSchema>;
export type RecipeSeed = z.infer<typeof recipeSeedSchema>;
export type IngredientCategory = z.infer<typeof ingredientCategorySchema>;
