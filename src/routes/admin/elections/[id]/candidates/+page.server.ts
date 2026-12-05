import { container } from '$lib/container';
import { invalidateCache } from '$lib/server';
import { fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import type { CandidateType } from '$lib/db';

export const load: PageServerLoad = async ({ params, parent }) => {
  const { user } = await parent();
  if (!user || user.role !== 'ADMIN') throw redirect(303, '/auth/login');

  const electionRes = await container.electionService.findById(params.id);
  if (!electionRes.success || !electionRes.data) throw redirect(303, '/admin/elections');

  const candidatesRes = await container.candidateService.findByElectionId(params.id);
  const candidates = candidatesRes.success && candidatesRes.data ? candidatesRes.data : [];

  return {
    user,
    election: electionRes.data,
    candidates
  };
};

export const actions: Actions = {
  create: async ({ request, params, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user || user.role !== 'ADMIN') return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const candidateNumber = Number(formData.get('candidateNumber'));
    const name = String(formData.get('name') || '').trim();

    const electionRes = await container.electionService.findById(params.id);
    const candidateType = electionRes.data?.candidateType || 'PAIRED';

    const viceName = candidateType === 'PAIRED' && formData.get('viceName') ? String(formData.get('viceName')).trim() : undefined;
    const photoUrl = formData.get('photoUrl') ? String(formData.get('photoUrl')).trim() : undefined;
    const bannerOrientation = (formData.get('bannerOrientation') as 'portrait' | 'landscape') || undefined;
    const vision = String(formData.get('vision') || '').trim();
    const missionEntries = formData.getAll('mission');
    const missionRaw = missionEntries.length > 1
      ? missionEntries.map((entry) => String(entry).trim()).filter(Boolean).join('\n')
      : String(formData.get('mission') || '').trim();

    const workProgramEntries = formData.getAll('workPrograms');
    const workProgramsRaw = workProgramEntries.length > 1
      ? workProgramEntries.map((entry) => String(entry).trim()).filter(Boolean).join('\n')
      : String(formData.get('workPrograms') || '').trim();

    if (!candidateNumber || !name || !vision || !missionRaw) {
      return fail(400, { error: 'Nomor urut, nama calon, visi, dan misi wajib diisi' });
    }

    if (candidateType === 'PAIRED' && !viceName) {
      return fail(400, { error: 'Nama calon wakil ketua wajib diisi untuk pemilihan berpasangan' });
    }

    const mission = missionRaw.split('\n').map((entry) => entry.trim()).filter(Boolean);
    const workPrograms = workProgramsRaw.split('\n').map((entry) => entry.trim()).filter(Boolean);

    const response = await container.candidateService.create({
      electionId: params.id,
      candidateNumber,
      candidateType,
      name,
      viceName,
      photoUrl,
      bannerOrientation,
      vision,
      mission,
      workPrograms,
      createdBy: user.id
    });

    if (!response.success) {
      return fail(400, { error: response.error || 'Gagal menambahkan kandidat' });
    }

    invalidateCache(`candidates:${params.id}`);

    await container.auditLogService.log({
      userId: user.id,
      action: 'CANDIDATE_CREATED',
      details: { electionId: params.id, candidateNumber, name }
    });

    return { success: true };
  },

  update: async ({ request, params, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user || user.role !== 'ADMIN') return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const id = String(formData.get('id') || '');
    const candidateNumber = Number(formData.get('candidateNumber'));
    const name = String(formData.get('name') || '').trim();

    const electionRes = await container.electionService.findById(params.id);
    const candidateType = electionRes.data?.candidateType || 'PAIRED';

    const viceName = candidateType === 'PAIRED' && formData.get('viceName') ? String(formData.get('viceName')).trim() : undefined;
    const photoUrl = formData.get('photoUrl') ? String(formData.get('photoUrl')).trim() : undefined;
    const bannerOrientation = (formData.get('bannerOrientation') as 'portrait' | 'landscape') || undefined;
    const vision = String(formData.get('vision') || '').trim();
    const missionEntries = formData.getAll('mission');
    const missionRaw = missionEntries.length > 1
      ? missionEntries.map((entry) => String(entry).trim()).filter(Boolean).join('\n')
      : String(formData.get('mission') || '').trim();

    const workProgramEntries = formData.getAll('workPrograms');
    const workProgramsRaw = workProgramEntries.length > 1
      ? workProgramEntries.map((entry) => String(entry).trim()).filter(Boolean).join('\n')
      : String(formData.get('workPrograms') || '').trim();

    if (!id || !candidateNumber || !name || !vision || !missionRaw) {
      return fail(400, { error: 'Nomor urut, nama calon, visi, dan misi wajib diisi' });
    }

    if (candidateType === 'PAIRED' && !viceName) {
      return fail(400, { error: 'Nama calon wakil ketua wajib diisi untuk pemilihan berpasangan' });
    }

    const mission = missionRaw.split('\n').map((entry) => entry.trim()).filter(Boolean);
    const workPrograms = workProgramsRaw.split('\n').map((entry) => entry.trim()).filter(Boolean);

    const response = await container.candidateService.update(id, {
      candidateNumber,
      candidateType,
      name,
      viceName,
      photoUrl,
      bannerOrientation,
      vision,
      mission,
      workPrograms
    });

    if (!response.success) {
      return fail(400, { error: response.error || 'Gagal memperbarui kandidat' });
    }

    invalidateCache(`candidates:${params.id}`);

    await container.auditLogService.log({
      userId: user.id,
      action: 'CANDIDATE_UPDATED',
      details: { electionId: params.id, candidateId: id, candidateNumber, name }
    });

    return { success: true };
  },

  delete: async ({ request, params, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user || user.role !== 'ADMIN') return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const id = String(formData.get('id') || '');

    const response = await container.candidateService.softDelete(id, user.id);
    if (!response.success) {
      return fail(400, { error: response.error || 'Gagal menghapus kandidat' });
    }

    invalidateCache(`candidates:${params.id}`);

    return { success: true };
  }
};
