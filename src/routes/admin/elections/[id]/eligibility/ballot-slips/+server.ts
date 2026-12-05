import { container } from '$lib/container';
import { generateBallotSlipsPdfBuffer, ballotSlipsPdfFilename } from '$lib/server/ballot-slip-pdf';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ params, locals, url }) => {
  if (!locals.user || locals.user.role !== 'ADMIN') {
    return new Response('Unauthorized', { status: 401 });
  }

  const electionRes = await container.electionService.findById(params.id);
  if (!electionRes.success || !electionRes.data) {
    return new Response('Pemilihan tidak ditemukan', { status: 404 });
  }
  const election = electionRes.data;

  const eligRes = await container.eligibilityService.findMany({
    electionId: params.id,
    page: 1,
    limit: 100000
  });
  const items = eligRes.data?.items || [];

  const voters = items
    .filter((item) => item.user)
    .map((item) => ({
      fullName: item.user!.fullName,
      userType: item.user!.userType,
      group: item.user!.group,
      token: item.token
    }));

  const buffer = await generateBallotSlipsPdfBuffer(election.title, voters, `${url.origin}/auth/token`);

  await container.auditLogService.log({
    userId: locals.user.id,
    action: 'BALLOT_SLIPS_EXPORTED',
    details: { electionId: params.id, totalVoters: voters.length }
  });

  return new Response(new Uint8Array(buffer), {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${ballotSlipsPdfFilename(params.id)}"`,
      'X-Content-Type-Options': 'nosniff'
    }
  });
};
