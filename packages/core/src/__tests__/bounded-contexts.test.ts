import { describe, expect, it } from 'vitest';
import { boundedContexts, contextLayers, getBoundedContext } from '../index';

describe('bounded context skeleton', () => {
  it('declares every mobile MVP bounded context', () => {
    expect(boundedContexts.map((context) => context.name)).toEqual([
      'auth',
      'onboarding',
      'location',
      'deals',
      'meal-planning',
      'shopping-list',
      'billing',
      'notifications',
      'feedback',
      'analytics',
      'substitution',
    ]);
  });

  it('applies the standard layer contract to every context', () => {
    expect(contextLayers).toEqual([
      'domain',
      'application',
      'ports',
      'infrastructure',
      'presentation',
    ]);
    expect(
      boundedContexts.every((context) => context.layers === contextLayers),
    ).toBe(true);
  });

  it('resolves public context metadata by name', () => {
    expect(getBoundedContext('meal-planning')?.displayName).toBe(
      'Meal planning',
    );
    expect(getBoundedContext('web')).toBeUndefined();
  });
});
