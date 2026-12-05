import type { ElectionEntity, ElectionWithCounts } from './types';
import type { CreateElectionDto, UpdateElectionDto, ElectionFilterQuery } from './dto';
import type { PaginatedResult } from '../common';

export interface ElectionPort {
  findMany(query?: ElectionFilterQuery): Promise<PaginatedResult<ElectionWithCounts>>;
  findById(id: string): Promise<ElectionWithCounts | null>;
  findActive(): Promise<ElectionWithCounts[]>;
  getFeatured(): Promise<ElectionWithCounts | null>;
  setFeatured(id: string): Promise<boolean>;
  create(data: CreateElectionDto): Promise<ElectionEntity>;
  update(id: string, data: UpdateElectionDto): Promise<ElectionEntity | null>;
  softDelete(id: string, deletedBy?: string): Promise<boolean>;
}
