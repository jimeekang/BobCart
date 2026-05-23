export const activeHalfPrice = {
  label: '1/2 price',
  source: 'Coles catalogue',
  confidence: 'high',
  validTo: '2026-12-31',
  lastUpdated: '2026-05-23T06:10:00+10:00',
  currentPriceCents: 225,
  wasPriceCents: 450,
} as const;

export const expiredSpecial = {
  label: 'Expired special',
  source: 'ALDI weekly specials',
  confidence: 'medium',
  validTo: '2025-01-01',
  lastUpdated: '2024-12-20T08:00:00+11:00',
  currentPriceCents: 420,
} as const;
