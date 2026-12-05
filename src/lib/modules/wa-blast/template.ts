import type { UserType } from '$lib/db';

export interface WaBlastPlaceholder {
  key: string;
  description: string;
}

export const WA_BLAST_PLACEHOLDERS: WaBlastPlaceholder[] = [
  { key: '{sapaan}', description: 'Kata sapaan otomatis sesuai kategori pemilih — "Bapak/Ibu" untuk Guru/Staf, "Saudara/i" untuk Murid/Lainnya' },
  { key: '{nama}', description: 'Nama lengkap pemilih' },
  {
    key: '{link}',
    description: 'Tautan login token langsung ke bilik suara (sekali pakai) — taruh di barisnya sendiri, jangan langsung diikuti tanda baca, supaya WhatsApp mengenalinya sebagai link yang bisa diklik'
  },
  { key: '{election}', description: 'Judul pemilihan' },
  { key: '{jadwal}', description: 'Rentang waktu mulai dan berakhirnya pemilihan' }
];

// Tautan sengaja diletakkan sendirian di barisnya (tanpa tanda baca menempel sebelum/sesudah)
// supaya WhatsApp selalu otomatis mengenalinya sebagai link yang bisa diklik, bukan teks biasa.
export const DEFAULT_WA_BLAST_TEMPLATE =
  'Halo {sapaan} {nama}, Anda terdaftar sebagai pemilih pada {election}.\n\n' +
  'Gunakan tautan berikut untuk memberikan suara Anda:\n{link}\n\n' +
  'Jadwal pemilihan: {jadwal}. Tautan ini bersifat pribadi dan hanya berlaku satu kali, jangan dibagikan ke orang lain.';

export interface WaBlastTemplateVars {
  sapaan: string;
  nama: string;
  link: string;
  election: string;
  jadwal: string;
}

export function renderWaBlastTemplate(template: string, vars: WaBlastTemplateVars): string {
  return template
    .replaceAll('{sapaan}', vars.sapaan)
    .replaceAll('{nama}', vars.nama)
    .replaceAll('{link}', vars.link)
    .replaceAll('{election}', vars.election)
    .replaceAll('{jadwal}', vars.jadwal);
}

export function getWaBlastSapaan(userType: UserType): string {
  return userType === 'TEACHER' || userType === 'STAFF' ? 'Bapak/Ibu' : 'Saudara/i';
}
