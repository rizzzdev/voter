import { DebateTimerRepository } from './repository';
import type { DebateTimerState, DebateTimerSnapshot } from './types';
import type { ApiResponse } from '../common';
import { toSafeErrorMessage } from '../../errors';
import { startDebateTimerSchema } from './validator';

function computeSnapshot(state: DebateTimerState): DebateTimerSnapshot {
  const now = Date.now();
  let remainingMs = 0;

  if (state.status === 'RUNNING' && state.startedAt !== null) {
    remainingMs = Math.max(0, state.durationMs - (now - state.startedAt));
  } else if (state.status === 'STOPPED' && state.startedAt !== null && state.stoppedAt !== null) {
    remainingMs = Math.max(0, state.durationMs - (state.stoppedAt - state.startedAt));
  }

  return {
    ...state,
    remainingMs,
    isExpired: state.status === 'RUNNING' && remainingMs <= 0
  };
}

const IDLE_SNAPSHOT = (electionId: string): DebateTimerSnapshot => ({
  electionId,
  durationMs: 0,
  startedAt: null,
  stoppedAt: null,
  status: 'IDLE',
  remainingMs: 0,
  isExpired: false
});

export class DebateTimerService {
  constructor(private readonly repo: DebateTimerRepository) {}

  async getSnapshot(electionId: string): Promise<ApiResponse<DebateTimerSnapshot>> {
    try {
      const state = await this.repo.getState(electionId);
      return { success: true, data: state ? computeSnapshot(state) : IDLE_SNAPSHOT(electionId) };
    } catch (err: unknown) {
      return { success: false, error: toSafeErrorMessage(err, 'Gagal memuat status timer') };
    }
  }

  /**
   * Hanya menolak start baru jika timer SEDANG berjalan (belum habis & belum distop) — inilah
   * yang menjaga aturan "tidak boleh restart selain karena habis atau distop user", ditegakkan di
   * server, bukan cuma di client (yang bisa direload/di-bypass).
   */
  async start(electionId: string, durationSeconds: number): Promise<ApiResponse<DebateTimerSnapshot>> {
    const parse = startDebateTimerSchema.safeParse({ electionId, durationSeconds });
    if (!parse.success) {
      return { success: false, error: parse.error.issues[0]?.message || 'Durasi timer tidak valid' };
    }

    try {
      const current = await this.repo.getState(electionId);
      if (current) {
        const snapshot = computeSnapshot(current);
        if (snapshot.status === 'RUNNING' && !snapshot.isExpired) {
          return { success: false, error: 'Timer masih berjalan — hentikan dahulu sebelum memulai ulang' };
        }
      }

      const state = await this.repo.start(electionId, durationSeconds * 1000);
      return { success: true, data: computeSnapshot(state) };
    } catch (err: unknown) {
      return { success: false, error: toSafeErrorMessage(err, 'Gagal memulai timer') };
    }
  }

  async stop(electionId: string): Promise<ApiResponse<DebateTimerSnapshot>> {
    try {
      const state = await this.repo.stop(electionId);
      if (!state) return { success: false, error: 'Timer belum pernah dimulai' };
      return { success: true, data: computeSnapshot(state) };
    } catch (err: unknown) {
      return { success: false, error: toSafeErrorMessage(err, 'Gagal menghentikan timer') };
    }
  }
}
