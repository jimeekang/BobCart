export { DomainError } from './domain-error';
export { createDateRange, type DateRange } from './date-range';
export { MoneyAud } from './money';
export { Postcode } from './postcode';
export { Result, type Result as ResultShape } from './result';
export {
  RetailerCode,
  retailerCodeSchema,
  retailerCodeValues,
  type RetailerCode as RetailerCodeShape,
} from './retailer-code';

export const sharedKernelTypeNames = [
  'MoneyAud',
  'DateRange',
  'Postcode',
  'RetailerCode',
  'Result',
  'DomainError',
] as const;
