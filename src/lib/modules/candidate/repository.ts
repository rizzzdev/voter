import type { CandidatePort } from './port';
import type { CandidateEntity, CandidateWithVotes } from './types';
import type { CreateCandidateDto, UpdateCandidateDto } from './dto';

export class CandidateRepository {
  constructor(private readonly adapter: CandidatePort) {}

  async findByElectionId(electionId: string): Promise<CandidateEntity[]> {
    return this.adapter.findByElectionId(electionId);
  }

  async findById(id: string): Promise<CandidateEntity | null> {
    return this.adapter.findById(id);
  }

  async findWithVotesByElectionId(electionId: string): Promise<CandidateWithVotes[]> {
    return this.adapter.findWithVotesByElectionId(electionId);
  }

  async create(data: CreateCandidateDto): Promise<CandidateEntity> {
    return this.adapter.create(data);
  }

  async update(id: string, data: UpdateCandidateDto): Promise<CandidateEntity | null> {
    return this.adapter.update(id, data);
  }

  async softDelete(id: string, deletedBy?: string): Promise<boolean> {
    return this.adapter.softDelete(id, deletedBy);
  }
}
