import type { DebateQuestionCategoryEntity, DebateQuestionCategoryWithStats, DebateQuestionEntity } from './types';
import type {
  CreateDebateQuestionCategoryDto,
  UpdateDebateQuestionCategoryDto,
  CreateDebateQuestionDto,
  UpdateDebateQuestionDto
} from './dto';

export interface DebateQuestionCategoryPort {
  findByElectionId(electionId: string): Promise<DebateQuestionCategoryWithStats[]>;
  findById(id: string): Promise<DebateQuestionCategoryEntity | null>;
  create(data: CreateDebateQuestionCategoryDto): Promise<DebateQuestionCategoryEntity>;
  update(id: string, data: UpdateDebateQuestionCategoryDto): Promise<DebateQuestionCategoryEntity | null>;
  softDelete(id: string, deletedBy?: string): Promise<boolean>;
}

export interface DebateQuestionPort {
  findByCategoryId(categoryId: string): Promise<DebateQuestionEntity[]>;
  findById(id: string): Promise<DebateQuestionEntity | null>;
  create(data: CreateDebateQuestionDto): Promise<DebateQuestionEntity>;
  update(id: string, data: UpdateDebateQuestionDto): Promise<DebateQuestionEntity | null>;
  softDelete(id: string, deletedBy?: string): Promise<boolean>;
  /** Mengunci & mengambil 1 pertanyaan acak yang belum dipakai dari kategori, lalu menandainya used. Null jika kategori sudah habis. */
  drawRandomUnused(categoryId: string): Promise<DebateQuestionEntity | null>;
  /** Mengembalikan pertanyaan ke status belum dipakai (koreksi salah pencet draw). */
  markUnused(id: string, updatedBy?: string): Promise<DebateQuestionEntity | null>;
}
