export {
  DomainError,
  MoneyAud,
  Postcode,
  Result,
  RetailerCode,
  createDateRange,
  sharedKernelTypeNames,
  type DateRange,
  type ResultShape,
  type RetailerCodeShape,
  type UserProfile,
} from '@bobcart/shared';
export {
  boundedContexts,
  contextLayers,
  getBoundedContext,
  type BoundedContext,
  type BoundedContextName,
  type ContextLayer,
} from './domains';
export {
  refreshProfile,
  refreshSession,
  signInWithPassword,
  signInWithOtp,
  signUpWithEmailPassword,
  signOut,
  updateProfile,
  type AuthSession,
  type EmailPasswordAuthRepository,
  type EmailPasswordCommand,
  type EmailPasswordSignUpResult,
  type OtpAuthRepository,
  type OtpSignInCommand,
  type OtpSignInResult,
  type ProfileRepository,
  type ProfileUpdate,
  type SessionRepository,
} from './domains/auth';
export {
  defaultOnboarding,
  loadOnboardingPreferences,
  saveOnboardingPreferences,
  summarizePreferences,
  type PreferenceRepository,
  type PreferenceSummary,
} from './domains/onboarding';
export {
  buildWeeklyPlan,
  visibleRestrictionLabels,
  type WeeklyPlan,
} from './domains/meal-planning';
export {
  applyPriceEdit,
  buildShoppingList,
  togglePantryExcluded,
  type ShoppingList,
  type ShoppingListGroup,
  type ShoppingListItem,
} from './domains/shopping-list';
export {
  cheaperSubstitutes,
  type SubstituteOption,
} from './domains/substitution';
export { recipeSeed } from '@bobcart/shared';
