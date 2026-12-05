import type { CandidateEntity, CandidateWithVotes } from './types';
import type { CreateCandidateDto, UpdateCandidateDto } from './dto';

export interface CandidatePort {
  findByElectionId(electionId: string): Promise<CandidateEntity[]>;
  findById(id: string): Promise<CandidateEntity | null>;
  findWithVotesByElectionId(electionId: string): Promise<CandidateWithVotes[]>;
  create(data: CreateCandidateDto): Promise<CandidateEntity>;
  update(id: string, data: UpdateCandidateDto): Promise<CandidateEntity | null>;
  softDelete(id: string, deletedBy?: string): Promise<boolean>;
}
