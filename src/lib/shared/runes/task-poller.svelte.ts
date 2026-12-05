import type { TaskEntity, TaskStatus } from '$lib/modules/tasks';

export interface TaskPollerOptions {
  intervalMs?: number;
  onComplete?: (task: TaskEntity) => void;
  onError?: (errorMessage: string) => void;
}

export function createTaskPoller(
  getTaskId: () => string | null | undefined,
  options: TaskPollerOptions = {}
) {
  const intervalMs = options.intervalMs ?? 1500;

  let task = $state<TaskEntity | null>(null);
  let progress = $state<number>(0);
  let status = $state<TaskStatus>('PENDING');
  let isProcessing = $state<boolean>(false);
  let error = $state<string | null>(null);

  $effect(() => {
    const taskId = getTaskId();
    if (!taskId) {
      task = null;
      progress = 0;
      status = 'PENDING';
      isProcessing = false;
      error = null;
      return;
    }

    isProcessing = true;
    error = null;

    let timer: ReturnType<typeof setInterval> | null = null;
    let isCancelled = false;

    async function poll() {
      if (isCancelled || !taskId) return;
      try {
        const response = await fetch(`/api/tasks/${taskId}`);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: Gagal memuat status tugas`);
        }
        const json = await response.json();
        if (json.success && json.data) {
          const currentTask: TaskEntity = json.data;
          task = currentTask;
          progress = currentTask.progress;
          status = currentTask.status;

          if (currentTask.status === 'COMPLETED') {
            isProcessing = false;
            if (timer) clearInterval(timer);
            options.onComplete?.(currentTask);
          } else if (currentTask.status === 'FAILED') {
            isProcessing = false;
            error = currentTask.errorMessage || 'Tugas gagal dijalankan';
            if (timer) clearInterval(timer);
            options.onError?.(error);
          }
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Kesalahan jaringan saat polling';
        error = msg;
      }
    }

    // Polling perdana segera
    poll();

    // Jalankan interval polling berkala
    timer = setInterval(poll, intervalMs);

    return () => {
      isCancelled = true;
      if (timer) clearInterval(timer);
    };
  });

  return {
    get task() {
      return task;
    },
    get progress() {
      return progress;
    },
    get status() {
      return status;
    },
    get isProcessing() {
      return isProcessing;
    },
    get error() {
      return error;
    }
  };
}
