import type { VoterEligibility, UserType } from '$lib/db';

export type VoterEligibilityEntity = VoterEligibility;

export interface EligibilityWithUser extends VoterEligibilityEntity {
  user?: {
    id: string;
    username: string;
    fullName: string;
    userType: UserType;
    group: string | null;
    phone: string | null;
    deletedAt: Date | null;
  };
}
