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
  localizeDeal,
  localizeRecipe,
  visibleRestrictionLabels,
  type AppLanguage,
  type WeeklyPlan,
} from './domains/meal-planning';
export {
  compareSaleProducts,
  createMockSaleProductApi,
  rankDealMatches,
  type DealMatchOptions,
  type SaleComparison,
  type SaleComparisonInput,
  type SaleProductApi,
  type WeeklyDealQuery,
} from './domains/deals';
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
export { recipeSeed, sampleWeeklyDeals } from '@bobcart/shared';
