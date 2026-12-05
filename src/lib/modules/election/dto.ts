import type { ElectionStatus, ResultVisibility, CandidateType } from '$lib/db';
import type { PaginationQuery } from '../common';

export interface CreateElectionDto {
  title: string;
  description?: string;
  bannerUrl?: string;
  startDate: Date | string;
  endDate: Date | string;
  candidateType?: CandidateType;
  status?: ElectionStatus;
  resultVisibility?: ResultVisibility;
  waBlastTemplate?: string;
  createdBy?: string;
}

export interface UpdateElectionDto {
  title?: string;
  description?: string;
  bannerUrl?: string;
  startDate?: Date | string;
  endDate?: Date | string;
  candidateType?: CandidateType;
  status?: ElectionStatus;
  resultVisibility?: ResultVisibility;
  waBlastTemplate?: string;
  updatedBy?: string;
}

export interface ElectionFilterQuery extends PaginationQuery {
  status?: ElectionStatus;
  resultVisibility?: ResultVisibility;
  isFeatured?: boolean;
}
