import { describe, expect, it } from 'vitest';

import { mainAppTabs, mainHomeSections } from './main-app-content';

describe('main app content', () => {
  it('defines the authenticated mobile tabs from the design handoff', () => {
    expect(mainAppTabs.map((tab) => tab.labelEn)).toEqual([
      'Home',
      'Plan',
      'Cart',
      'Saved',
    ]);
    expect(mainAppTabs.map((tab) => tab.labelKo)).toEqual([
      '홈',
      '식단',
      '장보기',
      '저장',
    ]);
  });

  it('keeps the home screen focused on estimates and weekly planning', () => {
    expect(mainHomeSections.heroTitle).toBe('What are we cooking this week?');
    expect(mainHomeSections.trustCopy).toContain('Estimated');
  });
});
