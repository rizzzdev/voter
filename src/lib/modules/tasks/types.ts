export type TaskStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
export type TaskType = 'EXCEL_VOTER_IMPORT' | 'BALLOT_RECOUNT' | 'REPORT_EXPORT';

export interface TaskEntity {
  id: string;
  type: TaskType;
  status: TaskStatus;
  progress: number; // 0 to 100
  totalItems: number;
  processedItems: number;
  errorMessage?: string;
  resultSummary?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}
