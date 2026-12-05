import { container } from '$lib/container';
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent }) => {
  const { user } = await parent();
  if (!user || user.role !== 'ADMIN') {
    throw redirect(303, '/auth/login');
  }

  // Load elections summary
  const electionsRes = await container.electionService.findMany({ limit: 50 });
  const allElections = electionsRes.data?.items || [];
  const totalElections = electionsRes.data?.total || 0;
  const activeElections = allElections.filter((election) => election.status === 'ACTIVE').length;
  const draftElections = allElections.filter((election) => election.status === 'DRAFT').length;
  const closedElections = allElections.filter((election) => election.status === 'CLOSED').length;

  // Load total users
  const usersRes = await container.userService.findMany({ limit: 1 });
  const totalUsers = usersRes.data?.total || 0;

  // Load global participation stats
  const turnoutRes = await container.reportService.getGlobalTurnout();
  const turnout = turnoutRes.data || { totalEligible: 0, totalVoted: 0, percentage: 0 };

  // Load total ballots cast
  const ballotsRes = await container.ballotService.countAll();
  const totalBallots = ballotsRes.data || 0;

  // Load recent audit logs for system activity
  const auditRes = await container.auditLogService.findMany({ limit: 6 });
  const recentLogs = auditRes.data?.items || [];

  return {
    user,
    stats: {
      totalElections,
      activeElections,
      draftElections,
      closedElections,
      totalUsers,
      totalEligible: turnout.totalEligible,
      totalVoted: turnout.totalVoted,
      globalPercentage: turnout.percentage,
      totalBallots
    },
    recentElections: allElections.slice(0, 5),
    recentLogs
  };
};
