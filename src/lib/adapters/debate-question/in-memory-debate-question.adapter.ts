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

export class InMemoryDebateQuestionCategoryAdapter implements DebateQuestionCategoryPort {
  private categories: Map<string, DebateQuestionCategoryEntity> = new Map();

  constructor(initial: DebateQuestionCategoryEntity[] = []) {
    for (const category of initial) this.categories.set(category.id, { ...category });
  }

  async findByElectionId(electionId: string): Promise<DebateQuestionCategoryWithStats[]> {
    return Array.from(this.categories.values())
      .filter((category) => !category.deletedAt && category.electionId === electionId)
      .map((category) => ({ ...category, totalQuestions: 0, remainingQuestions: 0 }));
  }

  async findById(id: string): Promise<DebateQuestionCategoryEntity | null> {
    const category = this.categories.get(id);
    if (!category || category.deletedAt) return null;
    return { ...category };
  }

  async create(data: CreateDebateQuestionCategoryDto): Promise<DebateQuestionCategoryEntity> {
    const id = crypto.randomUUID();
    const now = new Date();
    const category: DebateQuestionCategoryEntity = {
      id,
      electionId: data.electionId,
      name: data.name,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
      createdBy: data.createdBy || null,
      updatedBy: null,
      deletedBy: null
    };
    this.categories.set(id, category);
    return { ...category };
  }

  async update(id: string, data: UpdateDebateQuestionCategoryDto): Promise<DebateQuestionCategoryEntity | null> {
    const category = this.categories.get(id);
    if (!category || category.deletedAt) return null;

    const updated: DebateQuestionCategoryEntity = {
      ...category,
      name: data.name !== undefined ? data.name : category.name,
      updatedAt: new Date(),
      updatedBy: data.updatedBy || null
    };
    this.categories.set(id, updated);
    return { ...updated };
  }

  async softDelete(id: string, deletedBy?: string): Promise<boolean> {
    const category = this.categories.get(id);
    if (!category || category.deletedAt) return false;

    category.deletedAt = new Date();
    category.deletedBy = deletedBy || null;
    this.categories.set(id, category);
    return true;
  }
}

export class InMemoryDebateQuestionAdapter implements DebateQuestionPort {
  private questions: Map<string, DebateQuestionEntity> = new Map();

  constructor(initial: DebateQuestionEntity[] = []) {
    for (const question of initial) this.questions.set(question.id, { ...question });
  }

  async findByCategoryId(categoryId: string): Promise<DebateQuestionEntity[]> {
    return Array.from(this.questions.values()).filter(
      (question) => !question.deletedAt && question.categoryId === categoryId
    );
  }

  async findById(id: string): Promise<DebateQuestionEntity | null> {
    const question = this.questions.get(id);
    if (!question || question.deletedAt) return null;
    return { ...question };
  }

  async create(data: CreateDebateQuestionDto): Promise<DebateQuestionEntity> {
    const id = crypto.randomUUID();
    const now = new Date();
    const question: DebateQuestionEntity = {
      id,
      categoryId: data.categoryId,
      text: data.text,
      isUsed: false,
      usedAt: null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
      createdBy: data.createdBy || null,
      updatedBy: null,
      deletedBy: null
    };
    this.questions.set(id, question);
    return { ...question };
  }

  async update(id: string, data: UpdateDebateQuestionDto): Promise<DebateQuestionEntity | null> {
    const question = this.questions.get(id);
    if (!question || question.deletedAt) return null;

    const updated: DebateQuestionEntity = {
      ...question,
      text: data.text !== undefined ? data.text : question.text,
      updatedAt: new Date(),
      updatedBy: data.updatedBy || null
    };
    this.questions.set(id, updated);
    return { ...updated };
  }

  async softDelete(id: string, deletedBy?: string): Promise<boolean> {
    const question = this.questions.get(id);
    if (!question || question.deletedAt) return false;

    question.deletedAt = new Date();
    question.deletedBy = deletedBy || null;
    this.questions.set(id, question);
    return true;
  }

  async drawRandomUnused(categoryId: string): Promise<DebateQuestionEntity | null> {
    const unused = Array.from(this.questions.values()).filter(
      (question) => !question.deletedAt && question.categoryId === categoryId && !question.isUsed
    );
    if (unused.length === 0) return null;

    const picked = unused[Math.floor(Math.random() * unused.length)];
    picked.isUsed = true;
    picked.usedAt = new Date();
    this.questions.set(picked.id, picked);
    return { ...picked };
  }

  async markUnused(id: string, updatedBy?: string): Promise<DebateQuestionEntity | null> {
    const question = this.questions.get(id);
    if (!question || question.deletedAt) return null;

    question.isUsed = false;
    question.usedAt = null;
    question.updatedBy = updatedBy || null;
    this.questions.set(id, question);
    return { ...question };
  }
}
