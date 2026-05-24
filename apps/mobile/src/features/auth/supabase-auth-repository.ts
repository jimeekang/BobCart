import { DomainError, Result, type ResultShape } from '@bobcart/shared';
import type {
  AuthSession,
  EmailPasswordAuthRepository,
  EmailPasswordCommand,
  EmailPasswordSignUpResult,
  OtpAuthRepository,
  OtpSignInCommand,
  OtpSignInResult,
  SessionRepository,
} from '@bobcart/core';

type AuthError = { message: string };

type SupabaseSessionLike = {
  user: {
    email?: string | null;
    id: string;
  };
};

type SupabaseAuthResponseLike = {
  session: SupabaseSessionLike | null;
};

export type SupabaseAuthPort = {
  getSession(): Promise<{
    data: { session: SupabaseSessionLike | null };
    error: AuthError | null;
  }>;
  signInWithOtp(command: {
    email: string;
    options?: { emailRedirectTo?: string };
  }): Promise<{ error: AuthError | null }>;
  signInWithPassword(command: EmailPasswordCommand): Promise<{
    data: SupabaseAuthResponseLike;
    error: AuthError | null;
  }>;
  signUp(command: EmailPasswordCommand): Promise<{
    data: SupabaseAuthResponseLike;
    error: AuthError | null;
  }>;
  signOut(): Promise<{ error: AuthError | null }>;
};

const toDomainError = (code: string, error: AuthError) =>
  new DomainError(code, error.message);

export class SupabaseAuthRepository
  implements EmailPasswordAuthRepository, OtpAuthRepository, SessionRepository
{
  constructor(private readonly auth: SupabaseAuthPort) {}

  async signInWithPassword(
    command: EmailPasswordCommand,
  ): Promise<ResultShape<AuthSession>> {
    const { data, error } = await this.auth.signInWithPassword(command);
    if (error) {
      return Result.err(toDomainError('password_sign_in_failed', error));
    }
    if (!data.session) {
      return Result.err(
        new DomainError('session_missing', 'Auth session is missing.'),
      );
    }
    return Result.ok({
      email: data.session.user.email ?? null,
      userId: data.session.user.id,
    });
  }

  async signUpWithEmailPassword(
    command: EmailPasswordCommand,
  ): Promise<ResultShape<EmailPasswordSignUpResult>> {
    const { data, error } = await this.auth.signUp(command);
    if (error) {
      return Result.err(toDomainError('password_sign_up_failed', error));
    }
    return Result.ok({ needsEmailConfirmation: !data.session });
  }

  async signInWithOtp(
    command: OtpSignInCommand,
  ): Promise<ResultShape<OtpSignInResult>> {
    const { error } = await this.auth.signInWithOtp({
      email: command.email,
      options: command.redirectTo
        ? { emailRedirectTo: command.redirectTo }
        : undefined,
    });
    if (error) {
      return Result.err(toDomainError('otp_request_failed', error));
    }
    return Result.ok({ email: command.email, sent: true });
  }

  async refreshSession(): Promise<ResultShape<AuthSession | null>> {
    const { data, error } = await this.auth.getSession();
    if (error) {
      return Result.err(toDomainError('session_refresh_failed', error));
    }
    const session = data.session;
    return Result.ok(
      session
        ? { email: session.user.email ?? null, userId: session.user.id }
        : null,
    );
  }

  async signOut(): Promise<ResultShape<void>> {
    const { error } = await this.auth.signOut();
    if (error) {
      return Result.err(toDomainError('sign_out_failed', error));
    }
    return Result.ok(undefined);
  }
}
