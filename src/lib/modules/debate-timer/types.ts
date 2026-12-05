export type DebateTimerStatus = 'IDLE' | 'RUNNING' | 'STOPPED';

/** State otoritatif yang dipersist (Redis atau fallback in-memory) — cuma epoch ms, bukan durasi tersisa. */
export interface DebateTimerState {
  electionId: string;
  durationMs: number;
  startedAt: number | null;
  stoppedAt: number | null;
  status: DebateTimerStatus;
}

/** State + waktu tersisa terhitung on-the-fly saat dibaca — sengaja tidak dipersist supaya selalu akurat. */
export interface DebateTimerSnapshot extends DebateTimerState {
  remainingMs: number;
  isExpired: boolean;
}
