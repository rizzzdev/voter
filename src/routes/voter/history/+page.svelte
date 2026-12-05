<script lang="ts">
  import type { PageServerData } from './$types';
  import { Badge, Button, Icon, PageHeader, Modal } from '$lib/components';
  import { formatToWIB } from '$lib/modules';

  interface Props {
    data: PageServerData;
  }

  const { data }: Props = $props();

  let copiedHash = $state<string | null>(null);
  let showCertificateModal = $state(false);
  let selectedReceipt = $state<any>(null);

  function copyToClipboard(hash: string) {
    navigator.clipboard.writeText(hash);
    copiedHash = hash;
    setTimeout(() => (copiedHash = null), 2000);
  }

  function openCertificate(receipt: any) {
    selectedReceipt = receipt;
    showCertificateModal = true;
  }

  function printCertificate() {
    window.print();
  }
</script>

<svelte:head>
  <title>Tanda Partisipasi Pemilihan — Voter</title>
</svelte:head>

<div class="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
  <!-- Page Header -->
  <PageHeader
    title="Tanda Partisipasi Pemilihan"
    subtitle="Daftar seluruh agenda pemilihan yang pernah Anda ikuti, status keabsahan suara, dan piagam bukti partisipasi resmi."
    badgeText="Kriptografi SHA-256 Terverifikasi"
    badgeVariant="emerald"
  />

  <!-- Overview Stats Metric Cards -->
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
    <div class="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-sand-border dark:border-dark-border shadow-2xs flex items-center gap-3.5">
      <div class="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0 border border-amber-200 dark:border-amber-900/40">
        <Icon name="workspace_premium" size="md" />
      </div>
      <div>
        <p class="text-3xs font-bold uppercase tracking-wider text-stone-400 dark:text-stone-500">Total Diikuti</p>
        <p class="text-lg font-black text-ink dark:text-stone-100">{data.receipts.length} Pemilihan</p>
      </div>
    </div>

    <div class="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-sand-border dark:border-dark-border shadow-2xs flex items-center gap-3.5">
      <div class="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-200 dark:border-emerald-900/40">
        <Icon name="verified" size="md" />
      </div>
      <div>
        <p class="text-3xs font-bold uppercase tracking-wider text-stone-400 dark:text-stone-500">Status Hak Suara</p>
        <p class="text-lg font-black text-emerald-700 dark:text-emerald-400">{data.receipts.length > 0 ? 'Sah & Terhitung' : 'Belum Memilih'}</p>
      </div>
    </div>

    <div class="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-sand-border dark:border-dark-border shadow-2xs flex items-center gap-3.5">
      <div class="w-11 h-11 rounded-xl bg-cream-50 dark:bg-surface-dark text-maroon-800 dark:text-maroon-400 flex items-center justify-center shrink-0 border border-sand-border dark:border-dark-border">
        <Icon name="event_available" size="md" />
      </div>
      <div class="min-w-0">
        <p class="text-3xs font-bold uppercase tracking-wider text-stone-400 dark:text-stone-500 truncate">Partisipasi Terakhir</p>
        <p class="text-xs font-bold text-ink dark:text-stone-100 truncate">
          {data.receipts.length > 0 ? formatToWIB(data.receipts[0].votedAt) : 'Belum ada riwayat'}
        </p>
      </div>
    </div>
  </div>

  <!-- Main Participation History List -->
  {#if data.receipts.length === 0}
    <div class="rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-12 text-center text-xs text-stone-500 dark:text-stone-400 space-y-3 shadow-2xs">
      <div class="w-14 h-14 rounded-2xl bg-cream-50 dark:bg-surface-dark text-stone-400 flex items-center justify-center mx-auto border border-sand-border dark:border-dark-border">
        <Icon name="workspace_premium" size="lg" />
      </div>
      <h3 class="text-base font-bold text-ink dark:text-stone-100">Belum Ada Tanda Partisipasi</h3>
      <p class="max-w-md mx-auto text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
        Anda belum menyalurkan hak suara pada agenda pemilihan mana pun. Kunjungi bilik suara aktif untuk menggunakan hak suara dan raih piagam tanda partisipasi digital Anda.
      </p>
      <a href="/voter/elections" class="inline-block pt-2">
        <Button variant="primary" size="md" class="gap-2 shadow-2xs font-semibold">
          <Icon name="how_to_vote" size="sm" />
          <span>Buka Bilik Suara Aktif</span>
        </Button>
      </a>
    </div>
  {:else}
    <div class="space-y-4">
      <div class="flex items-center justify-between px-1">
        <h3 class="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
          Riwayat Pemilihan yang Pernah Diikuti ({data.receipts.length})
        </h3>
        <span class="text-3xs text-stone-400">Tersusun berdasarkan waktu pemilihan terbaru</span>
      </div>

      <div class="grid grid-cols-1 gap-4">
        {#each data.receipts as item (item.ballotHash)}
          {@const isClosed = item.electionStatus === 'CLOSED'}
          <div class="rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-5 sm:p-6 shadow-2xs hover:border-maroon-800/30 dark:hover:border-maroon-400/40 transition-all space-y-4">
            <!-- Header Card: Title and Badges -->
            <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-cream-100 dark:border-dark-border pb-4">
              <div class="space-y-1.5 min-w-0">
                <div class="flex flex-wrap items-center gap-2">
                  <Badge variant={isClosed ? 'stone' : 'emerald'} size="xs" dot>
                    {isClosed ? 'Pemilihan Selesai' : 'Sedang Berlangsung'}
                  </Badge>
                  <Badge variant={item.electionType === 'INDIVIDUAL' ? 'amber' : 'maroon'} size="xs">
                    {item.electionType === 'INDIVIDUAL' ? 'Calon Tunggal' : 'Pasangan Calon'}
                  </Badge>
                </div>
                <h4 class="text-base sm:text-lg font-bold text-ink dark:text-stone-100 tracking-tight">
                  {item.electionTitle}
                </h4>
                <p class="text-xs text-stone-500 dark:text-stone-400 line-clamp-1">
                  {item.electionDescription}
                </p>
              </div>

              <!-- Action: View Certificate & Results Buttons -->
              <div class="shrink-0 flex items-center gap-2">
                {#if item.resultVisibility === 'PUBLIC' || isClosed}
                  <a href="/voter/elections/{item.electionId}/results">
                    <Button variant="secondary" size="sm" class="gap-1.5 font-semibold shrink-0">
                      <Icon name="pie_chart" size="xs" />
                      <span>Lihat Hasil</span>
                    </Button>
                  </a>
                {/if}

                <Button
                  variant="primary"
                  size="sm"
                  class="gap-1.5 shadow-2xs font-semibold shrink-0"
                  onclick={() => openCertificate(item)}
                >
                  <Icon name="workspace_premium" size="xs" />
                  <span>Lihat Piagam Partisipasi</span>
                </Button>
              </div>
            </div>

            <!-- Detail Grid: Status Partisipasi, Waktu, & Cryptographic Hash -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <!-- Left: Verification Status -->
              <div class="flex items-center gap-3 p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/30">
                <div class="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Icon name="check_circle" size="sm" />
                </div>
                <div>
                  <p class="text-xs font-bold text-emerald-900 dark:text-emerald-300">Hak Suara Telah Disalurkan</p>
                  <p class="text-3xs text-emerald-700 dark:text-emerald-400">Dicatat pada {formatToWIB(item.votedAt)}</p>
                </div>
              </div>

              <!-- Right: Security Guarantee -->
              <div class="flex items-center gap-3 p-3.5 rounded-xl bg-cream-50 dark:bg-surface-dark border border-sand-border dark:border-dark-border">
                <div class="w-8 h-8 rounded-lg bg-maroon-800 dark:bg-maroon-700 text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Icon name="shield" size="sm" />
                </div>
                <div>
                  <p class="text-xs font-bold text-ink dark:text-stone-200">Asas Luber Jurdil Terjamin</p>
                  <p class="text-3xs text-stone-500 dark:text-stone-400">Pilihan kandidat dienkripsi anonim, tidak dapat dihubungkan ke identitas Anda</p>
                </div>
              </div>
            </div>

            <!-- Cryptographic Ballot Hash (SHA-256) Box -->
            <div class="space-y-1.5 pt-1">
              <div class="flex items-center justify-between">
                <span class="text-3xs font-bold uppercase tracking-wider text-stone-400 dark:text-stone-500">
                  Cryptographic Ballot Hash (Bukti Kriptografis SHA-256):
                </span>
                <span class="text-3xs text-stone-400 font-mono">Blockchain/Ledger ID</span>
              </div>
              <div class="flex items-center gap-2">
                <code class="flex-1 font-mono text-xs font-bold text-maroon-800 dark:text-maroon-400 bg-cream-50 dark:bg-surface-dark p-3 rounded-xl border border-sand-border dark:border-dark-border break-all select-all shadow-inner">
                  {item.ballotHash}
                </code>

                <Button
                  variant="secondary"
                  size="md"
                  onclick={() => copyToClipboard(item.ballotHash)}
                  class="shrink-0 gap-1.5 border-sand-border dark:border-dark-border-subtle"
                  title="Salin Hash Kriptografis"
                >
                  <Icon name={copiedHash === item.ballotHash ? 'check' : 'content_copy'} size="sm" />
                  <span class="hidden sm:inline">{copiedHash === item.ballotHash ? 'Tersalin' : 'Salin Hash'}</span>
                </Button>
              </div>
            </div>
          </div>
        {/each}
      </div>
    </div>
  {/if}
</div>

<!-- Modal Piagam Partisipasi Digital Resmi -->
<Modal
  bind:open={showCertificateModal}
  title="Piagam Tanda Partisipasi Demokrasi"
  size="lg"
  onclose={() => (showCertificateModal = false)}
>
  {#if selectedReceipt}
    <div class="space-y-6">
      <!-- Certificate Visual Frame (Printable) -->
      <div
        id="printable-certificate"
        class="relative border-4 border-double border-maroon-800/40 dark:border-maroon-400/40 rounded-2xl p-6 sm:p-8 bg-gradient-to-b from-cream-50 via-white to-cream-50 dark:from-surface-dark dark:via-stone-900 dark:to-surface-dark text-center space-y-6 shadow-sm overflow-hidden"
      >
        <!-- Decorative Corner Accents -->
        <div class="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-maroon-800 dark:border-maroon-400"></div>
        <div class="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-maroon-800 dark:border-maroon-400"></div>
        <div class="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-maroon-800 dark:border-maroon-400"></div>
        <div class="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-maroon-800 dark:border-maroon-400"></div>

        <!-- Certificate Header -->
        <div class="space-y-2">
          <div class="w-14 h-14 rounded-2xl bg-maroon-800 dark:bg-maroon-700 text-white flex items-center justify-center mx-auto shadow-md">
            <Icon name="how_to_vote" size="lg" />
          </div>
          <p class="text-3xs uppercase font-bold tracking-mega text-maroon-800 dark:text-maroon-400">
            Komisi Pemilihan Umum Sekolah • Voter E-Voting
          </p>
          <h2 class="text-xl sm:text-2xl font-black text-ink dark:text-stone-100 tracking-tight uppercase">
            Piagam Tanda Partisipasi
          </h2>
          <p class="text-3xs text-stone-400 font-mono">
            No. Sertifikasi: {selectedReceipt.ballotHash.slice(0, 24)}
          </p>
        </div>

        <!-- Recipient & Body -->
        <div class="space-y-3 py-2 max-w-lg mx-auto">
          <p class="text-xs text-stone-500 dark:text-stone-400 italic">
            Diberikan dengan penuh hormat dan apresiasi kepada:
          </p>
          <div class="py-2 border-b-2 border-maroon-800/20 dark:border-maroon-400/20">
            <h3 class="text-lg sm:text-xl font-black text-ink dark:text-stone-100 tracking-tight">
              {data.user.fullName}
            </h3>
            <p class="text-xs font-semibold text-maroon-800 dark:text-maroon-400 mt-0.5">
              {data.user.group || 'Tanpa Rombel'} • {data.user.userType === 'STUDENT' ? 'Murid / Pemilih DPT' : data.user.userType === 'TEACHER' ? 'Dewan Guru' : data.user.userType === 'STAFF' ? 'Staf Kependidikan' : 'Warga Sekolah'}
            </p>
          </div>
          <p class="text-xs text-stone-600 dark:text-stone-300 leading-relaxed pt-1">
            Atas dedikasi, tanggung jawab, dan peran aktifnya dalam menggunakan hak suara secara bebas, rahasia, jujur, dan adil pada agenda demokrasi sekolah:
          </p>
          <div class="p-3 rounded-xl bg-white/70 dark:bg-dark-surface-hover border border-sand-border dark:border-dark-border-subtle">
            <p class="text-sm font-bold text-ink dark:text-stone-100">
              {selectedReceipt.electionTitle}
            </p>
            <p class="text-3xs text-stone-500 dark:text-stone-400 mt-0.5">
              Waktu Pengesahan: {formatToWIB(selectedReceipt.votedAt)}
            </p>
          </div>
        </div>

        <!-- Certificate Footer Seal & Security Signature -->
        <div class="pt-4 border-t border-sand-border dark:border-dark-border flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-full border-2 border-dashed border-emerald-600 dark:border-emerald-400 flex items-center justify-center text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40">
              <Icon name="verified" size="md" />
            </div>
            <div>
              <p class="text-xs font-bold text-ink dark:text-stone-100 uppercase tracking-wider">Cap Digital Terverifikasi</p>
              <p class="text-3xs text-stone-400">Surat suara sah masuk dalam ledger rekapitulasi</p>
            </div>
          </div>

          <div class="text-right">
            <p class="text-3xs uppercase font-bold text-stone-400">Verifikasi Hash SHA-256:</p>
            <code class="text-3xs font-mono font-bold text-maroon-800 dark:text-maroon-400">
              {selectedReceipt.ballotHash.slice(0, 20)}...
            </code>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex items-center justify-end gap-3 pt-2">
        <Button
          type="button"
          variant="secondary"
          size="md"
          onclick={() => (showCertificateModal = false)}
        >
          Tutup
        </Button>

        <Button
          type="button"
          variant="primary"
          size="md"
          onclick={printCertificate}
          class="gap-1.5 shadow-sm font-semibold"
        >
          <Icon name="print" size="sm" />
          <span>Cetak / Unduh Piagam</span>
        </Button>
      </div>
    </div>
  {/if}
</Modal>
