import type {
  ReportPort,
  ElectionTallyReport,
  TurnoutSummary,
  ElectionPort,
  CandidatePort,
  VoterEligibilityPort,
  VoterEligibilityEntity,
  UserPort
} from '$lib/modules';
import { generateMinutesPdfBuffer, minutesPdfFilename } from '$lib/server/minutes-pdf';

interface InMemoryEligibilitySource {
  getAllInMemory(): VoterEligibilityEntity[];
}

function hasGetAllInMemory(
  adapter: VoterEligibilityPort
): adapter is VoterEligibilityPort & InMemoryEligibilitySource {
  return 'getAllInMemory' in adapter;
}

export class MockReportAdapter implements ReportPort {
  constructor(
    private readonly electionAdapter?: ElectionPort,
    private readonly candidateAdapter?: CandidatePort,
    private readonly eligibilityAdapter?: VoterEligibilityPort,
    private readonly userAdapter?: UserPort
  ) {}

  private getAllEligibilities(): VoterEligibilityEntity[] {
    if (this.eligibilityAdapter && hasGetAllInMemory(this.eligibilityAdapter)) {
      return this.eligibilityAdapter.getAllInMemory().filter((record) => !record.deletedAt);
    }
    return [];
  }

  async getElectionTally(electionId: string): Promise<ElectionTallyReport | null> {
    const election = this.electionAdapter ? await this.electionAdapter.findById(electionId) : null;
    const candidates = this.candidateAdapter ? await this.candidateAdapter.findWithVotesByElectionId(electionId) : [];

    if (!election) return null;

    const allEligibilities = this.getAllEligibilities();

    const electionEligibilities = allEligibilities.filter((record) => record.electionId === electionId);
    const totalEligible = electionEligibilities.length;
    const totalVoted = electionEligibilities.filter((record) => record.hasVoted).length;
    const percentage = totalEligible > 0 ? Math.round((totalVoted / totalEligible) * 100) : 0;

    const byUserType: Record<string, { total: number; voted: number; percentage: number }> = {};
    const byGroup: Record<string, { total: number; voted: number; percentage: number }> = {};

    for (const record of electionEligibilities) {
      if (this.userAdapter) {
        const user = await this.userAdapter.findById(record.userId);
        if (user) {
          const userType = user.userType;
          if (!byUserType[userType]) byUserType[userType] = { total: 0, voted: 0, percentage: 0 };
          byUserType[userType].total++;
          if (record.hasVoted) byUserType[userType].voted++;

          const groupName = user.group ?? 'Tanpa Rombel';
          if (!byGroup[groupName]) byGroup[groupName] = { total: 0, voted: 0, percentage: 0 };
          byGroup[groupName].total++;
          if (record.hasVoted) byGroup[groupName].voted++;
        }
      }
    }

    for (const userType of Object.keys(byUserType)) {
      byUserType[userType].percentage = byUserType[userType].total > 0 ? Math.round((byUserType[userType].voted / byUserType[userType].total) * 100) : 0;
    }
    for (const groupName of Object.keys(byGroup)) {
      byGroup[groupName].percentage = byGroup[groupName].total > 0 ? Math.round((byGroup[groupName].voted / byGroup[groupName].total) * 100) : 0;
    }

    const turnout: TurnoutSummary = {
      totalEligible,
      totalVoted,
      percentage,
      byUserType,
      byGroup
    };

    return {
      electionId: election.id,
      title: election.title,
      status: election.status,
      startDate: election.startDate,
      endDate: election.endDate,
      candidates,
      turnout,
      generatedAt: new Date()
    };
  }

  async getGlobalTurnout(): Promise<TurnoutSummary> {
    const allEligibilities = this.getAllEligibilities();

    const totalEligible = allEligibilities.length;
    const totalVoted = allEligibilities.filter((record) => record.hasVoted).length;
    const percentage = totalEligible > 0 ? Math.round((totalVoted / totalEligible) * 100) : 0;

    const byUserType: Record<string, { total: number; voted: number; percentage: number }> = {};
    const byGroup: Record<string, { total: number; voted: number; percentage: number }> = {};

    for (const record of allEligibilities) {
      if (this.userAdapter) {
        const user = await this.userAdapter.findById(record.userId);
        if (user) {
          const userType = user.userType;
          if (!byUserType[userType]) byUserType[userType] = { total: 0, voted: 0, percentage: 0 };
          byUserType[userType].total++;
          if (record.hasVoted) byUserType[userType].voted++;

          const groupName = user.group ?? 'Tanpa Rombel';
          if (!byGroup[groupName]) byGroup[groupName] = { total: 0, voted: 0, percentage: 0 };
          byGroup[groupName].total++;
          if (record.hasVoted) byGroup[groupName].voted++;
        }
      }
    }

    for (const userType of Object.keys(byUserType)) {
      byUserType[userType].percentage = byUserType[userType].total > 0 ? Math.round((byUserType[userType].voted / byUserType[userType].total) * 100) : 0;
    }
    for (const groupName of Object.keys(byGroup)) {
      byGroup[groupName].percentage = byGroup[groupName].total > 0 ? Math.round((byGroup[groupName].voted / byGroup[groupName].total) * 100) : 0;
    }

    return {
      totalEligible,
      totalVoted,
      percentage,
      byUserType,
      byGroup
    };
  }

  async generateMinutesPdf(electionId: string): Promise<{ filename: string; content: Buffer } | null> {
    const tally = await this.getElectionTally(electionId);
    if (!tally) return null;

    const content = await generateMinutesPdfBuffer(tally);
    return { filename: minutesPdfFilename(electionId), content };
  }
}
