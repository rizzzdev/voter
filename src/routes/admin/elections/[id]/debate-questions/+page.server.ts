import { container } from '$lib/container';
import { fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async ({ params, parent, url }) => {
  const { user } = await parent();
  if (!user || user.role !== 'ADMIN') throw redirect(303, '/auth/login');

  const electionRes = await container.electionService.findById(params.id);
  if (!electionRes.success || !electionRes.data) throw redirect(303, '/admin/elections');

  const categoriesRes = await container.debateQuestionCategoryService.findByElectionId(params.id);
  const categories = categoriesRes.success && categoriesRes.data ? categoriesRes.data : [];

  const requestedCategoryId = url.searchParams.get('category');
  const selectedCategoryId =
    (requestedCategoryId && categories.some((c) => c.id === requestedCategoryId) ? requestedCategoryId : categories[0]?.id) || '';

  const questionsRes = selectedCategoryId
    ? await container.debateQuestionService.findByCategoryId(selectedCategoryId)
    : { success: true as const, data: [] };
  const questions = questionsRes.success && questionsRes.data ? questionsRes.data : [];

  return {
    user,
    election: electionRes.data,
    categories,
    selectedCategoryId,
    questions
  };
};

async function requireAdmin(cookies: { get(name: string): string | undefined }) {
  const token = cookies.get('session_token');
  const userRes = token ? await container.authService.verifySession(token) : null;
  return userRes?.data && userRes.data.role === 'ADMIN' ? userRes.data : null;
}

export const actions: Actions = {
  createCategory: async ({ request, params, cookies }) => {
    const user = await requireAdmin(cookies);
    if (!user) return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const name = String(formData.get('name') || '').trim();

    const response = await container.debateQuestionCategoryService.create({
      electionId: params.id,
      name,
      createdBy: user.id
    });

    if (!response.success) return fail(400, { error: response.error || 'Gagal menambahkan kategori' });

    await container.auditLogService.log({
      userId: user.id,
      action: 'DEBATE_QUESTION_CATEGORY_CREATED',
      details: { electionId: params.id, categoryId: response.data?.id, name }
    });

    return { success: true };
  },

  updateCategory: async ({ request, cookies }) => {
    const user = await requireAdmin(cookies);
    if (!user) return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const id = String(formData.get('id') || '');
    const name = String(formData.get('name') || '').trim();

    const response = await container.debateQuestionCategoryService.update(id, { name, updatedBy: user.id });
    if (!response.success) return fail(400, { error: response.error || 'Gagal memperbarui kategori' });

    await container.auditLogService.log({
      userId: user.id,
      action: 'DEBATE_QUESTION_CATEGORY_UPDATED',
      details: { categoryId: id, name }
    });

    return { success: true };
  },

  deleteCategory: async ({ request, cookies }) => {
    const user = await requireAdmin(cookies);
    if (!user) return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const id = String(formData.get('id') || '');

    const response = await container.debateQuestionCategoryService.softDelete(id, user.id);
    if (!response.success) return fail(400, { error: response.error || 'Gagal menghapus kategori' });

    await container.auditLogService.log({
      userId: user.id,
      action: 'DEBATE_QUESTION_CATEGORY_DELETED',
      details: { categoryId: id }
    });

    return { success: true };
  },

  createQuestion: async ({ request, cookies }) => {
    const user = await requireAdmin(cookies);
    if (!user) return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const categoryId = String(formData.get('categoryId') || '');
    const text = String(formData.get('text') || '').trim();

    const response = await container.debateQuestionService.create({ categoryId, text, createdBy: user.id });
    if (!response.success) return fail(400, { error: response.error || 'Gagal menambahkan pertanyaan' });

    await container.auditLogService.log({
      userId: user.id,
      action: 'DEBATE_QUESTION_CREATED',
      details: { categoryId, questionId: response.data?.id }
    });

    return { success: true };
  },

  updateQuestion: async ({ request, cookies }) => {
    const user = await requireAdmin(cookies);
    if (!user) return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const id = String(formData.get('id') || '');
    const text = String(formData.get('text') || '').trim();

    const response = await container.debateQuestionService.update(id, { text, updatedBy: user.id });
    if (!response.success) return fail(400, { error: response.error || 'Gagal memperbarui pertanyaan' });

    await container.auditLogService.log({
      userId: user.id,
      action: 'DEBATE_QUESTION_UPDATED',
      details: { questionId: id }
    });

    return { success: true };
  },

  deleteQuestion: async ({ request, cookies }) => {
    const user = await requireAdmin(cookies);
    if (!user) return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const id = String(formData.get('id') || '');

    const response = await container.debateQuestionService.softDelete(id, user.id);
    if (!response.success) return fail(400, { error: response.error || 'Gagal menghapus pertanyaan' });

    await container.auditLogService.log({
      userId: user.id,
      action: 'DEBATE_QUESTION_DELETED',
      details: { questionId: id }
    });

    return { success: true };
  },

  unmarkQuestion: async ({ request, cookies }) => {
    const user = await requireAdmin(cookies);
    if (!user) return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const id = String(formData.get('id') || '');

    const response = await container.debateQuestionService.markUnused(id, user.id);
    if (!response.success) return fail(400, { error: response.error || 'Gagal membatalkan status pemakaian' });

    await container.auditLogService.log({
      userId: user.id,
      action: 'DEBATE_QUESTION_UNMARKED_USED',
      details: { questionId: id }
    });

    return { success: true };
  }
};
