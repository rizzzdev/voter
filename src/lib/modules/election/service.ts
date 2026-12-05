import { ElectionRepository } from './repository';
import type { CreateElectionDto, UpdateElectionDto, ElectionFilterQuery } from './dto';
import type { ElectionEntity, ElectionWithCounts } from './types';
import type { ApiResponse, PaginatedResult } from '../common';
import { toSafeErrorMessage } from '../../errors';
import { createElectionSchema, updateElectionSchema } from './validator';

export class ElectionService {
  constructor(private readonly repo: ElectionRepository) {}

  async findMany(query?: ElectionFilterQuery): Promise<ApiResponse<PaginatedResult<ElectionWithCounts>>> {
    try {
      const data = await this.repo.findMany(query);
      return { success: true, data };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memuat daftar pemilihan');
      return { success: false, error: errorMsg };
    }
  }

  async findById(id: string): Promise<ApiResponse<ElectionWithCounts>> {
    try {
      const data = await this.repo.findById(id);
      if (!data) return { success: false, error: 'Pemilihan tidak ditemukan' };
      return { success: true, data };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memuat pemilihan');
      return { success: false, error: errorMsg };
    }
  }

  async findActive(): Promise<ApiResponse<ElectionWithCounts[]>> {
    try {
      const data = await this.repo.findActive();
      return { success: true, data };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memuat pemilihan aktif');
      return { success: false, error: errorMsg };
    }
  }

  async getFeatured(): Promise<ApiResponse<ElectionWithCounts | null>> {
    try {
      const data = await this.repo.getFeatured();
      return { success: true, data };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memuat pemilihan sorotan');
      return { success: false, error: errorMsg };
    }
  }

  async setFeatured(id: string): Promise<ApiResponse<boolean>> {
    try {
      const ok = await this.repo.setFeatured(id);
      if (!ok) return { success: false, error: 'Pemilihan tidak ditemukan' };
      return { success: true, data: true };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal mengubah status sorotan pemilihan');
      return { success: false, error: errorMsg };
    }
  }

  async create(dto: CreateElectionDto): Promise<ApiResponse<ElectionEntity>> {
    const parse = createElectionSchema.safeParse(dto);
    if (!parse.success) {
      return { success: false, error: parse.error.issues[0]?.message || 'Data tidak valid' };
    }

    try {
      const created = await this.repo.create(dto);
      return { success: true, data: created };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal membuat pemilihan');
      return { success: false, error: errorMsg };
    }
  }

  async update(id: string, dto: UpdateElectionDto): Promise<ApiResponse<ElectionEntity>> {
    const parse = updateElectionSchema.safeParse(dto);
    if (!parse.success) {
      return { success: false, error: parse.error.issues[0]?.message || 'Data tidak valid' };
    }

    try {
      const updated = await this.repo.update(id, dto);
      if (!updated) return { success: false, error: 'Pemilihan tidak ditemukan' };
      return { success: true, data: updated };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memperbarui pemilihan');
      return { success: false, error: errorMsg };
    }
  }

  async softDelete(id: string, deletedBy?: string): Promise<ApiResponse<boolean>> {
    try {
      const ok = await this.repo.softDelete(id, deletedBy);
      if (!ok) return { success: false, error: 'Pemilihan tidak ditemukan atau sudah dihapus' };
      return { success: true, data: true };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal menghapus pemilihan');
      return { success: false, error: errorMsg };
    }
  }
}
