import { describe, expect, it } from 'vitest';
import {
  DomainError,
  MoneyAud,
  Postcode,
  Result,
  RetailerCode,
  createDateRange,
} from '../index';

describe('shared kernel', () => {
  it('formats MoneyAud as estimated Australian dollars', () => {
    const amount = MoneyAud.fromDollars(30).add(MoneyAud.fromCents(75));

    expect(amount.cents).toBe(3075);
    expect(amount.format()).toBe('A$30.75');
  });

  it('validates date ranges in chronological order', () => {
    const range = createDateRange('2026-05-25', '2026-05-31');

    expect(range.start).toBe('2026-05-25');
    expect(range.end).toBe('2026-05-31');
    expect(() => createDateRange('2026-06-01', '2026-05-31')).toThrow(
      'DateRange',
    );
  });

  it('normalizes postcodes and rejects non-Australian shapes', () => {
    expect(Postcode.parse(' 2000 ').value).toBe('2000');
    expect(() => Postcode.parse('20A0')).toThrow('Postcode');
  });

  it('exposes the supported retailer code set', () => {
    expect(RetailerCode.values).toEqual([
      'coles',
      'woolworths',
      'aldi',
      'asian_grocer',
    ]);
    expect(RetailerCode.is('coles')).toBe(true);
    expect(RetailerCode.is('unknown')).toBe(false);
  });

  it('returns stable Result and DomainError shapes', () => {
    const error = new DomainError('invalid_postcode', 'Postcode is invalid');

    expect(Result.ok('ready')).toEqual({ ok: true, value: 'ready' });
    expect(Result.err(error)).toEqual({ error, ok: false });
    expect(error.code).toBe('invalid_postcode');
  });
});
