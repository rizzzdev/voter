import type { UserType } from '$lib/db';
import type { PaginationQuery } from '../common';

export interface RegisterEligibilityDto {
  electionId: string;
  userId: string;
  createdBy?: string;
}

export interface EligibilityFilterQuery extends PaginationQuery {
  electionId: string;
  hasVoted?: boolean;
  userType?: UserType;
  group?: string;
}
