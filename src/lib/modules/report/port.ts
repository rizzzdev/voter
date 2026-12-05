import type { ElectionTallyReport, TurnoutSummary } from './types';

export interface ReportPort {
  getElectionTally(electionId: string): Promise<ElectionTallyReport | null>;
  getGlobalTurnout(): Promise<TurnoutSummary>;
  generateMinutesPdf(electionId: string): Promise<{ filename: string; content: Buffer } | null>;
}
