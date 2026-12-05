import { CandidateRepository } from './repository';
import type { CreateCandidateDto, UpdateCandidateDto } from './dto';
import type { CandidateEntity, CandidateWithVotes } from './types';
import type { ApiResponse } from '../common';
import { toSafeErrorMessage } from '../../errors';
import { createCandidateSchema, updateCandidateSchema } from './validator';
import type { ElectionRepository } from '../election/repository';

export class CandidateService {
  constructor(
    private readonly repo: CandidateRepository,
    private readonly electionRepo: ElectionRepository
  ) {}

  async findByElectionId(electionId: string): Promise<ApiResponse<CandidateEntity[]>> {
    try {
      const data = await this.repo.findByElectionId(electionId);
      return { success: true, data };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memuat kandidat');
      return { success: false, error: errorMsg };
    }
  }

  async findById(id: string): Promise<ApiResponse<CandidateEntity>> {
    try {
      const data = await this.repo.findById(id);
      if (!data) return { success: false, error: 'Kandidat tidak ditemukan' };
      return { success: true, data };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memuat kandidat');
      return { success: false, error: errorMsg };
    }
  }

  async findWithVotesByElectionId(electionId: string): Promise<ApiResponse<CandidateWithVotes[]>> {
    try {
      const data = await this.repo.findWithVotesByElectionId(electionId);
      return { success: true, data };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memuat perolehan suara');
      return { success: false, error: errorMsg };
    }
  }

  async create(dto: CreateCandidateDto): Promise<ApiResponse<CandidateEntity>> {
    const parse = createCandidateSchema.safeParse(dto);
    if (!parse.success) {
      return { success: false, error: parse.error.issues[0]?.message || 'Data kandidat tidak valid' };
    }

    try {
      const created = await this.repo.create(dto);
      return { success: true, data: created };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal menambahkan kandidat');
      return { success: false, error: errorMsg };
    }
  }

  async update(id: string, dto: UpdateCandidateDto): Promise<ApiResponse<CandidateEntity>> {
    const parse = updateCandidateSchema.safeParse(dto);
    if (!parse.success) {
      return { success: false, error: parse.error.issues[0]?.message || 'Data kandidat tidak valid' };
    }

    try {
      const updated = await this.repo.update(id, dto);
      if (!updated) return { success: false, error: 'Kandidat tidak ditemukan' };
      return { success: true, data: updated };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memperbarui kandidat');
      return { success: false, error: errorMsg };
    }
  }

  async softDelete(id: string, deletedBy?: string): Promise<ApiResponse<boolean>> {
    try {
      const candidate = await this.repo.findById(id);
      if (!candidate) return { success: false, error: 'Kandidat tidak ditemukan atau sudah dihapus' };

      const election = await this.electionRepo.findById(candidate.electionId);
      if (election && election.status !== 'DRAFT') {
        return { success: false, error: 'Kandidat hanya dapat dihapus selama pemilihan berstatus Draft' };
      }

      const ok = await this.repo.softDelete(id, deletedBy);
      if (!ok) return { success: false, error: 'Kandidat tidak ditemukan atau sudah dihapus' };
      return { success: true, data: true };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal menghapus kandidat');
      return { success: false, error: errorMsg };
    }
  }
}
