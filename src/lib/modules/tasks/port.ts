import type { TaskEntity, TaskType } from './types';

export interface TaskLifecyclePort {
  startTask(type: TaskType, totalItems?: number): Promise<TaskEntity>;
  getTask(id: string): Promise<TaskEntity | null>;
  updateProgress(id: string, processedItems: number, totalItems?: number): Promise<TaskEntity | null>;
  completeTask(id: string, resultSummary?: Record<string, unknown>): Promise<TaskEntity | null>;
  failTask(id: string, errorMessage: string): Promise<TaskEntity | null>;
}
