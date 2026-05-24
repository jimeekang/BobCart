import { describe, expect, it } from 'vitest';

import { mainAppTabs, mainHomeSections } from './main-app-content';

describe('main app content', () => {
  it('defines the authenticated mobile tabs from the design handoff', () => {
    expect(mainAppTabs.map((tab) => tab.label)).toEqual([
      'Home',
      'Plan',
      'Cart',
      'Saved',
    ]);
  });

  it('keeps the home screen focused on estimates and weekly planning', () => {
    expect(mainHomeSections.heroTitle).toBe('What are we cooking this week?');
    expect(mainHomeSections.trustCopy).toContain('Estimated');
  });
});
