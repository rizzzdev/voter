import type { ElectionStatus } from '$lib/db';

export interface ElectionVotingWindow {
  status: ElectionStatus;
  startDate: Date | string;
  endDate: Date | string;
}

/**
 * Satu-satunya sumber kebenaran untuk "apakah election ini boleh dipakai vote/login sekarang".
 * Wajib 3 syarat sekaligus: status ACTIVE, waktu sekarang SUDAH lewat startDate, dan BELUM
 * lewat endDate. Dipakai di loginWithToken, load() halaman vote, dan action castVote — semua
 * WAJIB fetch election segar (bukan cache) sebelum memanggil ini, supaya status/waktu basi
 * tidak bisa menembus batas nyata (lihat komentar "Auto-Lock" di caller masing-masing).
 */
export function isElectionVotingOpen(election: ElectionVotingWindow, now: Date = new Date()): boolean {
  const nowTime = now.getTime();
  const startTime = new Date(election.startDate).getTime();
  const endTime = new Date(election.endDate).getTime();
  return election.status === 'ACTIVE' && nowTime > startTime && nowTime < endTime;
}

/** Pesan penolakan yang sesuai dengan syarat mana yang gagal — dipakai di seluruh caller di atas. */
export function getElectionVotingBlockReason(election: ElectionVotingWindow, now: Date = new Date()): string {
  const nowTime = now.getTime();
  const startTime = new Date(election.startDate).getTime();
  const endTime = new Date(election.endDate).getTime();

  if (election.status !== 'ACTIVE') {
    return 'Pemilihan ini belum diaktifkan oleh panitia';
  }
  if (nowTime <= startTime) {
    return 'Waktu pemungutan suara belum dimulai';
  }
  if (nowTime >= endTime) {
    return 'Waktu pemungutan suara telah berakhir (Auto-Lock Aktif)';
  }
  return 'Pemungutan suara tidak dapat dilakukan saat ini';
}
