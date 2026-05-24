import { z } from 'zod';

import { retailerCodeSchema } from '../shared-kernel/retailer-code';

export const budgetOptionSchema = z
  .number()
  .int()
  .min(3000)
  .max(25000)
  .refine((value) => value % 100 === 0, {
    message: 'Budget must be stored in whole Australian dollars.',
  });

export const retailerSchema = retailerCodeSchema;
export const householdSchema = z.enum(['solo', 'couple', 'share_house']);
export const locationModeSchema = z.enum(['permission', 'postcode']);
export const permissionSchema = z.enum(['unknown', 'granted', 'denied']);

export const cuisineTagSchema = z.enum([
  'korean',
  'japanese',
  'thai',
  'chinese',
  'vietnamese',
  'spicy',
  'mild',
  'high_protein',
  'vegetarian',
]);

export const dietaryNeedSchema = z.enum([
  'no_pork',
  'no_beef',
  'no_seafood',
  'no_egg',
  'no_dairy',
  'nut_allergy',
  'gluten_free',
  'no_alcohol',
]);

export const kitchenSetupSchema = z.enum([
  'microwave_only',
  'one_pan',
  'air_fryer',
  'full_kitchen',
]);

export const dealPreferenceSchema = z.enum([
  'half_price_only',
  'include_specials',
  'aldi_special_buys',
  'similar_matches',
]);

export const onboardingPreferencesSchema = z.object({
  budgetCents: budgetOptionSchema,
  mealsCount: z.union([
    z.literal(3),
    z.literal(5),
    z.literal(7),
    z.literal(10),
  ]),
  household: householdSchema,
  stores: z.array(retailerSchema).min(1),
  cuisineTags: z.array(cuisineTagSchema).min(1),
  dietaryNeeds: z.array(dietaryNeedSchema),
  kitchenSetups: z.array(kitchenSetupSchema).min(1),
  locationMode: locationModeSchema,
  locationPermission: permissionSchema,
  suburb: z.string().min(1),
  postcode: z.string().regex(/^\d{4}$/),
  locationState: z.string().min(1).default('New South Wales'),
  locationCountry: z.string().min(1).default('Australia'),
  dealPreferences: z.array(dealPreferenceSchema).min(1),
});

export type OnboardingPreferences = z.infer<typeof onboardingPreferencesSchema>;
export type OnboardingRetailerCode = z.infer<typeof retailerSchema>;
