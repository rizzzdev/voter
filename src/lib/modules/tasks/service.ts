import type { TaskLifecyclePort } from './port';
import type { TaskEntity, TaskType } from './types';
import type { ApiResponse } from '../common';
import { toSafeErrorMessage } from '../../errors';

export class TaskLifecycleService {
  constructor(private readonly adapter: TaskLifecyclePort) {}

  async startTask(type: TaskType, totalItems: number = 100): Promise<ApiResponse<TaskEntity>> {
    try {
      const task = await this.adapter.startTask(type, totalItems);
      return { success: true, data: task };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memulai task');
      return { success: false, error: errorMsg };
    }
  }

  async getTask(id: string): Promise<ApiResponse<TaskEntity>> {
    try {
      const task = await this.adapter.getTask(id);
      if (!task) return { success: false, error: 'Task tidak ditemukan' };
      return { success: true, data: task };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memuat status task');
      return { success: false, error: errorMsg };
    }
  }

  async updateProgress(id: string, processed: number, total?: number): Promise<ApiResponse<TaskEntity>> {
    try {
      const task = await this.adapter.updateProgress(id, processed, total);
      if (!task) return { success: false, error: 'Task tidak ditemukan' };
      return { success: true, data: task };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal update progres task');
      return { success: false, error: errorMsg };
    }
  }

  async completeTask(id: string, summary?: Record<string, unknown>): Promise<ApiResponse<TaskEntity>> {
    try {
      const task = await this.adapter.completeTask(id, summary);
      if (!task) return { success: false, error: 'Task tidak ditemukan' };
      return { success: true, data: task };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal menyelesaikan task');
      return { success: false, error: errorMsg };
    }
  }
}
