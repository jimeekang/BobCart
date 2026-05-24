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

export type EmailPasswordCommand = {
  readonly email: string;
  readonly password: string;
};

export type EmailPasswordSignUpResult = {
  readonly needsEmailConfirmation: boolean;
};

export type OtpAuthRepository = {
  signInWithOtp(
    command: OtpSignInCommand,
  ): Promise<ResultShape<OtpSignInResult>>;
};

export type EmailPasswordAuthRepository = {
  signInWithPassword(
    command: EmailPasswordCommand,
  ): Promise<ResultShape<AuthSession>>;
  signUpWithEmailPassword(
    command: EmailPasswordCommand,
  ): Promise<ResultShape<EmailPasswordSignUpResult>>;
};

export type SessionRepository = {
  refreshSession(): Promise<ResultShape<AuthSession | null>>;
  signOut(): Promise<ResultShape<void>>;
};

const normalizeEmail = (email: string) => email.trim().toLowerCase();

const isEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const isUsablePassword = (password: string) => password.length >= 8;

function validateEmailPassword(command: EmailPasswordCommand) {
  const email = normalizeEmail(command.email);
  if (!isEmail(email)) {
    return Result.err(new DomainError('invalid_email', 'Email is invalid.'));
  }
  if (!isUsablePassword(command.password)) {
    return Result.err(
      new DomainError(
        'invalid_password',
        'Password must be at least 8 characters.',
      ),
    );
  }
  return Result.ok({ email, password: command.password });
}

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

export async function signInWithPassword(
  repository: Pick<EmailPasswordAuthRepository, 'signInWithPassword'>,
  command: EmailPasswordCommand,
): Promise<ResultShape<AuthSession>> {
  const valid = validateEmailPassword(command);
  if (!valid.ok) return valid;
  return repository.signInWithPassword(valid.value);
}

export async function signUpWithEmailPassword(
  repository: Pick<EmailPasswordAuthRepository, 'signUpWithEmailPassword'>,
  command: EmailPasswordCommand,
): Promise<ResultShape<EmailPasswordSignUpResult>> {
  const valid = validateEmailPassword(command);
  if (!valid.ok) return valid;
  return repository.signUpWithEmailPassword(valid.value);
}

export function refreshSession(repository: SessionRepository) {
  return repository.refreshSession();
}

export function signOut(repository: SessionRepository) {
  return repository.signOut();
}
