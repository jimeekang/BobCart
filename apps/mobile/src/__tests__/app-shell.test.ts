import { describe, expect, it } from 'vitest';
import { buildMobileShellState } from '../app-shell';

describe('mobile shell placeholder state', () => {
  it('connects the mobile app to core and shared skeleton exports', () => {
    const state = buildMobileShellState();

    expect(state.appName).toBe('BobCart');
    expect(state.onboarding.title).toBe('Onboarding placeholder');
    expect(state.home.title).toBe('Home placeholder');
    expect(state.coreContexts).toContain('meal-planning');
    expect(state.sharedKernelTypes).toEqual([
      'MoneyAud',
      'DateRange',
      'Postcode',
      'RetailerCode',
      'Result',
      'DomainError',
    ]);
  });
});
