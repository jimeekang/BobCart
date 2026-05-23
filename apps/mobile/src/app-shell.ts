import { MoneyAud, boundedContexts, defaultOnboarding } from '@bobcart/core';
import { sharedKernelTypeNames } from '@bobcart/shared';

export type MobilePlaceholder = {
  readonly body: string;
  readonly eyebrow: string;
  readonly title: string;
};

export type MobileShellState = {
  readonly appName: 'BobCart';
  readonly coreContexts: readonly string[];
  readonly home: MobilePlaceholder;
  readonly onboarding: MobilePlaceholder;
  readonly sharedKernelTypes: typeof sharedKernelTypeNames;
};

export function buildMobileShellState(): MobileShellState {
  const budget = MoneyAud.fromCents(defaultOnboarding.budgetCents).format();

  return {
    appName: 'BobCart',
    coreContexts: boundedContexts.map((context) => context.name),
    home: {
      body: `${boundedContexts.length} bounded contexts linked for mobile MVP.`,
      eyebrow: 'Week 1',
      title: 'Home placeholder',
    },
    onboarding: {
      body: `Starter budget ${budget}, ${defaultOnboarding.mealsCount} dinners, postcode fallback ready.`,
      eyebrow: 'Setup',
      title: 'Onboarding placeholder',
    },
    sharedKernelTypes: sharedKernelTypeNames,
  };
}
