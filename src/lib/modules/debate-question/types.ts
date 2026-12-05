export interface DebateQuestionCategoryEntity {
  id: string;
  electionId: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  createdBy: string | null;
  updatedBy: string | null;
  deletedBy: string | null;
}

export interface DebateQuestionCategoryWithStats extends DebateQuestionCategoryEntity {
  totalQuestions: number;
  remainingQuestions: number;
}

export interface DebateQuestionEntity {
  id: string;
  categoryId: string;
  text: string;
  isUsed: boolean;
  usedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  createdBy: string | null;
  updatedBy: string | null;
  deletedBy: string | null;
}
