<script lang="ts">
  import type { PageServerData, ActionData } from './$types';
  import { Button, Icon, Badge, CountdownTimer, CandidateCard, BallotConfirmModal, AlertBanner, PageHeader } from '$lib/components';
  import type { CandidateEntity } from '$lib/modules';
  import { formatToWIB } from '$lib/modules';

  interface Props {
    data: PageServerData;
    form?: ActionData;
  }

  const { data, form }: Props = $props();

  let selectedCandidate: CandidateEntity | null = $state(null);
  let showConfirmModal = $state(false);

  function openConfirm(cand: CandidateEntity) {
    selectedCandidate = cand;
    showConfirmModal = true;
  }

  const currentReceipt = $derived(form?.receipt || data.receipt);
  const hasAlreadyVoted = $derived(data.hasVoted || form?.success);
  const isResultsVisible = $derived(
    data.election.resultVisibility === 'PUBLIC' || data.election.status === 'CLOSED'
  );
</script>

<svelte:head>
  <title>Bilik Suara: {data.election.title} — Voter</title>
</svelte:head>

<div class="p-6 sm:p-8 space-y-8">
    <!-- Standardized PageHeader -->
    <PageHeader
      title="Bilik Suara Digital"
      subtitle={data.election.title}
      backHref="/voter/elections"
      backLabel="Kembali ke Daftar Pemilihan"
      badgeText={hasAlreadyVoted ? 'Suara Sah Terverifikasi' : 'Bilik Suara Terbuka'}
      badgeVariant={hasAlreadyVoted ? 'emerald' : 'maroon'}
    />

    {#if form?.error}
      <AlertBanner type="error" title="Gagal Memilih" message={form.error} />
    {/if}

  <!-- Election Info Banner -->
  <section class="rounded-3xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-6 sm:p-8 shadow-2xs space-y-4">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div class="space-y-1">
        <span class="text-3xs font-bold uppercase tracking-wider text-maroon-800 dark:text-maroon-400">Bilik Suara Digital Resmi</span>
        <h1 class="text-2xl sm:text-3xl font-extrabold text-ink dark:text-stone-100 tracking-tight">{data.election.title}</h1>
      </div>

      <div class="shrink-0">
        <CountdownTimer targetDate={data.election.endDate} />
      </div>
    </div>

    <p class="text-xs text-stone-600 dark:text-stone-300 leading-relaxed max-w-3xl">
      {data.election.description}
    </p>

    <div class="pt-2 border-t border-cream-100 dark:border-dark-border flex flex-wrap items-center gap-4 text-3xs text-stone-500 dark:text-stone-400 font-medium">
      <span class="flex items-center gap-1">
        <Icon name="event" size="sm" class="text-stone-400" />
        <span>Periode: {formatToWIB(data.election.startDate)} s.d. {formatToWIB(data.election.endDate)}</span>
      </span>
      <span>•</span>
      <span class="flex items-center gap-1">
        <Icon name="verified_user" size="sm" class="text-emerald-600 dark:text-emerald-400" />
        <span>Pilihan Anda 100% Rahasia & Terenkripsi</span>
      </span>

      {#if isResultsVisible}
        <span>•</span>
        <a
          href="/voter/elections/{data.election.id}/results"
          class="flex items-center gap-1 font-semibold text-maroon-800 dark:text-maroon-400 hover:underline"
        >
          <Icon name="pie_chart" size="sm" class="text-maroon-800 dark:text-maroon-400" />
          <span>Lihat Hasil Rekapitulasi</span>
        </a>
      {/if}
    </div>
  </section>

  <!-- If Already Voted: Digital Ballot Receipt State -->
  {#if hasAlreadyVoted}
    <section class="rounded-3xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/40 dark:bg-emerald-950/20 p-8 sm:p-12 text-center max-w-2xl mx-auto space-y-6 animate-in fade-in zoom-in-95 duration-200">
      <div class="w-16 h-16 rounded-3xl bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
        <Icon name="check_circle" size="xl" />
      </div>

      <div class="space-y-2">
        <Badge variant="emerald" size="md">Hak Suara Berhasil Disalurkan</Badge>
        <h2 class="text-2xl font-bold text-ink dark:text-stone-100">Terima Kasih atas Partisipasi Anda!</h2>
        <p class="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
          Suara Anda telah tercatat ke dalam kotak suara kriptografis digital secara rahasia tanpa tautan akun.
        </p>
      </div>

      {#if currentReceipt}
        <div class="p-5 rounded-2xl border border-emerald-200 dark:border-emerald-900/50 bg-white dark:bg-stone-900 text-left space-y-3 shadow-2xs">
          <div class="flex items-center justify-between border-b border-stone-100 dark:border-dark-border pb-2.5">
            <span class="text-3xs uppercase font-bold text-stone-400">Tanda Terima Kriptografis</span>
            <span class="text-3xs text-stone-400">{formatToWIB(currentReceipt.votedAt)}</span>
          </div>

          <div>
            <span class="text-3xs text-stone-500 dark:text-stone-400">Hash Bukti Surat Suara (SHA-256):</span>
            <div class="font-mono text-xs font-bold text-maroon-800 dark:text-maroon-400 bg-cream-50 dark:bg-surface-dark p-2.5 rounded-lg border border-sand-border dark:border-dark-border break-all select-all mt-1">
              {currentReceipt.ballotHash}
            </div>
          </div>

          <p class="text-3xs text-stone-400 italic">
            Simpan atau cetak kode unik hash ini sebagai bukti bahwa surat suara Anda telah dihitung dalam sistem.
          </p>
        </div>
      {/if}

      <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
        {#if isResultsVisible}
          <a href="/voter/elections/{data.election.id}/results">
            <Button variant="primary" size="md" class="gap-1.5 shadow-sm font-semibold">
              <Icon name="pie_chart" size="sm" />
              <span>Lihat Hasil Pemilihan</span>
            </Button>
          </a>
        {/if}

        <a href="/voter/history">
          <Button variant={isResultsVisible ? 'secondary' : 'primary'} size="md" class="gap-1.5 shadow-sm font-semibold">
            <Icon name="workspace_premium" size="sm" />
            <span>Lihat Tanda Partisipasi Saya</span>
          </Button>
        </a>

        <a href={data.user?.role === 'ADMIN' ? '/admin/dashboard' : '/voter/dashboard'}>
          <Button variant="secondary" size="md">
            Kembali ke Dashboard
          </Button>
        </a>
      </div>
    </section>

  <!-- If Not Voted: Candidate Selection Grid -->
  {:else}
    <section class="space-y-6">
      <div class="border-b border-sand-border dark:border-dark-border pb-3 flex items-center justify-between">
        <div>
          <h2 class="text-xl font-bold text-ink dark:text-stone-100">Kandidat — {data.election.title}</h2>
          <p class="text-xs text-stone-500 dark:text-stone-400">Tentukan pilihan Anda dengan menekan tombol pilih pada kartu kandidat.</p>
        </div>
        <span class="text-xs font-semibold text-maroon-800 dark:text-maroon-400">{data.candidates.length} Kandidat Tersedia</span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {#each data.candidates as cand (cand.id)}
          <CandidateCard candidate={cand}>
            {#snippet actions()}
              <Button
                variant="primary"
                size="md"
                onclick={() => openConfirm(cand)}
                class="w-full gap-2 shadow-sm font-semibold"
              >
                <Icon name="how_to_vote" size="sm" />
                <span>Pilih Kandidat 0{cand.candidateNumber}</span>
              </Button>
            {/snippet}
          </CandidateCard>
        {/each}
      </div>
    </section>
  {/if}
  </div>

<!-- 2-Step Confirmation Modal -->
<BallotConfirmModal
  bind:open={showConfirmModal}
  candidate={selectedCandidate}
  electionId={data.election.id}
  onclose={() => (showConfirmModal = false)}
/>
