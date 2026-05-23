import { z } from 'zod';

import { DomainError } from './domain-error';

export const retailerCodeValues = [
  'coles',
  'woolworths',
  'aldi',
  'asian_grocer',
] as const;

export const retailerCodeSchema = z.enum(retailerCodeValues);

export type RetailerCode = (typeof retailerCodeValues)[number];

export const RetailerCode = {
  is(value: string): value is RetailerCode {
    return retailerCodeSchema.safeParse(value).success;
  },

  parse(value: string): RetailerCode {
    const parsed = retailerCodeSchema.safeParse(value);

    if (!parsed.success) {
      throw new DomainError(
        'invalid_retailer_code',
        'RetailerCode is invalid.',
        {
          value,
        },
      );
    }

    return parsed.data;
  },

  values: retailerCodeValues,
} as const;
