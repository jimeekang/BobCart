import type {
  ResultShape,
  UpdateUserProfilePayload,
  UserProfile,
} from '@bobcart/shared';

export type ProfileUpdate = Pick<UpdateUserProfilePayload, 'displayName'>;

export type ProfileRepository = {
  loadProfile(userId: string): Promise<ResultShape<UserProfile | null>>;
  updateProfile(
    userId: string,
    profile: ProfileUpdate,
  ): Promise<ResultShape<UserProfile>>;
};
