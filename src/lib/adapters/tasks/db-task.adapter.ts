import type { TaskLifecyclePort, TaskEntity, TaskType } from '$lib/modules';

export class DbTaskLifecycleAdapter implements TaskLifecyclePort {
  private tasks: Map<string, TaskEntity> = new Map();

  async startTask(type: TaskType, totalItems: number = 100): Promise<TaskEntity> {
    const id = crypto.randomUUID();
    const now = new Date();

    const task: TaskEntity = {
      id,
      type,
      status: 'PROCESSING',
      progress: 0,
      totalItems,
      processedItems: 0,
      createdAt: now,
      updatedAt: now
    };

    this.tasks.set(id, task);
    return { ...task };
  }

  async getTask(id: string): Promise<TaskEntity | null> {
    const task = this.tasks.get(id);
    if (!task) return null;
    return { ...task };
  }

  async updateProgress(id: string, processedItems: number, totalItems?: number): Promise<TaskEntity | null> {
    const task = this.tasks.get(id);
    if (!task) return null;

    if (totalItems !== undefined) task.totalItems = totalItems;
    task.processedItems = processedItems;
    task.progress = Math.min(100, Math.round((processedItems / task.totalItems) * 100));
    task.updatedAt = new Date();

    this.tasks.set(id, task);
    return { ...task };
  }

  async completeTask(id: string, resultSummary?: Record<string, unknown>): Promise<TaskEntity | null> {
    const task = this.tasks.get(id);
    if (!task) return null;

    task.status = 'COMPLETED';
    task.progress = 100;
    task.processedItems = task.totalItems;
    task.resultSummary = resultSummary;
    task.updatedAt = new Date();

    this.tasks.set(id, task);
    return { ...task };
  }

  async failTask(id: string, errorMessage: string): Promise<TaskEntity | null> {
    const task = this.tasks.get(id);
    if (!task) return null;

    task.status = 'FAILED';
    task.errorMessage = errorMessage;
    task.updatedAt = new Date();

    this.tasks.set(id, task);
    return { ...task };
  }
}
