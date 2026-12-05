import { container } from '$lib/container';
import { fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async ({ params, parent }) => {
  const { user } = await parent();
  if (!user || user.role !== 'ADMIN') throw redirect(303, '/auth/login');

  const electionRes = await container.electionService.findById(params.id);
  if (!electionRes.success || !electionRes.data) throw redirect(303, '/admin/elections');

  const categoriesRes = await container.debateQuestionCategoryService.findByElectionId(params.id);
  const categories = categoriesRes.success && categoriesRes.data ? categoriesRes.data : [];

  const timerRes = await container.debateTimerService.getSnapshot(params.id);
  const timer =
    timerRes.success && timerRes.data
      ? timerRes.data
      : { electionId: params.id, durationMs: 0, startedAt: null, stoppedAt: null, status: 'IDLE' as const, remainingMs: 0, isExpired: false };

  return {
    user,
    election: electionRes.data,
    categories,
    timer
  };
};

async function requireAdmin(cookies: { get(name: string): string | undefined }) {
  const token = cookies.get('session_token');
  const userRes = token ? await container.authService.verifySession(token) : null;
  return userRes?.data && userRes.data.role === 'ADMIN' ? userRes.data : null;
}

export const actions: Actions = {
  startTimer: async ({ request, params, cookies }) => {
    const user = await requireAdmin(cookies);
    if (!user) return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const durationSeconds = Number(formData.get('durationSeconds'));

    const response = await container.debateTimerService.start(params.id, durationSeconds);
    if (!response.success) return fail(400, { error: response.error || 'Gagal memulai timer' });

    await container.auditLogService.log({
      userId: user.id,
      action: 'DEBATE_TIMER_STARTED',
      details: { electionId: params.id, durationSeconds }
    });

    return { success: true };
  },

  stopTimer: async ({ params, cookies }) => {
    const user = await requireAdmin(cookies);
    if (!user) return fail(401, { error: 'Unauthorized' });

    const response = await container.debateTimerService.stop(params.id);
    if (!response.success) return fail(400, { error: response.error || 'Gagal menghentikan timer' });

    await container.auditLogService.log({
      userId: user.id,
      action: 'DEBATE_TIMER_STOPPED',
      details: { electionId: params.id }
    });

    return { success: true };
  },

  draw: async ({ request, params, cookies }) => {
    const user = await requireAdmin(cookies);
    if (!user) return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const categoryId = String(formData.get('categoryId') || '');

    const response = await container.debateQuestionService.draw(categoryId);
    if (!response.success || !response.data) return fail(400, { error: response.error || 'Gagal mengacak pertanyaan' });

    await container.auditLogService.log({
      userId: user.id,
      action: 'DEBATE_QUESTION_DRAWN',
      details: { electionId: params.id, categoryId, questionId: response.data.id }
    });

    return { success: true, drawnQuestion: response.data };
  },

  unmarkUsed: async ({ request, params, cookies }) => {
    const user = await requireAdmin(cookies);
    if (!user) return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const questionId = String(formData.get('questionId') || '');

    const response = await container.debateQuestionService.markUnused(questionId, user.id);
    if (!response.success) return fail(400, { error: response.error || 'Gagal membatalkan status pemakaian' });

    await container.auditLogService.log({
      userId: user.id,
      action: 'DEBATE_QUESTION_UNMARKED_USED',
      details: { electionId: params.id, questionId }
    });

    return { success: true };
  }
};
