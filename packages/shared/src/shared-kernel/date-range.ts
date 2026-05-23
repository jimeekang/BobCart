import { DomainError } from './domain-error';

const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/;

export type DateRange = {
  readonly end: string;
  readonly start: string;
};

export function createDateRange(start: string, end: string): DateRange {
  if (!isoDatePattern.test(start) || !isoDatePattern.test(end) || start > end) {
    throw new DomainError(
      'invalid_date_range',
      'DateRange must use YYYY-MM-DD dates in chronological order.',
      { end, start },
    );
  }

  return { end, start };
}
