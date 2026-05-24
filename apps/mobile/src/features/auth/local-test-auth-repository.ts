import { DomainError, Result, type ResultShape } from '@bobcart/shared';
import type { AuthSession, SessionRepository } from '@bobcart/core';

type LocalTestAuthStorage = {
  getItem(key: string): Promise<string | null>;
  removeItem(key: string): Promise<void>;
  setItem(key: string, value: string): Promise<void>;
};

type PasswordCommand = {
  readonly email: string;
  readonly password: string;
};

const sessionStorageKey = 'bobcart.localTestAuth.session';
const normalizeEmail = (email: string) => email.trim().toLowerCase();
const isProduction = process.env.NODE_ENV === 'production';
const testLoginFlag = process.env.EXPO_PUBLIC_ENABLE_TEST_LOGIN;

export const localTestAuthEnabled = !isProduction && testLoginFlag !== 'false';

export const localTestCredentials = {
  email: 'test@bobcart.local',
  password: 'BobCart123!',
  userId: '11111111-1111-4111-8111-111111111111',
} as const;

const localTestSession: AuthSession = {
  email: localTestCredentials.email,
  userId: localTestCredentials.userId,
};

const isStoredSession = (value: unknown): value is AuthSession =>
  Boolean(value && typeof value === 'object') &&
  typeof (value as Partial<AuthSession>).userId === 'string' &&
  ((value as Partial<AuthSession>).email === null ||
    typeof (value as Partial<AuthSession>).email === 'string');

export class LocalTestAuthRepository implements SessionRepository {
  constructor(private readonly storage: LocalTestAuthStorage) {}

  async signInWithPassword(
    command: PasswordCommand,
  ): Promise<ResultShape<AuthSession>> {
    const email = normalizeEmail(command.email);
    const valid =
      localTestAuthEnabled &&
      email === localTestCredentials.email &&
      command.password === localTestCredentials.password;

    if (!valid) {
      return Result.err(
        new DomainError(
          'invalid_test_credentials',
          'Test login credentials are invalid.',
        ),
      );
    }

    await this.storage.setItem(
      sessionStorageKey,
      JSON.stringify(localTestSession),
    );
    return Result.ok(localTestSession);
  }

  async refreshSession(): Promise<ResultShape<AuthSession | null>> {
    if (!localTestAuthEnabled) {
      return Result.ok(null);
    }
    const stored = await this.storage.getItem(sessionStorageKey);
    if (!stored) {
      return Result.ok(null);
    }
    try {
      const parsed: unknown = JSON.parse(stored);
      return Result.ok(isStoredSession(parsed) ? parsed : null);
    } catch {
      await this.storage.removeItem(sessionStorageKey);
      return Result.ok(null);
    }
  }

  async signOut(): Promise<ResultShape<void>> {
    await this.storage.removeItem(sessionStorageKey);
    return Result.ok(undefined);
  }
}
