<script lang="ts">
  import type { PageServerData } from './$types';
  import { StatCard, Badge, Button, Icon, ProgressBar, PageHeader, Modal } from '$lib/components';
  import { formatToWIB } from '$lib/modules';
  import { invalidateAll } from '$app/navigation';

  interface Props {
    data: PageServerData;
  }

  const { data }: Props = $props();

  let showResultsModal = $state(false);

  // Real-time Auto-Polling (Option A): Refresh live vote count every 5s when election is ACTIVE
  $effect(() => {
    if (data.tally.status !== 'ACTIVE') return;

    const interval = setInterval(() => {
      invalidateAll();
    }, 5000);

    return () => clearInterval(interval);
  });

  // Sort candidates by vote count DESC
  const rankedCandidates = $derived(
    [...data.tally.candidates].sort((candidateA, candidateB) => (candidateB.voteCount || 0) - (candidateA.voteCount || 0))
  );

  const totalVotesCast = $derived(
    data.tally.candidates.reduce((sum, candidate) => sum + (candidate.voteCount || 0), 0)
  );
</script>

<svelte:head>
  <title>Rekapitulasi Suara: {data.tally.title} — Voter</title>
</svelte:head>

<div class="p-6 sm:p-8 space-y-8">
    <!-- Standardized PageHeader -->
    <PageHeader
      title="Rekapitulasi Hasil Pemilihan"
      subtitle={data.tally.title}
      backHref="/admin/elections"
      backLabel="Kembali ke Manajemen Pemilihan"
    >
      {#snippet actions()}
        <div class="flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="md" onclick={() => (showResultsModal = true)} class="gap-1.5 font-semibold">
            <Icon name="visibility" size="sm" />
            <span>Lihat Perolehan Suara</span>
          </Button>

          <a
            href="/admin/elections/{data.tally.electionId}/results/export-pdf"
            download
            class="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg text-xs sm:text-sm font-semibold bg-maroon-800 dark:bg-maroon-700 text-white hover:bg-maroon-900 dark:hover:bg-maroon-600 shadow-sm transition-colors"
          >
            <Icon name="picture_as_pdf" size="sm" />
            <span>Ekspor Berita Acara PDF</span>
          </a>
        </div>
      {/snippet}
    </PageHeader>

    <!-- Stat Summary -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <StatCard
        title="Total Suara Masuk"
        value="{totalVotesCast} Suara"
        subtext="Tercatat dalam kotak suara rahasia"
        icon="how_to_vote"
      />

      <StatCard
        title="Tingkat Partisipasi"
        value="{data.tally.turnout.percentage}%"
        subtext="{data.tally.turnout.totalVoted} dari {data.tally.turnout.totalEligible} DPT"
        icon="pie_chart"
      />

      <StatCard
        title="Status Agenda"
        value={data.tally.status}
        subtext="Batas: {formatToWIB(data.tally.endDate)}"
        icon="event_available"
      />
    </div>

    <!-- Modal Perolehan Suara — hasil lengkap cuma tampil di sini, atas permintaan pengguna -->
    <Modal
      bind:open={showResultsModal}
      title="Perolehan Suara Kandidat"
      size="lg"
      onclose={() => (showResultsModal = false)}
    >
      <div class="space-y-6">
        {#each rankedCandidates as cand, index (cand.id)}
          <div class="p-5 rounded-2xl border border-sand-border dark:border-dark-border bg-cream-50 dark:bg-surface-dark space-y-3">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="flex items-center gap-3">
                <span class="w-9 h-9 rounded-xl {index === 0 ? 'bg-maroon-800 text-white' : 'bg-white dark:bg-stone-900 border border-sand-border dark:border-dark-border text-stone-700 dark:text-stone-300'} flex items-center justify-center font-bold text-sm shadow-2xs">
                  0{cand.candidateNumber}
                </span>

                <div>
                  <div class="flex items-center gap-2">
                    <h4 class="font-bold text-sm text-ink dark:text-stone-100">{cand.name}</h4>
                    {#if index === 0}
                      <Badge variant="emerald" size="sm">Suara Terbanyak</Badge>
                    {/if}
                  </div>
                  {#if cand.viceName}
                    <p class="text-xs text-stone-500 dark:text-stone-400 font-medium">& {cand.viceName}</p>
                  {/if}
                </div>
              </div>

              <div class="text-right sm:text-right">
                <span class="text-lg font-extrabold text-maroon-800 dark:text-maroon-400">{cand.voteCount || 0} Suara</span>
                <span class="text-xs font-semibold text-stone-500 dark:text-stone-400 ml-1.5">({cand.votePercentage || 0}%)</span>
              </div>
            </div>

            <ProgressBar progress={cand.votePercentage || 0} status={index === 0 ? 'COMPLETED' : 'PROCESSING'} />
          </div>
        {/each}
      </div>

      {#snippet footer()}
        <Button variant="secondary" size="sm" onclick={() => (showResultsModal = false)}>
          Tutup
        </Button>
      {/snippet}
    </Modal>

    <!-- Turnout Breakdown Grid (Per Kategori Pemilih & Rombel/Unit) -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Breakdown by User Type -->
      <div class="rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-6 shadow-2xs space-y-4">
        <div class="flex items-center justify-between border-b border-cream-100 dark:border-dark-border pb-3">
          <div>
            <h4 class="text-sm font-bold text-ink dark:text-stone-100">Partisipasi per Kategori Pemilih</h4>
            <p class="text-3xs text-stone-500 dark:text-stone-400">Persentase suara masuk berdasar kategori pemilih</p>
          </div>
          <Icon name="category" size="md" class="text-stone-400" />
        </div>

        <div class="space-y-4 pt-1">
          {#if Object.keys(data.tally.turnout.byUserType || {}).length === 0}
            <p class="text-xs text-stone-400 text-center py-4">Belum ada data partisipasi kategori pemilih</p>
          {:else}
            {#each Object.entries(data.tally.turnout.byUserType) as [type, stat] (type)}
              <div class="space-y-1">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-ink dark:text-stone-100">
                    {type === 'STUDENT' ? 'Murid' : type === 'TEACHER' ? 'Guru / Pendidik' : type === 'STAFF' ? 'Staf / Tata Usaha' : type}
                  </span>
                  <span class="text-stone-600 dark:text-stone-300 font-mono text-3xs">
                    {stat.voted} / {stat.total} ({stat.percentage}%)
                  </span>
                </div>
                <ProgressBar progress={stat.percentage} status="PROCESSING" />
              </div>
            {/each}
          {/if}
        </div>
      </div>

      <!-- Breakdown by Rombel/Group -->
      <div class="rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-6 shadow-2xs space-y-4">
        <div class="flex items-center justify-between border-b border-cream-100 dark:border-dark-border pb-3">
          <div>
            <h4 class="text-sm font-bold text-ink dark:text-stone-100">Partisipasi Rombel & Unit</h4>
            <p class="text-3xs text-stone-500 dark:text-stone-400">Rekapitulasi persentase suara per rombongan belajar</p>
          </div>
          <Icon name="groups" size="md" class="text-stone-400" />
        </div>

        <div class="space-y-4 pt-1">
          {#if Object.keys(data.tally.turnout.byGroup || {}).length === 0}
            <p class="text-xs text-stone-400 text-center py-4">Belum ada data partisipasi rombel/unit</p>
          {:else}
            {#each Object.entries(data.tally.turnout.byGroup) as [grp, stat] (grp)}
              <div class="space-y-1">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-ink dark:text-stone-100">{grp}</span>
                  <span class="text-stone-600 dark:text-stone-300 font-mono text-3xs">
                    {stat.voted} / {stat.total} ({stat.percentage}%)
                  </span>
                </div>
                <ProgressBar progress={stat.percentage} status="PROCESSING" />
              </div>
            {/each}
          {/if}
        </div>
      </div>
    </div>
  </div>
