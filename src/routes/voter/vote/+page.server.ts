import { container } from '$lib/container';
import { fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import { isElectionVotingOpen, getElectionVotingBlockReason } from '$lib/modules';
import { rateLimiter } from '$lib/server';
import { dev } from '$app/environment';

const TOKEN_FAIL_LIMIT = 5;
const TOKEN_FAIL_WINDOW_SECONDS = 60;

export const load: PageServerLoad = async ({ parent, url, cookies, getClientAddress }) => {
  const { user } = await parent();

  // Login via query string (?token=...) — dipakai buat tautan langsung (mis. QR/WA dari
  // panitia) supaya voter tidak perlu ketik ulang token di /auth/token. Selalu dicoba
  // begitu ada token di URL. Sesi lama di perangkat ini sudah ditutup di hooks.server.ts
  // sebelum load ini jalan (termasuk bila token nanti ternyata invalid/terkunci rate limit)
  // — satu tautan token = satu pemilih, bukan lanjutan sesi orang lain. Berhasil → redirect ke URL bersih supaya token
  // tidak nyangkut di address bar/riwayat. Gagal → lempar ke /auth/token dengan pesan
  // error yang sama seperti submit token langsung di sana.
  const queryToken = url.searchParams.get('token')?.trim();
  if (queryToken) {
    let clientIp = '127.0.0.1';
    try {
      clientIp = getClientAddress();
    } catch {
      clientIp = '127.0.0.1';
    }
    const rateLimitKey = `auth_token_fail:${clientIp}`;
    const gate = await rateLimiter.checkBlocked(rateLimitKey, TOKEN_FAIL_LIMIT, TOKEN_FAIL_WINDOW_SECONDS);

    if (!gate.allowed) {
      const message = `Terlalu banyak percobaan gagal. Silakan tunggu ${Math.ceil(gate.resetMs / 1000)} detik sebelum mencoba lagi.`;
      throw redirect(303, `/auth/token?error=${encodeURIComponent(message)}`);
    }

    const response = await container.authService.loginWithToken({ token: queryToken });
    if (!response.success || !response.data) {
      await rateLimiter.recordHit(rateLimitKey, TOKEN_FAIL_WINDOW_SECONDS);
      const message = response.error || 'Token tidak valid';
      throw redirect(303, `/auth/token?error=${encodeURIComponent(message)}`);
    }

    const { token: sessionToken, user: loggedInUser } = response.data;
    cookies.set('session_token', sessionToken, {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      secure: !dev,
      maxAge: 60 * 60 * 24
    });

    await container.auditLogService.log({
      userId: loggedInUser.id,
      action: 'LOGIN_TOKEN',
      details: { electionId: loggedInUser.electionId }
    });

    throw redirect(303, '/voter/vote');
  }

  // Halaman ini cuma untuk sesi hasil login token (/auth/token) — election-nya sudah
  // ditentukan dari DPT saat login, tidak diambil dari URL. Sesi login biasa (username/
  // password) tidak punya electionId, jadi diarahkan ke dashboard voter yang biasa.
  if (!user) throw redirect(303, '/auth/token');
  if (!user.electionId) throw redirect(303, '/voter/elections');

  const electionRes = await container.electionService.findById(user.electionId);
  if (!electionRes.success || !electionRes.data) {
    throw redirect(303, '/auth/token');
  }

  const election = electionRes.data;

  const eligRes = await container.eligibilityService.checkEligibility(election.id, user.id);
  const hasVoted = eligRes.data?.hasVoted || false;

  // Sudah pernah memilih atau di luar jendela waktu voting (status/mulai/berakhir) — tidak ada
  // state "resi" di halaman minimal ini (toast + auto-redirect sudah menuntaskan itu saat vote
  // sukses), jadi cukup kembalikan ke pintu masuk token.
  if (hasVoted || !isElectionVotingOpen(election)) {
    throw redirect(303, '/auth/token');
  }

  const candRes = await container.candidateService.findByElectionId(election.id);
  const candidates = candRes.success && candRes.data ? candRes.data : [];

  return {
    electionId: election.id,
    electionTitle: election.title,
    userName: user.fullName,
    userGroup: user.group,
    userType: user.userType,
    candidates
  };
};

export const actions: Actions = {
  logout: async ({ cookies }) => {
    const sessionToken = cookies.get('session_token');
    if (sessionToken) {
      await container.authService.destroySession(sessionToken);
    }
    cookies.delete('session_token', { path: '/' });
    throw redirect(303, '/auth/token');
  },

  castVote: async ({ request, cookies }) => {
    const sessionToken = cookies.get('session_token');
    const userRes = sessionToken ? await container.authService.verifySession(sessionToken) : null;
    const user = userRes?.data;
    if (!user || !user.electionId) return fail(401, { error: 'Sesi telah berakhir' });

    const electionId = user.electionId;

    const formData = await request.formData();
    const candidateId = String(formData.get('candidateId') || '');

    if (!candidateId) {
      return fail(400, { error: 'Silakan tentukan pilihan kandidat Anda' });
    }

    // Auto-lock: status + startDate + endDate — selalu live, jangan pakai cache (integritas vote-once).
    const electionRes = await container.electionService.findById(electionId);
    if (!electionRes.success || !electionRes.data) {
      return fail(404, { error: 'Pemilihan tidak ditemukan' });
    }

    const election = electionRes.data;
    if (!isElectionVotingOpen(election)) {
      return fail(400, { error: getElectionVotingBlockReason(election) });
    }

    const voteRes = await container.ballotService.castVote({
      electionId,
      candidateId,
      userId: user.id
    });

    if (!voteRes.success || !voteRes.data) {
      return fail(400, { error: voteRes.error || 'Gagal mencatat suara' });
    }

    await container.auditLogService.log({
      userId: user.id,
      action: 'VOTE_CAST',
      details: { electionId, status: 'SUCCESS', via: 'token' }
    });

    // Sesi TIDAK ditutup di sini lagi — voter melihat modal sertifikat partisipasi dulu
    // (butuh sesi tetap hidup untuk menampilkan data), lalu logout manual lewat tombol
    // "Keluar" (action `logout` di atas), yang baru benar-benar menutup sesi.
    return {
      success: true,
      receipt: voteRes.data
    };
  }
};
