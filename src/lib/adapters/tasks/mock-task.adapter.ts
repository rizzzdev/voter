import type { TaskLifecyclePort, TaskEntity, TaskType } from '$lib/modules';

export class MockTaskLifecycleAdapter implements TaskLifecyclePort {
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

    // Otomatis simulasi peningkatan progres asinkron di latar belakang
    this.simulateProgress(id, totalItems);

    return { ...task };
  }

  private simulateProgress(id: string, totalItems: number): void {
    let processed = 0;
    const interval = setInterval(() => {
      const task = this.tasks.get(id);
      if (!task || task.status === 'COMPLETED' || task.status === 'FAILED') {
        clearInterval(interval);
        return;
      }

      processed += Math.ceil(totalItems / 4);
      if (processed >= totalItems) {
        processed = totalItems;
        task.progress = 100;
        task.processedItems = totalItems;
        task.status = 'COMPLETED';
        task.updatedAt = new Date();
        task.resultSummary = {
          successCount: totalItems,
          errorCount: 0,
          importedRows: totalItems
        };
        clearInterval(interval);
      } else {
        task.processedItems = processed;
        task.progress = Math.round((processed / totalItems) * 100);
        task.updatedAt = new Date();
      }

      this.tasks.set(id, task);
    }, 400); // 400ms per step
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
