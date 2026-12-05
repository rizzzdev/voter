import type { DebateQuestionCategoryPort, DebateQuestionPort } from './port';
import type { DebateQuestionCategoryEntity, DebateQuestionCategoryWithStats, DebateQuestionEntity } from './types';
import type {
  CreateDebateQuestionCategoryDto,
  UpdateDebateQuestionCategoryDto,
  CreateDebateQuestionDto,
  UpdateDebateQuestionDto
} from './dto';

export class DebateQuestionCategoryRepository {
  constructor(private readonly adapter: DebateQuestionCategoryPort) {}

  async findByElectionId(electionId: string): Promise<DebateQuestionCategoryWithStats[]> {
    return this.adapter.findByElectionId(electionId);
  }

  async findById(id: string): Promise<DebateQuestionCategoryEntity | null> {
    return this.adapter.findById(id);
  }

  async create(data: CreateDebateQuestionCategoryDto): Promise<DebateQuestionCategoryEntity> {
    return this.adapter.create(data);
  }

  async update(id: string, data: UpdateDebateQuestionCategoryDto): Promise<DebateQuestionCategoryEntity | null> {
    return this.adapter.update(id, data);
  }

  async softDelete(id: string, deletedBy?: string): Promise<boolean> {
    return this.adapter.softDelete(id, deletedBy);
  }
}

export class DebateQuestionRepository {
  constructor(private readonly adapter: DebateQuestionPort) {}

  async findByCategoryId(categoryId: string): Promise<DebateQuestionEntity[]> {
    return this.adapter.findByCategoryId(categoryId);
  }

  async findById(id: string): Promise<DebateQuestionEntity | null> {
    return this.adapter.findById(id);
  }

  async create(data: CreateDebateQuestionDto): Promise<DebateQuestionEntity> {
    return this.adapter.create(data);
  }

  async update(id: string, data: UpdateDebateQuestionDto): Promise<DebateQuestionEntity | null> {
    return this.adapter.update(id, data);
  }

  async softDelete(id: string, deletedBy?: string): Promise<boolean> {
    return this.adapter.softDelete(id, deletedBy);
  }

  async drawRandomUnused(categoryId: string): Promise<DebateQuestionEntity | null> {
    return this.adapter.drawRandomUnused(categoryId);
  }

  async markUnused(id: string, updatedBy?: string): Promise<DebateQuestionEntity | null> {
    return this.adapter.markUnused(id, updatedBy);
  }
}
