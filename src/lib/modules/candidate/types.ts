import type { Candidate, CandidateType } from '$lib/db';

export type BannerOrientation = 'portrait' | 'landscape';

export interface CandidateEntity extends Omit<Candidate, 'mission' | 'workPrograms' | 'bannerOrientation'> {
  mission: string | string[];
  workPrograms: string | string[];
  bannerOrientation?: BannerOrientation;
  candidateType?: CandidateType;
}

export type { CandidateType };

export interface CandidateWithVotes extends CandidateEntity {
  voteCount?: number;
  votePercentage?: number;
}
