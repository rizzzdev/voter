import { container } from '$lib/container';
import { invalidateCache } from '$lib/server';
import { fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import type { ElectionStatus, ResultVisibility, CandidateType } from '$lib/db';

export const load: PageServerLoad = async ({ url, parent }) => {
  const { user } = await parent();
  if (!user || user.role !== 'ADMIN') throw redirect(303, '/auth/login');

  const page = Number(url.searchParams.get('page')) || 1;
  const search = url.searchParams.get('search') || undefined;
  const status = (url.searchParams.get('status') as ElectionStatus) || undefined;

  const response = await container.electionService.findMany({
    page,
    limit: 10,
    search,
    status
  });

  return {
    user,
    electionData: response.data || { items: [], total: 0, page: 1, limit: 10, totalPages: 1 },
    filters: { search: search || '', status: status || '' }
  };
};

export const actions: Actions = {
  create: async ({ request, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user || user.role !== 'ADMIN') return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const title = String(formData.get('title') || '').trim();
    const description = String(formData.get('description') || '').trim();
    const bannerUrl = formData.get('bannerUrl') ? String(formData.get('bannerUrl')).trim() : undefined;
    const startDate = String(formData.get('startDate') || '');
    const endDate = String(formData.get('endDate') || '');
    const candidateType = (formData.get('candidateType') as CandidateType) || 'PAIRED';
    const status = (formData.get('status') as ElectionStatus) || 'DRAFT';
    const resultVisibility = (formData.get('resultVisibility') as ResultVisibility) || 'ADMIN_ONLY_UNTIL_CLOSED';

    if (!title || !startDate || !endDate) {
      return fail(400, { error: 'Judul, tanggal mulai, dan tanggal selesai wajib diisi' });
    }

    const response = await container.electionService.create({
      title,
      description,
      bannerUrl,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      candidateType,
      status,
      resultVisibility,
      createdBy: user.id
    });

    if (!response.success) {
      return fail(400, { error: response.error || 'Gagal membuat pemilihan' });
    }

    invalidateCache('elections:*');

    await container.auditLogService.log({
      userId: user.id,
      action: 'ELECTION_CREATED',
      details: { electionId: response.data?.id, title }
    });

    return { success: true };
  },

  update: async ({ request, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user || user.role !== 'ADMIN') return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const id = String(formData.get('id') || '');
    const title = String(formData.get('title') || '').trim();
    const description = String(formData.get('description') || '').trim();
    const bannerUrl = formData.get('bannerUrl') ? String(formData.get('bannerUrl')).trim() : undefined;
    const startDate = String(formData.get('startDate') || '');
    const endDate = String(formData.get('endDate') || '');
    const candidateType = (formData.get('candidateType') as CandidateType) || 'PAIRED';
    const status = (formData.get('status') as ElectionStatus) || 'DRAFT';
    const resultVisibility = (formData.get('resultVisibility') as ResultVisibility) || 'ADMIN_ONLY_UNTIL_CLOSED';

    if (!id || !title || !startDate || !endDate) {
      return fail(400, { error: 'ID, judul, tanggal mulai, dan tanggal selesai wajib diisi' });
    }

    const response = await container.electionService.update(id, {
      title,
      description,
      bannerUrl,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      candidateType,
      status,
      resultVisibility,
      updatedBy: user.id
    });

    if (!response.success) {
      return fail(400, { error: response.error || 'Gagal memperbarui pemilihan' });
    }

    invalidateCache('elections:*');

    await container.auditLogService.log({
      userId: user.id,
      action: 'ELECTION_UPDATED',
      details: { electionId: id, title }
    });

    return { success: true };
  },

  delete: async ({ request, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user || user.role !== 'ADMIN') return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const id = String(formData.get('id') || '');

    const response = await container.electionService.softDelete(id, user.id);
    if (!response.success) {
      return fail(400, { error: response.error || 'Gagal menghapus pemilihan' });
    }

    invalidateCache('elections:*');

    await container.auditLogService.log({
      userId: user.id,
      action: 'ELECTION_DELETED',
      details: { electionId: id }
    });

    return { success: true };
  },

  setFeatured: async ({ request, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user || user.role !== 'ADMIN') return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const id = String(formData.get('id') || '');

    const response = await container.electionService.setFeatured(id);
    if (!response.success) {
      return fail(400, { error: response.error || 'Gagal mengubah sorotan pemilihan' });
    }

    invalidateCache('elections:*');

    await container.auditLogService.log({
      userId: user.id,
      action: 'ELECTION_SET_FEATURED',
      details: { electionId: id }
    });

    return { success: true };
  }
};
