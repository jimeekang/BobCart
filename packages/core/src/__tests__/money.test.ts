import { describe, expect, it } from 'vitest';
import { MoneyAud } from '../index';

describe('MoneyAud', () => {
  it('formats Australian dollars without floating-point drift', () => {
    const total = MoneyAud.fromDollars(48.2).add(MoneyAud.fromCents(10));

    expect(total.cents).toBe(4830);
    expect(total.format()).toBe('A$48.30');
  });

  it('rejects negative grocery estimates', () => {
    expect(() => MoneyAud.fromCents(-1)).toThrow('non-negative');
  });
});
