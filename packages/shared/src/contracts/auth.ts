import { z } from 'zod';

import { onboardingPreferencesSchema, retailerSchema } from './onboarding';

const uuidSchema = z.string().uuid();
const isoDateTimeSchema = z.string().datetime({ offset: true });

export const userProfileSchema = z.object({
  id: uuidSchema,
  email: z.string().email().nullable(),
  displayName: z.string().min(1).max(80).nullable(),
  createdAt: isoDateTimeSchema,
  updatedAt: isoDateTimeSchema,
});

export const saveOnboardingPreferencesPayloadSchema = z.object({
  userId: uuidSchema,
  preferences: onboardingPreferencesSchema,
});

export const loadOnboardingPreferencesPayloadSchema = z.object({
  userId: uuidSchema,
});

export const loadUserProfilePayloadSchema = z.object({
  userId: uuidSchema,
});

export const updateUserProfilePayloadSchema = z.object({
  userId: uuidSchema,
  displayName: z.string().trim().min(1).max(80).nullable(),
});

export const preferenceRecordSchema =
  saveOnboardingPreferencesPayloadSchema.extend({
    updatedAt: isoDateTimeSchema,
  });

export const userStorePreferenceSchema = z.object({
  userId: uuidSchema,
  retailerCode: retailerSchema,
  storeName: z.string().min(1).max(120),
  suburb: z.string().min(1).max(80),
  postcode: z.string().regex(/^\d{4}$/),
  dealRegion: z.string().min(1).max(80),
  distanceKm: z.number().nonnegative().nullable(),
  selected: z.boolean(),
  updatedAt: isoDateTimeSchema,
});

export type SaveOnboardingPreferencesPayload = z.infer<
  typeof saveOnboardingPreferencesPayloadSchema
>;
export type LoadOnboardingPreferencesPayload = z.infer<
  typeof loadOnboardingPreferencesPayloadSchema
>;
export type LoadUserProfilePayload = z.infer<
  typeof loadUserProfilePayloadSchema
>;
export type UpdateUserProfilePayload = z.infer<
  typeof updateUserProfilePayloadSchema
>;
export type UserProfile = z.infer<typeof userProfileSchema>;
export type PreferenceRecord = z.infer<typeof preferenceRecordSchema>;
export type UserStorePreference = z.infer<typeof userStorePreferenceSchema>;
