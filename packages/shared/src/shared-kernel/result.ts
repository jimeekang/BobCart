import type { DomainError } from './domain-error';

export type Result<TValue, TError = DomainError> =
  | {
      readonly ok: true;
      readonly value: TValue;
    }
  | {
      readonly error: TError;
      readonly ok: false;
    };

export const Result = {
  err<TError>(error: TError): Result<never, TError> {
    return { error, ok: false };
  },

  ok<TValue>(value: TValue): Result<TValue, never> {
    return { ok: true, value };
  },
} as const;
