import type { VoterEligibilityEntity, EligibilityWithUser } from './types';
import type { RegisterEligibilityDto, EligibilityFilterQuery } from './dto';
import type { PaginatedResult } from '../common';

export interface VoterEligibilityPort {
  findMany(query: EligibilityFilterQuery): Promise<PaginatedResult<EligibilityWithUser>>;
  findByElectionAndUser(electionId: string, userId: string): Promise<VoterEligibilityEntity | null>;
  findByToken(token: string): Promise<VoterEligibilityEntity | null>;
  findEligibleElectionsByUserId(userId: string): Promise<string[]>;
  register(data: RegisterEligibilityDto): Promise<VoterEligibilityEntity>;
  markAsVoted(electionId: string, userId: string): Promise<boolean>;
  resetToken(id: string): Promise<VoterEligibilityEntity | null>;
  softDelete(id: string, deletedBy?: string): Promise<boolean>;
  /** Cabut otomatis semua baris DPT (yang belum coblos) milik satu user, dipakai saat user dinonaktifkan. Balikin jumlah baris yang dicabut. */
  softDeleteAllForUser(userId: string, deletedBy?: string): Promise<number>;
}
