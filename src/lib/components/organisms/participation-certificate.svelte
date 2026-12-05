<script lang="ts">
  import { Icon } from '../atoms';

  interface Props {
    recipientName: string;
    // Contoh: "Panitia Inti KPU • Staf Kependidikan" (group • label kategori pengguna)
    recipientSubtitle?: string;
    electionTitle: string;
    issuedAt: Date | string;
    // Kode/hash unik surat suara — dipakai penuh untuk "No. Sertifikasi" dan dipotong untuk footer verifikasi.
    certificateNumber: string;
    class?: string;
  }

  const { recipientName, recipientSubtitle, electionTitle, issuedAt, certificateNumber, class: className = '' }: Props = $props();

  const formattedDate = $derived(
    new Date(issuedAt).toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Jakarta'
    })
  );

  const shortHash = $derived(certificateNumber.length > 22 ? `${certificateNumber.slice(0, 22)}...` : certificateNumber);
</script>

<div
  class="relative rounded-2xl border-2 border-maroon-800 dark:border-maroon-400 bg-linear-to-b from-cream-50 to-white dark:from-surface-dark dark:to-stone-900 px-6 py-8 sm:px-10 text-center overflow-hidden {className}"
>
  <div class="mx-auto -mt-2 w-14 h-14 rounded-full bg-maroon-800 dark:bg-maroon-700 flex items-center justify-center shadow-md">
    <Icon name="workspace_premium" size="lg" class="text-white" />
  </div>

  <p class="mt-4 text-2xs uppercase tracking-[0.2em] text-maroon-800 dark:text-maroon-400 font-bold">
    Komisi Pemilihan Umum Sekolah • Voter E-Voting
  </p>

  <h3 class="mt-2 text-xl sm:text-2xl font-black text-ink dark:text-stone-100 tracking-tight">
    PIAGAM TANDA PARTISIPASI
  </h3>

  <p class="mt-1 text-3xs text-stone-400 font-mono">
    No. Sertifikasi: {certificateNumber}
  </p>

  <p class="mt-6 text-sm italic text-stone-500 dark:text-stone-400">
    Diberikan dengan penuh hormat dan apresiasi kepada:
  </p>

  <p class="mt-1 text-xl font-bold text-ink dark:text-stone-100">
    {recipientName}
  </p>
  {#if recipientSubtitle}
    <p class="text-sm font-semibold text-maroon-800 dark:text-maroon-400">
      {recipientSubtitle}
    </p>
  {/if}

  <div class="mt-4 h-px w-full bg-sand-border dark:bg-dark-border"></div>

  <p class="mt-4 text-xs text-stone-600 dark:text-stone-300 leading-relaxed max-w-md mx-auto">
    Atas dedikasi, tanggung jawab, dan peran aktifnya dalam menggunakan hak suara secara bebas,
    rahasia, jujur, dan adil pada agenda demokrasi sekolah:
  </p>

  <div class="mt-4 mx-auto max-w-md rounded-xl border border-sand-border dark:border-dark-border-subtle bg-white/60 dark:bg-surface-dark/60 p-4">
    <p class="font-bold text-ink dark:text-stone-100 text-sm">{electionTitle}</p>
    <p class="text-3xs text-stone-400 mt-1">Waktu Pengesahan: {formattedDate}</p>
  </div>

  <div class="mt-5 h-px w-full bg-sand-border dark:bg-dark-border"></div>

  <div class="mt-4 flex items-center justify-between gap-4 text-left">
    <div class="flex items-center gap-2.5 min-w-0">
      <div class="w-10 h-10 shrink-0 rounded-full border-2 border-emerald-500 dark:border-emerald-400 flex items-center justify-center">
        <Icon name="verified" size="md" class="text-emerald-600 dark:text-emerald-400" />
      </div>
      <div class="min-w-0">
        <p class="text-xs font-bold text-ink dark:text-stone-100">CAP DIGITAL TERVERIFIKASI</p>
        <p class="text-3xs text-stone-400 leading-snug">Surat suara sah masuk dalam ledger rekapitulasi</p>
      </div>
    </div>

    <div class="text-right shrink-0">
      <p class="text-3xs text-stone-400 uppercase tracking-wide">Verifikasi Hash SHA-256:</p>
      <p class="text-3xs font-mono font-semibold text-maroon-800 dark:text-maroon-400">{shortHash}</p>
    </div>
  </div>

  <div class="absolute bottom-3 left-3 w-4 h-4 border-l-2 border-b-2 border-maroon-800/40 dark:border-maroon-400/40"></div>
  <div class="absolute bottom-3 right-3 w-4 h-4 border-r-2 border-b-2 border-maroon-800/40 dark:border-maroon-400/40"></div>
</div>
