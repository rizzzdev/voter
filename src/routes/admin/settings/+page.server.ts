import { container } from '$lib/container';
import { fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async ({ parent }) => {
  const { user } = await parent();
  if (!user || user.role !== 'ADMIN') throw redirect(303, '/auth/login');

  const settingRes = await container.waBlastService.getSetting();
  const setting = settingRes.data;

  // Cek langsung ke Fonnte (device status) supaya indikatornya benar-benar mencerminkan
  // apakah nomor WhatsApp-nya aktif tersambung, bukan cuma "ada key tersimpan".
  let deviceStatus: 'connected' | 'disconnected' | 'invalid' | 'not_configured' = 'not_configured';
  if (setting) {
    const statusRes = await container.waBlastService.checkStatus();
    if (!statusRes.success) {
      deviceStatus = 'invalid';
    } else {
      deviceStatus = statusRes.data?.connected ? 'connected' : 'disconnected';
    }
  }

  return {
    isConfigured: !!setting,
    defaultTemplate: setting?.defaultTemplate ?? null,
    deviceStatus
  };
};

export const actions: Actions = {
  saveSetting: async ({ request, cookies }) => {
    const token = cookies.get('session_token');
    const userRes = token ? await container.authService.verifySession(token) : null;
    const user = userRes?.data;
    if (!user || user.role !== 'ADMIN') return fail(401, { error: 'Unauthorized' });

    const formData = await request.formData();
    const fonnteToken = String(formData.get('fonnteToken') || '').trim();
    const defaultTemplate = String(formData.get('defaultTemplate') || '').trim();

    const existingRes = await container.waBlastService.getSetting();
    const existing = existingRes.data;

    if (!fonnteToken && !existing) {
      return fail(400, { error: 'Fonnte API key wajib diisi' });
    }

    const response = await container.waBlastService.saveSetting(
      {
        fonnteToken: fonnteToken || existing!.fonnteToken,
        defaultTemplate: defaultTemplate || null
      },
      user.id
    );

    if (!response.success) {
      return fail(400, { error: response.error || 'Gagal menyimpan pengaturan WA Blast' });
    }

    await container.auditLogService.log({
      userId: user.id,
      action: 'WA_BLAST_SETTING_UPDATED',
      details: { fonnteTokenChanged: !!fonnteToken, defaultTemplateChanged: true }
    });

    return { success: true, message: 'Pengaturan WA Blast berhasil disimpan' };
  }
};
