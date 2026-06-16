import type { WeeklyDealSeed } from '../contracts/deal';

const retailers = ['coles', 'woolworths', 'aldi'] as const;
const ingredients = [
  ['rice', '쌀'],
  ['soy sauce', '간장'],
  ['tofu', '두부'],
  ['eggs', '계란'],
  ['mushrooms', '버섯'],
  ['broccoli', '브로콜리'],
  ['noodles', '면'],
  ['chicken thigh', '닭다리살'],
  ['kimchi', '김치'],
  ['zucchini', '주키니'],
] as const;

export const sampleWeeklyDeals: WeeklyDealSeed[] = retailers.flatMap(
  (retailerCode, retailerIndex) =>
    Array.from({ length: 20 }, (_, index) => {
      const [ingredientName, ingredientNameKo] =
        ingredients[index % ingredients.length]!;
      const wasPriceCents = 320 + index * 35 + retailerIndex * 12;
      const halfPrice = index % 4 === 0;
      const currentPriceCents = halfPrice
        ? Math.round(wasPriceCents / 2)
        : wasPriceCents - 40;
      return {
        id: `deal_${retailerCode}_${String(index + 1).padStart(2, '0')}`,
        confidence: halfPrice ? 'high' : index % 5 === 0 ? 'low' : 'medium',
        currentPriceCents,
        ingredientName,
        ingredientNameKo,
        matchLabel: halfPrice
          ? '1/2 Price'
          : retailerCode === 'aldi'
            ? 'Super Saver'
            : 'Special',
        postcode: index < 7 ? '2000' : undefined,
        productName: `${titleCase(ingredientName)} ${index + 1}`,
        productNameKo: `${ingredientNameKo} ${index + 1}`,
        regionCode: index < 7 ? 'sydney-cbd' : 'national',
        retailerCode,
        source: `${displayRetailer(retailerCode)} sample catalogue`,
        sourceUpdatedAt: '2026-05-26T08:00:00+10:00',
        status: 'active',
        validFrom: '2026-05-20',
        validTo: '2026-06-02',
        wasPriceCents,
      };
    }),
);

function titleCase(value: string) {
  return value.replace(/\b\w/g, (char) => char.toUpperCase());
}

function displayRetailer(retailer: (typeof retailers)[number]) {
  return retailer === 'coles'
    ? 'Coles'
    : retailer === 'woolworths'
      ? 'Woolworths'
      : 'ALDI';
}
