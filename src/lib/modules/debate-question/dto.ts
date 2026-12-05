export interface CreateDebateQuestionCategoryDto {
  electionId: string;
  name: string;
  createdBy?: string;
}

export interface UpdateDebateQuestionCategoryDto {
  name?: string;
  updatedBy?: string;
}

export interface CreateDebateQuestionDto {
  categoryId: string;
  text: string;
  createdBy?: string;
}

export interface UpdateDebateQuestionDto {
  text?: string;
  updatedBy?: string;
}
