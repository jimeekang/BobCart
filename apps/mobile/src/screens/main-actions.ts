export type MainActionState = {
  feedbackSubmitted: boolean;
  lastShareCardTitle: string | null;
  lastSavedPlanId: string | null;
  savedPlansCount: number;
};

export const initialMainActionState: MainActionState = {
  feedbackSubmitted: false,
  lastShareCardTitle: null,
  lastSavedPlanId: null,
  savedPlansCount: 0,
};

export function saveCurrentPlan(
  state: MainActionState,
  title: string,
  savedPlanId: string | null = null,
): MainActionState {
  return {
    ...state,
    lastShareCardTitle: title,
    lastSavedPlanId: savedPlanId,
    savedPlansCount: state.savedPlansCount + 1,
  };
}

export function submitFeedback(state: MainActionState): MainActionState {
  return { ...state, feedbackSubmitted: true };
}
