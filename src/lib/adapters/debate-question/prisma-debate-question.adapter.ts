import type {
  DebateQuestionCategoryPort,
  DebateQuestionCategoryEntity,
  DebateQuestionCategoryWithStats,
  CreateDebateQuestionCategoryDto,
  UpdateDebateQuestionCategoryDto,
  DebateQuestionPort,
  DebateQuestionEntity,
  CreateDebateQuestionDto,
  UpdateDebateQuestionDto
} from '$lib/modules';
import { prisma } from '$lib/db';

export class PrismaDebateQuestionCategoryAdapter implements DebateQuestionCategoryPort {
  async findByElectionId(electionId: string): Promise<DebateQuestionCategoryWithStats[]> {
    const categories = await prisma.debateQuestionCategory.findMany({
      where: { electionId, deletedAt: null },
      orderBy: { createdAt: 'asc' }
    });
    if (categories.length === 0) return [];

    const counts = await prisma.debateQuestion.groupBy({
      by: ['categoryId', 'isUsed'],
      where: { categoryId: { in: categories.map((c) => c.id) }, deletedAt: null },
      _count: { _all: true }
    });

    const statsByCategory = new Map<string, { total: number; remaining: number }>();
    for (const row of counts) {
      const entry = statsByCategory.get(row.categoryId) ?? { total: 0, remaining: 0 };
      entry.total += row._count._all;
      if (!row.isUsed) entry.remaining += row._count._all;
      statsByCategory.set(row.categoryId, entry);
    }

    return categories.map((category) => {
      const stats = statsByCategory.get(category.id) ?? { total: 0, remaining: 0 };
      return {
        ...category,
        totalQuestions: stats.total,
        remainingQuestions: stats.remaining
      };
    });
  }

  async findById(id: string): Promise<DebateQuestionCategoryEntity | null> {
    return prisma.debateQuestionCategory.findFirst({ where: { id, deletedAt: null } });
  }

  async create(data: CreateDebateQuestionCategoryDto): Promise<DebateQuestionCategoryEntity> {
    return prisma.debateQuestionCategory.create({
      data: {
        electionId: data.electionId,
        name: data.name.trim(),
        createdBy: data.createdBy || null
      }
    });
  }

  async update(id: string, data: UpdateDebateQuestionCategoryDto): Promise<DebateQuestionCategoryEntity | null> {
    const existing = await this.findById(id);
    if (!existing) return null;

    return prisma.debateQuestionCategory.update({
      where: { id },
      data: {
        name: data.name !== undefined ? data.name.trim() : undefined,
        updatedBy: data.updatedBy || null
      }
    });
  }

  async softDelete(id: string, deletedBy?: string): Promise<boolean> {
    const existing = await this.findById(id);
    if (!existing) return false;

    await prisma.debateQuestionCategory.update({
      where: { id },
      data: { deletedAt: new Date(), deletedBy: deletedBy || null }
    });
    return true;
  }
}

export class PrismaDebateQuestionAdapter implements DebateQuestionPort {
  async findByCategoryId(categoryId: string): Promise<DebateQuestionEntity[]> {
    return prisma.debateQuestion.findMany({
      where: { categoryId, deletedAt: null },
      orderBy: { createdAt: 'asc' }
    });
  }

  async findById(id: string): Promise<DebateQuestionEntity | null> {
    return prisma.debateQuestion.findFirst({ where: { id, deletedAt: null } });
  }

  async create(data: CreateDebateQuestionDto): Promise<DebateQuestionEntity> {
    return prisma.debateQuestion.create({
      data: {
        categoryId: data.categoryId,
        text: data.text.trim(),
        createdBy: data.createdBy || null
      }
    });
  }

  async update(id: string, data: UpdateDebateQuestionDto): Promise<DebateQuestionEntity | null> {
    const existing = await this.findById(id);
    if (!existing) return null;

    return prisma.debateQuestion.update({
      where: { id },
      data: {
        text: data.text !== undefined ? data.text.trim() : undefined,
        updatedBy: data.updatedBy || null
      }
    });
  }

  async softDelete(id: string, deletedBy?: string): Promise<boolean> {
    const existing = await this.findById(id);
    if (!existing) return false;

    await prisma.debateQuestion.update({
      where: { id },
      data: { deletedAt: new Date(), deletedBy: deletedBy || null }
    });
    return true;
  }

  async drawRandomUnused(categoryId: string): Promise<DebateQuestionEntity | null> {
    return prisma.$transaction(async (tx) => {
      // ORDER BY RANDOM() + FOR UPDATE SKIP LOCKED: mengunci 1 baris acak yang belum dipakai
      // supaya dua panitia yang klik "acak" bersamaan tidak pernah mendapat pertanyaan yang sama.
      const rows = await tx.$queryRaw<{ id: string }[]>`
        SELECT id FROM debate_questions
        WHERE category_id = ${categoryId} AND is_used = false AND deleted_at IS NULL
        ORDER BY RANDOM()
        LIMIT 1
        FOR UPDATE SKIP LOCKED
      `;

      if (rows.length === 0) return null;

      return tx.debateQuestion.update({
        where: { id: rows[0].id },
        data: { isUsed: true, usedAt: new Date() }
      });
    });
  }

  async markUnused(id: string, updatedBy?: string): Promise<DebateQuestionEntity | null> {
    const existing = await this.findById(id);
    if (!existing) return null;

    return prisma.debateQuestion.update({
      where: { id },
      data: { isUsed: false, usedAt: null, updatedBy: updatedBy || null }
    });
  }
}
