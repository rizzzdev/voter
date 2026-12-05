import type { CandidateWithVotes } from '../candidate';

export interface TurnoutSummary {
  totalEligible: number;
  totalVoted: number;
  percentage: number;
  byUserType: Record<string, { total: number; voted: number; percentage: number }>;
  byGroup: Record<string, { total: number; voted: number; percentage: number }>;
}

export interface ElectionTallyReport {
  electionId: string;
  title: string;
  status: string;
  startDate: Date;
  endDate: Date;
  candidates: CandidateWithVotes[];
  turnout: TurnoutSummary;
  generatedAt: Date;
}
