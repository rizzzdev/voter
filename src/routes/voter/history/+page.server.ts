import { container } from '$lib/container';
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent }) => {
  const { user } = await parent();
  if (!user) throw redirect(303, '/auth/login');
  if (user.mustChangePassword) throw redirect(303, '/auth/change-password');

  const receiptsRes = await container.ballotService.getReceiptsByUserId(user.id);
  const receipts = receiptsRes.success && receiptsRes.data ? receiptsRes.data : [];

  // Enrich with detailed election metadata
  const enrichedReceipts = [];
  for (const receipt of receipts) {
    const elecRes = await container.electionService.findById(receipt.electionId);
    const elec = elecRes.data;
    enrichedReceipts.push({
      ...receipt,
      electionTitle: elec?.title || 'Agenda Pemilihan',
      electionDescription: elec?.description || 'Pemilihan umum kepengurusan organisasi sekolah',
      electionStatus: elec?.status || 'ACTIVE',
      electionType: elec?.candidateType || 'PAIRED',
      resultVisibility: elec?.resultVisibility || 'ADMIN_ONLY_UNTIL_CLOSED',
      startDate: elec?.startDate,
      endDate: elec?.endDate,
      bannerUrl: elec?.bannerUrl
    });
  }

  // Sort receipts by latest votedAt first
  enrichedReceipts.sort((receiptA, receiptB) => new Date(receiptB.votedAt).getTime() - new Date(receiptA.votedAt).getTime());

  return { user, receipts: enrichedReceipts };
};
