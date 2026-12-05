import type {
  ReportPort,
  ElectionTallyReport,
  TurnoutSummary,
  CandidateWithVotes,
  UserType
} from '$lib/modules';
import { prisma } from '$lib/db';
import { generateMinutesPdfBuffer, minutesPdfFilename } from '$lib/server/minutes-pdf';

export class PrismaReportAdapter implements ReportPort {
  async getElectionTally(electionId: string): Promise<ElectionTallyReport | null> {
    const election = await prisma.election.findFirst({
      where: { id: electionId, deletedAt: null }
    });

    if (!election) return null;

    const [rawCandidates, eligibilities] = await Promise.all([
      prisma.candidate.findMany({
        where: { electionId, deletedAt: null },
        orderBy: { candidateNumber: 'asc' },
        include: {
          election: { select: { candidateType: true } },
          _count: { select: { ballots: true } }
        }
      }),
      prisma.voterEligibility.findMany({
        where: {
          electionId,
          deletedAt: null,
          OR: [{ hasVoted: true }, { user: { deletedAt: null } }]
        },
        include: {
          user: { select: { userType: true, group: true } }
        }
      })
    ]);

    let totalVotes = 0;
    const candidates: CandidateWithVotes[] = rawCandidates.map((candidate) => {
      const voteCount = Number(candidate._count.ballots);
      totalVotes += voteCount;
      return {
        id: candidate.id,
        electionId: candidate.electionId,
        candidateNumber: candidate.candidateNumber,
        name: candidate.name,
        viceName: candidate.viceName,
        photoUrl: candidate.photoUrl,
        vision: candidate.vision,
        mission: candidate.mission,
        workPrograms: candidate.workPrograms,
        candidateType: candidate.election?.candidateType,
        bannerOrientation: candidate.bannerOrientation ?? (candidate.election?.candidateType === 'PAIRED' ? 'landscape' : 'portrait'),
        createdAt: candidate.createdAt,
        updatedAt: candidate.updatedAt,
        deletedAt: candidate.deletedAt,
        createdBy: candidate.createdBy,
        updatedBy: candidate.updatedBy,
        deletedBy: candidate.deletedBy,
        voteCount
      };
    });

    for (const candidate of candidates) {
      candidate.votePercentage = totalVotes > 0 ? Math.round(((candidate.voteCount || 0) / totalVotes) * 100) : 0;
    }

    const totalEligible = eligibilities.length;
    const totalVoted = eligibilities.filter((record) => record.hasVoted).length;
    const percentage = totalEligible > 0 ? Math.round((totalVoted / totalEligible) * 100) : 0;

    const byUserType: Record<UserType, { total: number; voted: number; percentage: number }> = {
      STUDENT: { total: 0, voted: 0, percentage: 0 },
      TEACHER: { total: 0, voted: 0, percentage: 0 },
      STAFF: { total: 0, voted: 0, percentage: 0 },
      OTHER: { total: 0, voted: 0, percentage: 0 }
    };

    const byGroup: Record<string, { total: number; voted: number; percentage: number }> = {};

    for (const record of eligibilities) {
      const userType = record.user.userType;
      byUserType[userType].total++;
      if (record.hasVoted) byUserType[userType].voted++;

      const groupName = record.user.group ?? 'Tanpa Rombel';
      if (!byGroup[groupName]) byGroup[groupName] = { total: 0, voted: 0, percentage: 0 };
      byGroup[groupName].total++;
      if (record.hasVoted) byGroup[groupName].voted++;
    }

    for (const userType of Object.keys(byUserType) as UserType[]) {
      byUserType[userType].percentage =
        byUserType[userType].total > 0 ? Math.round((byUserType[userType].voted / byUserType[userType].total) * 100) : 0;
    }

    for (const groupName of Object.keys(byGroup)) {
      byGroup[groupName].percentage =
        byGroup[groupName].total > 0 ? Math.round((byGroup[groupName].voted / byGroup[groupName].total) * 100) : 0;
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
    const eligibilities = await prisma.voterEligibility.findMany({
      where: {
        deletedAt: null,
        OR: [{ hasVoted: true }, { user: { deletedAt: null } }]
      },
      include: {
        user: { select: { userType: true, group: true } }
      }
    });

    const totalEligible = eligibilities.length;
    const totalVoted = eligibilities.filter((record) => record.hasVoted).length;
    const percentage = totalEligible > 0 ? Math.round((totalVoted / totalEligible) * 100) : 0;

    const byUserType: Record<UserType, { total: number; voted: number; percentage: number }> = {
      STUDENT: { total: 0, voted: 0, percentage: 0 },
      TEACHER: { total: 0, voted: 0, percentage: 0 },
      STAFF: { total: 0, voted: 0, percentage: 0 },
      OTHER: { total: 0, voted: 0, percentage: 0 }
    };

    const byGroup: Record<string, { total: number; voted: number; percentage: number }> = {};

    for (const record of eligibilities) {
      const userType = record.user.userType;
      byUserType[userType].total++;
      if (record.hasVoted) byUserType[userType].voted++;

      const groupName = record.user.group ?? 'Tanpa Rombel';
      if (!byGroup[groupName]) byGroup[groupName] = { total: 0, voted: 0, percentage: 0 };
      byGroup[groupName].total++;
      if (record.hasVoted) byGroup[groupName].voted++;
    }

    for (const userType of Object.keys(byUserType) as UserType[]) {
      byUserType[userType].percentage =
        byUserType[userType].total > 0 ? Math.round((byUserType[userType].voted / byUserType[userType].total) * 100) : 0;
    }

    for (const groupName of Object.keys(byGroup)) {
      byGroup[groupName].percentage =
        byGroup[groupName].total > 0 ? Math.round((byGroup[groupName].voted / byGroup[groupName].total) * 100) : 0;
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
