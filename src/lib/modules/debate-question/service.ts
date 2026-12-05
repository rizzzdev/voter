import { DebateQuestionCategoryRepository, DebateQuestionRepository } from './repository';
import type {
  CreateDebateQuestionCategoryDto,
  UpdateDebateQuestionCategoryDto,
  CreateDebateQuestionDto,
  UpdateDebateQuestionDto
} from './dto';
import type { DebateQuestionCategoryEntity, DebateQuestionCategoryWithStats, DebateQuestionEntity } from './types';
import type { ApiResponse } from '../common';
import { toSafeErrorMessage } from '../../errors';
import {
  createDebateQuestionCategorySchema,
  updateDebateQuestionCategorySchema,
  createDebateQuestionSchema,
  updateDebateQuestionSchema
} from './validator';

export class DebateQuestionCategoryService {
  constructor(private readonly repo: DebateQuestionCategoryRepository) {}

  async findByElectionId(electionId: string): Promise<ApiResponse<DebateQuestionCategoryWithStats[]>> {
    try {
      const data = await this.repo.findByElectionId(electionId);
      return { success: true, data };
    } catch (err: unknown) {
      return { success: false, error: toSafeErrorMessage(err, 'Gagal memuat kategori pertanyaan debat') };
    }
  }

  async findById(id: string): Promise<ApiResponse<DebateQuestionCategoryEntity>> {
    try {
      const data = await this.repo.findById(id);
      if (!data) return { success: false, error: 'Kategori tidak ditemukan' };
      return { success: true, data };
    } catch (err: unknown) {
      return { success: false, error: toSafeErrorMessage(err, 'Gagal memuat kategori pertanyaan debat') };
    }
  }

  async create(dto: CreateDebateQuestionCategoryDto): Promise<ApiResponse<DebateQuestionCategoryEntity>> {
    const parse = createDebateQuestionCategorySchema.safeParse(dto);
    if (!parse.success) {
      return { success: false, error: parse.error.issues[0]?.message || 'Data kategori tidak valid' };
    }

    try {
      const created = await this.repo.create(dto);
      return { success: true, data: created };
    } catch (err: unknown) {
      return { success: false, error: toSafeErrorMessage(err, 'Gagal menambahkan kategori pertanyaan') };
    }
  }

  async update(id: string, dto: UpdateDebateQuestionCategoryDto): Promise<ApiResponse<DebateQuestionCategoryEntity>> {
    const parse = updateDebateQuestionCategorySchema.safeParse(dto);
    if (!parse.success) {
      return { success: false, error: parse.error.issues[0]?.message || 'Data kategori tidak valid' };
    }

    try {
      const updated = await this.repo.update(id, dto);
      if (!updated) return { success: false, error: 'Kategori tidak ditemukan' };
      return { success: true, data: updated };
    } catch (err: unknown) {
      return { success: false, error: toSafeErrorMessage(err, 'Gagal memperbarui kategori pertanyaan') };
    }
  }

  async softDelete(id: string, deletedBy?: string): Promise<ApiResponse<boolean>> {
    try {
      const ok = await this.repo.softDelete(id, deletedBy);
      if (!ok) return { success: false, error: 'Kategori tidak ditemukan atau sudah dihapus' };
      return { success: true, data: true };
    } catch (err: unknown) {
      return { success: false, error: toSafeErrorMessage(err, 'Gagal menghapus kategori pertanyaan') };
    }
  }
}

export class DebateQuestionService {
  constructor(
    private readonly repo: DebateQuestionRepository,
    private readonly categoryRepo: DebateQuestionCategoryRepository
  ) {}

  async findByCategoryId(categoryId: string): Promise<ApiResponse<DebateQuestionEntity[]>> {
    try {
      const data = await this.repo.findByCategoryId(categoryId);
      return { success: true, data };
    } catch (err: unknown) {
      return { success: false, error: toSafeErrorMessage(err, 'Gagal memuat daftar pertanyaan') };
    }
  }

  async create(dto: CreateDebateQuestionDto): Promise<ApiResponse<DebateQuestionEntity>> {
    const parse = createDebateQuestionSchema.safeParse(dto);
    if (!parse.success) {
      return { success: false, error: parse.error.issues[0]?.message || 'Data pertanyaan tidak valid' };
    }

    try {
      const category = await this.categoryRepo.findById(dto.categoryId);
      if (!category) return { success: false, error: 'Kategori tidak ditemukan' };

      const created = await this.repo.create(dto);
      return { success: true, data: created };
    } catch (err: unknown) {
      return { success: false, error: toSafeErrorMessage(err, 'Gagal menambahkan pertanyaan') };
    }
  }

  async update(id: string, dto: UpdateDebateQuestionDto): Promise<ApiResponse<DebateQuestionEntity>> {
    const parse = updateDebateQuestionSchema.safeParse(dto);
    if (!parse.success) {
      return { success: false, error: parse.error.issues[0]?.message || 'Data pertanyaan tidak valid' };
    }

    try {
      const updated = await this.repo.update(id, dto);
      if (!updated) return { success: false, error: 'Pertanyaan tidak ditemukan' };
      return { success: true, data: updated };
    } catch (err: unknown) {
      return { success: false, error: toSafeErrorMessage(err, 'Gagal memperbarui pertanyaan') };
    }
  }

  async softDelete(id: string, deletedBy?: string): Promise<ApiResponse<boolean>> {
    try {
      const ok = await this.repo.softDelete(id, deletedBy);
      if (!ok) return { success: false, error: 'Pertanyaan tidak ditemukan atau sudah dihapus' };
      return { success: true, data: true };
    } catch (err: unknown) {
      return { success: false, error: toSafeErrorMessage(err, 'Gagal menghapus pertanyaan') };
    }
  }

  /** Mengacak & mengunci 1 pertanyaan dari kategori. Gagal jika kategori sudah habis. */
  async draw(categoryId: string): Promise<ApiResponse<DebateQuestionEntity>> {
    try {
      const category = await this.categoryRepo.findById(categoryId);
      if (!category) return { success: false, error: 'Kategori tidak ditemukan' };

      const drawn = await this.repo.drawRandomUnused(categoryId);
      if (!drawn) return { success: false, error: 'Kategori ini sudah habis — tidak ada pertanyaan tersisa' };
      return { success: true, data: drawn };
    } catch (err: unknown) {
      return { success: false, error: toSafeErrorMessage(err, 'Gagal mengacak pertanyaan') };
    }
  }

  /** Koreksi salah pencet draw — kembalikan pertanyaan ke pool "belum dipakai". */
  async markUnused(id: string, updatedBy?: string): Promise<ApiResponse<DebateQuestionEntity>> {
    try {
      const updated = await this.repo.markUnused(id, updatedBy);
      if (!updated) return { success: false, error: 'Pertanyaan tidak ditemukan' };
      return { success: true, data: updated };
    } catch (err: unknown) {
      return { success: false, error: toSafeErrorMessage(err, 'Gagal membatalkan status pemakaian pertanyaan') };
    }
  }
}
