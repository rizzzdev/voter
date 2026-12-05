import { VoterEligibilityRepository } from './repository';
import type { RegisterEligibilityDto, EligibilityFilterQuery } from './dto';
import type { VoterEligibilityEntity, EligibilityWithUser } from './types';
import type { ApiResponse, PaginatedResult } from '../common';
import { toSafeErrorMessage } from '../../errors';
import { registerEligibilitySchema } from './validator';

export class VoterEligibilityService {
  constructor(private readonly repo: VoterEligibilityRepository) {}

  async findMany(query: EligibilityFilterQuery): Promise<ApiResponse<PaginatedResult<EligibilityWithUser>>> {
    try {
      const data = await this.repo.findMany(query);
      return { success: true, data };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memuat data pemilih (DPT)');
      return { success: false, error: errorMsg };
    }
  }

  async checkEligibility(electionId: string, userId: string): Promise<ApiResponse<{ isEligible: boolean; hasVoted: boolean }>> {
    try {
      const record = await this.repo.findByElectionAndUser(electionId, userId);
      if (!record) {
        return { success: true, data: { isEligible: false, hasVoted: false } };
      }
      return { success: true, data: { isEligible: true, hasVoted: record.hasVoted } };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memeriksa hak pilih');
      return { success: false, error: errorMsg };
    }
  }

  async findEligibleElectionsByUserId(userId: string): Promise<ApiResponse<string[]>> {
    try {
      const electionIds = await this.repo.findEligibleElectionsByUserId(userId);
      return { success: true, data: electionIds };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memuat pemilihan pemilih');
      return { success: false, error: errorMsg };
    }
  }

  async register(dto: RegisterEligibilityDto): Promise<ApiResponse<VoterEligibilityEntity>> {
    const parse = registerEligibilitySchema.safeParse(dto);
    if (!parse.success) {
      return { success: false, error: parse.error.issues[0]?.message || 'Data tidak valid' };
    }

    try {
      const existing = await this.repo.findByElectionAndUser(dto.electionId, dto.userId);
      if (existing) {
        return { success: false, error: 'Pengguna sudah terdaftar di DPT pemilihan ini' };
      }

      const created = await this.repo.register(dto);
      return { success: true, data: created };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal mendaftarkan hak pilih');
      return { success: false, error: errorMsg };
    }
  }

  async markAsVoted(electionId: string, userId: string): Promise<ApiResponse<boolean>> {
    try {
      const ok = await this.repo.markAsVoted(electionId, userId);
      if (!ok) return { success: false, error: 'Gagal memperbarui status hak pilih' };
      return { success: true, data: true };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal menandai suara');
      return { success: false, error: errorMsg };
    }
  }

  async resetToken(id: string): Promise<ApiResponse<VoterEligibilityEntity>> {
    try {
      const updated = await this.repo.resetToken(id);
      if (!updated) return { success: false, error: 'Data DPT tidak ditemukan' };
      return { success: true, data: updated, message: 'Token berhasil direset' };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal mereset token pemilih');
      return { success: false, error: errorMsg };
    }
  }

  async softDelete(id: string, deletedBy?: string): Promise<ApiResponse<boolean>> {
    try {
      const ok = await this.repo.softDelete(id, deletedBy);
      if (!ok) return { success: false, error: 'Gagal menghapus hak pilih dari DPT' };
      return { success: true, data: true };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal menghapus DPT');
      return { success: false, error: errorMsg };
    }
  }

  async softDeleteAllForUser(userId: string, deletedBy?: string): Promise<ApiResponse<number>> {
    try {
      const count = await this.repo.softDeleteAllForUser(userId, deletedBy);
      return { success: true, data: count };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal mencabut hak pilih pengguna dari DPT');
      return { success: false, error: errorMsg };
    }
  }
}
