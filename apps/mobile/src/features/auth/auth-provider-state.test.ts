import { describe, expect, it } from 'vitest';

import { authProviderStatusFromSnapshot } from './auth-provider-state';

describe('authProviderStatusFromSnapshot', () => {
  it('maps loading, signed-out, signed-in, and error states', () => {
    expect(authProviderStatusFromSnapshot({ loading: true })).toBe('loading');
    expect(authProviderStatusFromSnapshot({ session: null })).toBe('signedOut');
    expect(
      authProviderStatusFromSnapshot({
        session: {
          email: 'test@bobcart.local',
          userId: '11111111-1111-4111-8111-111111111111',
        },
      }),
    ).toBe('signedIn');
    expect(authProviderStatusFromSnapshot({ error: 'network failed' })).toBe(
      'error',
    );
  });

  it('maps email confirmation wait state', () => {
    expect(
      authProviderStatusFromSnapshot({ needsEmailConfirmation: true }),
    ).toBe('confirmationRequired');
  });

  it('maps completed email sign-up to a success state', () => {
    expect(authProviderStatusFromSnapshot({ emailSignUpCompleted: true })).toBe(
      'signedUp',
    );
  });
});
