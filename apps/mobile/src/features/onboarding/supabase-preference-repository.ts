import {
  DomainError,
  Result,
  type OnboardingPreferences,
  type ResultShape,
} from '@bobcart/shared';
import type { PreferenceRepository } from '@bobcart/core';

import {
  mapPreferenceRecordToPreferences,
  mapPreferencesToRecord,
  type PreferenceRecordRow,
} from './preference-mapper';

type QueryError = { message: string };
type QueryResult<TValue> = Promise<{
  data?: TValue | null;
  error: QueryError | null;
}>;

type PreferenceQuery = {
  eq(
    column: string,
    value: string,
  ): {
    maybeSingle(): QueryResult<PreferenceRecordRow>;
  };
};

type PreferenceTable = {
  select(columns: string): PreferenceQuery;
  upsert(
    record: PreferenceRecordRow,
    options: { onConflict: 'user_id' },
  ): QueryResult<null>;
};

export type SupabasePreferenceClient = {
  from(table: 'user_preferences'): PreferenceTable;
};

const toError = (code: string, error: QueryError) =>
  new DomainError(code, error.message);

export class SupabasePreferenceRepository implements PreferenceRepository {
  constructor(private readonly client: SupabasePreferenceClient) {}

  async load(
    userId: string,
  ): Promise<ResultShape<OnboardingPreferences | null>> {
    const { data, error } = await this.client
      .from('user_preferences')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();
    if (error) {
      return Result.err(toError('preference_load_failed', error));
    }
    if (!data) {
      return Result.ok(null);
    }
    try {
      return Result.ok(mapPreferenceRecordToPreferences(data));
    } catch {
      return Result.err(
        new DomainError(
          'invalid_preference_record',
          'Preference row is invalid.',
        ),
      );
    }
  }

  async save(
    userId: string,
    preferences: OnboardingPreferences,
  ): Promise<ResultShape<void>> {
    const { error } = await this.client
      .from('user_preferences')
      .upsert(mapPreferencesToRecord(userId, preferences), {
        onConflict: 'user_id',
      });
    return error
      ? Result.err(toError('preference_save_failed', error))
      : Result.ok(undefined);
  }
}

export type { PreferenceRecordRow };
