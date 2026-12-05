import type { DebateTimerPort } from './port';
import type { DebateTimerState } from './types';

export class DebateTimerRepository {
  constructor(private readonly adapter: DebateTimerPort) {}

  async getState(electionId: string): Promise<DebateTimerState | null> {
    return this.adapter.getState(electionId);
  }

  async start(electionId: string, durationMs: number): Promise<DebateTimerState> {
    return this.adapter.start(electionId, durationMs);
  }

  async stop(electionId: string): Promise<DebateTimerState | null> {
    return this.adapter.stop(electionId);
  }
}
