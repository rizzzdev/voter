import type { VoterEligibilityPort } from './port';
import type { VoterEligibilityEntity, EligibilityWithUser } from './types';
import type { RegisterEligibilityDto, EligibilityFilterQuery } from './dto';
import type { PaginatedResult } from '../common';

export class VoterEligibilityRepository {
  constructor(private readonly adapter: VoterEligibilityPort) {}

  async findMany(query: EligibilityFilterQuery): Promise<PaginatedResult<EligibilityWithUser>> {
    return this.adapter.findMany(query);
  }

  async findByElectionAndUser(electionId: string, userId: string): Promise<VoterEligibilityEntity | null> {
    return this.adapter.findByElectionAndUser(electionId, userId);
  }

  async findByToken(token: string): Promise<VoterEligibilityEntity | null> {
    return this.adapter.findByToken(token);
  }

  async findEligibleElectionsByUserId(userId: string): Promise<string[]> {
    return this.adapter.findEligibleElectionsByUserId(userId);
  }

  async register(data: RegisterEligibilityDto): Promise<VoterEligibilityEntity> {
    return this.adapter.register(data);
  }

  async markAsVoted(electionId: string, userId: string): Promise<boolean> {
    return this.adapter.markAsVoted(electionId, userId);
  }

  async resetToken(id: string): Promise<VoterEligibilityEntity | null> {
    return this.adapter.resetToken(id);
  }

  async softDelete(id: string, deletedBy?: string): Promise<boolean> {
    return this.adapter.softDelete(id, deletedBy);
  }

  async softDeleteAllForUser(userId: string, deletedBy?: string): Promise<number> {
    return this.adapter.softDeleteAllForUser(userId, deletedBy);
  }
}
