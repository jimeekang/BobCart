import { describe, expect, it } from 'vitest';

import {
  initialMainActionState,
  saveCurrentPlan,
  submitFeedback,
} from './main-actions';

describe('main actions', () => {
  it('tracks saved plans and share card title', () => {
    const state = saveCurrentPlan(
      initialMainActionState,
      'Korean week',
      'meal-plan-id',
    );

    expect(state.savedPlansCount).toBe(1);
    expect(state.lastShareCardTitle).toBe('Korean week');
    expect(state.lastSavedPlanId).toBe('meal-plan-id');
  });

  it('tracks submitted feedback', () => {
    const state = submitFeedback(initialMainActionState);

    expect(state.feedbackSubmitted).toBe(true);
  });
});
