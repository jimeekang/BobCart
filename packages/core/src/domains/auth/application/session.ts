import { DomainError, Result, type ResultShape } from '@bobcart/shared';

export type AuthSession = {
  readonly email: string | null;
  readonly userId: string;
};

export type OtpSignInCommand = {
  readonly email: string;
  readonly redirectTo?: string;
};

export type OtpSignInResult = {
  readonly email: string;
  readonly sent: true;
};

export type OtpAuthRepository = {
  signInWithOtp(
    command: OtpSignInCommand,
  ): Promise<ResultShape<OtpSignInResult>>;
};

export type SessionRepository = {
  refreshSession(): Promise<ResultShape<AuthSession | null>>;
  signOut(): Promise<ResultShape<void>>;
};

const normalizeEmail = (email: string) => email.trim().toLowerCase();

const isEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export async function signInWithOtp(
  repository: OtpAuthRepository,
  command: OtpSignInCommand,
): Promise<ResultShape<OtpSignInResult>> {
  const email = normalizeEmail(command.email);
  if (!isEmail(email)) {
    return Result.err(new DomainError('invalid_email', 'Email is invalid.'));
  }
  return repository.signInWithOtp({ ...command, email });
}

export function refreshSession(repository: SessionRepository) {
  return repository.refreshSession();
}

export function signOut(repository: SessionRepository) {
  return repository.signOut();
}
