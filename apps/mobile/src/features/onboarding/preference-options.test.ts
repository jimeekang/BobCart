import { describe, expect, it } from 'vitest';

import { householdOptions } from './preference-options';

describe('preference options', () => {
  it('includes every MVP household option', () => {
    expect(householdOptions.map((option) => option.value)).toEqual([
      'solo',
      'couple',
      'share_house',
    ]);
  });
});
