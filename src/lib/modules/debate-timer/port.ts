import type { DebateTimerState } from './types';

export interface DebateTimerPort {
  getState(electionId: string): Promise<DebateTimerState | null>;
  /** Menimpa/menulis state RUNNING baru — pemanggil (service) yang wajib memvalidasi tidak ada timer aktif lain. */
  start(electionId: string, durationMs: number): Promise<DebateTimerState>;
  /** Null jika belum pernah ada timer untuk election ini. */
  stop(electionId: string): Promise<DebateTimerState | null>;
}
