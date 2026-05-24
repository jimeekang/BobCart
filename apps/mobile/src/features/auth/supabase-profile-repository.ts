import {
  DomainError,
  Result,
  userProfileSchema,
  type ResultShape,
  type UserProfile,
} from '@bobcart/shared';
import type { ProfileRepository, ProfileUpdate } from '@bobcart/core';

export type ProfileRow = {
  created_at: string;
  display_name: string | null;
  email: string | null;
  id: string;
  updated_at: string;
};

type QueryError = { message: string };
type QueryResult<TValue> = Promise<{
  data?: TValue | null;
  error: QueryError | null;
}>;

type LoadProfileQuery = {
  eq(
    column: string,
    value: string,
  ): {
    maybeSingle(): QueryResult<ProfileRow>;
  };
};

type UpdateProfileQuery = {
  eq(
    column: string,
    value: string,
  ): {
    select(columns: string): {
      maybeSingle(): QueryResult<ProfileRow>;
    };
  };
};

type ProfileTable = {
  select(columns: string): LoadProfileQuery;
  update(values: Partial<ProfileRow>): UpdateProfileQuery;
};

export type SupabaseProfileClient = {
  from(table: 'profiles'): ProfileTable;
};

const toProfile = (row: ProfileRow): UserProfile =>
  userProfileSchema.parse({
    createdAt: row.created_at,
    displayName: row.display_name,
    email: row.email,
    id: row.id,
    updatedAt: row.updated_at,
  });

const toError = (code: string, error: QueryError) =>
  new DomainError(code, error.message);

export class SupabaseProfileRepository implements ProfileRepository {
  constructor(private readonly client: SupabaseProfileClient) {}

  async loadProfile(userId: string): Promise<ResultShape<UserProfile | null>> {
    const { data, error } = await this.client
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();
    if (error) return Result.err(toError('profile_load_failed', error));
    if (!data) return Result.ok(null);
    try {
      return Result.ok(toProfile(data));
    } catch {
      return Result.err(
        new DomainError('invalid_profile_record', 'Profile row is invalid.'),
      );
    }
  }

  async updateProfile(
    userId: string,
    update: ProfileUpdate,
  ): Promise<ResultShape<UserProfile>> {
    const { data, error } = await this.client
      .from('profiles')
      .update({ display_name: update.displayName })
      .eq('id', userId)
      .select('*')
      .maybeSingle();
    if (error) return Result.err(toError('profile_save_failed', error));
    if (!data) {
      return Result.err(
        new DomainError('profile_not_found', 'Profile was not found.'),
      );
    }
    try {
      return Result.ok(toProfile(data));
    } catch {
      return Result.err(
        new DomainError('invalid_profile_record', 'Profile row is invalid.'),
      );
    }
  }
}
