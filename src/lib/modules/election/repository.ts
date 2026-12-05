import type { ElectionPort } from './port';
import type { ElectionEntity, ElectionWithCounts } from './types';
import type { CreateElectionDto, UpdateElectionDto, ElectionFilterQuery } from './dto';
import type { PaginatedResult } from '../common';

export class ElectionRepository {
  constructor(private readonly adapter: ElectionPort) {}

  async findMany(query?: ElectionFilterQuery): Promise<PaginatedResult<ElectionWithCounts>> {
    return this.adapter.findMany(query);
  }

  async findById(id: string): Promise<ElectionWithCounts | null> {
    return this.adapter.findById(id);
  }

  async findActive(): Promise<ElectionWithCounts[]> {
    return this.adapter.findActive();
  }

  async getFeatured(): Promise<ElectionWithCounts | null> {
    return this.adapter.getFeatured();
  }

  async setFeatured(id: string): Promise<boolean> {
    return this.adapter.setFeatured(id);
  }

  async create(data: CreateElectionDto): Promise<ElectionEntity> {
    return this.adapter.create(data);
  }

  async update(id: string, data: UpdateElectionDto): Promise<ElectionEntity | null> {
    return this.adapter.update(id, data);
  }

  async softDelete(id: string, deletedBy?: string): Promise<boolean> {
    return this.adapter.softDelete(id, deletedBy);
  }
}
