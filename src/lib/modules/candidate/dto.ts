import type { CandidateType } from '$lib/db';
import type { BannerOrientation } from './types';

export interface CreateCandidateDto {
  electionId: string;
  candidateType?: CandidateType;
  candidateNumber: number;
  name: string;
  viceName?: string;
  photoUrl?: string;
  bannerOrientation?: BannerOrientation;
  vision: string;
  mission: string | string[];
  workPrograms?: string | string[];
  createdBy?: string;
}

export interface UpdateCandidateDto {
  candidateType?: CandidateType;
  candidateNumber?: number;
  name?: string;
  viceName?: string;
  photoUrl?: string;
  bannerOrientation?: BannerOrientation;
  vision?: string;
  mission?: string | string[];
  workPrograms?: string | string[];
  updatedBy?: string;
}
