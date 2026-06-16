import { z } from 'zod';
import { retailerCodeSchema } from '../shared-kernel/retailer-code';

export const weeklyDealStatusSchema = z.enum(['active', 'expired']);

export const weeklyDealSeedSchema = z.object({
  id: z.string(),
  retailerCode: retailerCodeSchema.exclude(['asian_grocer']),
  productName: z.string(),
  productNameKo: z.string(),
  ingredientName: z.string(),
  ingredientNameKo: z.string(),
  matchLabel: z.enum(['1/2 Price', 'Special', 'Special Buys', 'Super Saver']),
  confidence: z.enum(['high', 'medium', 'low']),
  status: weeklyDealStatusSchema,
  currentPriceCents: z.number().int().nonnegative(),
  wasPriceCents: z.number().int().nonnegative(),
  source: z.string(),
  sourceUpdatedAt: z.string(),
  validFrom: z.string(),
  validTo: z.string(),
  regionCode: z.string(),
  postcode: z.string().optional(),
});

export type WeeklyDealSeed = z.infer<typeof weeklyDealSeedSchema>;
export type WeeklyDealStatus = z.infer<typeof weeklyDealStatusSchema>;
