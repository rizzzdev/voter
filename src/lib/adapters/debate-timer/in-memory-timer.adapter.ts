import type { DebateTimerPort, DebateTimerState } from '$lib/modules';

export class InMemoryTimerAdapter implements DebateTimerPort {
  private readonly store = new Map<string, DebateTimerState>();

  async getState(electionId: string): Promise<DebateTimerState | null> {
    return this.store.get(electionId) ?? null;
  }

  async start(electionId: string, durationMs: number): Promise<DebateTimerState> {
    const state: DebateTimerState = {
      electionId,
      durationMs,
      startedAt: Date.now(),
      stoppedAt: null,
      status: 'RUNNING'
    };
    this.store.set(electionId, state);
    return state;
  }

  async stop(electionId: string): Promise<DebateTimerState | null> {
    const current = this.store.get(electionId);
    if (!current) return null;

    const state: DebateTimerState = { ...current, status: 'STOPPED', stoppedAt: Date.now() };
    this.store.set(electionId, state);
    return state;
  }
}
