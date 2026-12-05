<script lang="ts">
  import type { PageServerData } from './$types';
  import { Button, Icon, Badge, CountdownTimer, CandidateCard, Footer } from '$lib/components';
  import { formatToWIB } from '$lib/modules';

  interface Props {
    data: PageServerData;
  }

  let { data }: Props = $props();

  const now = Date.now();
  const startMs = $derived(data.election ? new Date(data.election.startDate).getTime() : 0);
  const endMs = $derived(data.election ? new Date(data.election.endDate).getTime() : 0);
  const isUpcoming = $derived(startMs > now);
  const isOngoing = $derived(startMs <= now && endMs >= now);
  const isEnded = $derived(endMs < now || data.election?.status === 'CLOSED');
</script>

<svelte:head>
  <title>Voter — Suara Anda Menentukan Masa Depan</title>
</svelte:head>

<div class="flex-1 flex flex-col min-w-0">
  <div class="flex-1 w-full px-4 sm:px-6 lg:px-8 py-10 space-y-12">
  <!-- Hero Section -->
  {#if data.election}
    <section class="rounded-3xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-6 sm:p-10 shadow-sm relative overflow-hidden">
      <div class="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div class="max-w-2xl space-y-4">
          <div class="flex items-center gap-2 flex-wrap">
            {#if isUpcoming}
              <Badge variant="stone" size="md">
                <span class="flex items-center gap-1 text-amber-700 dark:text-amber-400 font-semibold">
                  <Icon name="schedule" size="xs" />
                  <span>Pemilihan Belum Dimulai</span>
                </span>
              </Badge>
              <span class="text-xs text-stone-500 dark:text-stone-400">Dimulai pada {formatToWIB(data.election.startDate)}</span>
            {:else if isOngoing}
              <Badge variant="maroon" size="md" dot>Pemilihan Aktif Sedang Berlangsung</Badge>
              <span class="text-xs text-stone-500 dark:text-stone-400">Berakhir pada {formatToWIB(data.election.endDate)}</span>
            {:else}
              <Badge variant="stone" size="md">
                <span class="flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold">
                  <Icon name="check_circle" size="xs" />
                  <span>Pemilihan Telah Berakhir</span>
                </span>
              </Badge>
              <span class="text-xs text-stone-500 dark:text-stone-400">Selesai pada {formatToWIB(data.election.endDate)}</span>
            {/if}
          </div>

          <h1 class="text-3xl sm:text-4xl font-extrabold text-ink dark:text-stone-100 tracking-tight leading-tight">
            {data.election.title}
          </h1>

          <p class="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
            {data.election.description}
          </p>

          <div class="pt-2 flex flex-wrap items-center gap-4">
            <CountdownTimer
              startDate={data.election.startDate}
              endDate={data.election.endDate}
            />

            {#if data.user}
              {#if data.user.role === 'ADMIN'}
                <div class="flex flex-wrap items-center gap-3">
                  <a href="/voter/elections/{data.election.id}">
                    <Button variant="primary" size="md" class="gap-2 shadow-sm font-semibold">
                      <Icon name="how_to_vote" size="sm" />
                      <span>{isEnded ? 'Lihat Bilik Suara' : 'Gunakan Hak Suara'}</span>
                    </Button>
                  </a>
                  <a href="/admin/dashboard">
                    <Button variant="secondary" size="md" class="gap-2 font-semibold shadow-2xs">
                      <Icon name="dashboard" size="sm" />
                      <span>Panel Admin</span>
                    </Button>
                  </a>
                </div>
              {:else}
                <a href="/voter/elections/{data.election.id}">
                  <Button variant="primary" size="md" class="gap-2 shadow-sm">
                    <Icon name="how_to_vote" size="sm" />
                    <span>{isEnded ? 'Lihat Bilik Suara' : 'Masuk ke Bilik Suara'}</span>
                  </Button>
                </a>
              {/if}
            {:else}
              <a href="/auth/login">
                <Button variant="primary" size="md" class="gap-2 shadow-sm">
                  <Icon name="login" size="sm" />
                  <span>Masuk untuk Memberikan Suara</span>
                </Button>
              </a>
            {/if}
          </div>
        </div>

        <!-- Metric Highlight Badge -->
        <div class="hidden lg:flex flex-col gap-3 p-5 rounded-2xl bg-cream-50 dark:bg-surface-dark border border-sand-border dark:border-dark-border min-w-60">
          <div class="flex items-center gap-2 text-maroon-800 dark:text-maroon-400 font-bold text-xs">
            <Icon name="shield" size="sm" />
            <span>Jaminan Keamanan</span>
          </div>
          <div class="text-3xs text-stone-600 dark:text-stone-300 space-y-2">
            <p class="flex items-center gap-1.5">
              <Icon name="check" size="sm" class="text-emerald-600 dark:text-emerald-400" />
              <span>1 Pemilih = 1 Suara Terverifikasi</span>
            </p>
            <p class="flex items-center gap-1.5">
              <Icon name="check" size="sm" class="text-emerald-600 dark:text-emerald-400" />
              <span>Surat Suara Anonim (Secret Ballot)</span>
            </p>
            <p class="flex items-center gap-1.5">
              <Icon name="check" size="sm" class="text-emerald-600 dark:text-emerald-400" />
              <span>Enkripsi Hash SHA-256</span>
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Candidates Section -->
    <section class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-sand-border dark:border-dark-border pb-4">
        <div>
          <span class="text-3xs font-bold uppercase tracking-wider text-maroon-800 dark:text-maroon-400">Bilik Informasi Kampanye</span>
          <h2 class="text-2xl font-bold text-ink dark:text-stone-100 tracking-tight">Kandidat — {data.election.title}</h2>
          <p class="text-xs text-stone-500 dark:text-stone-400 mt-0.5">Kenali visi, misi, dan program kerja unggulan calon pemimpin pada pemilihan ini.</p>
        </div>

        {#if data.user}
          <a href="/voter/elections/{data.election.id}">
            <Button variant="primary" size="sm" class="gap-1.5 font-semibold">
              <Icon name="how_to_vote" size="xs" />
              <span>Gunakan Hak Suara</span>
            </Button>
          </a>
        {/if}
      </div>

      {#if data.candidates.length === 0}
        <div class="p-12 text-center text-xs text-stone-400 bg-white dark:bg-stone-900 rounded-2xl border border-sand-border dark:border-dark-border">
          Belum ada kandidat terdaftar untuk pemilihan ini.
        </div>
      {:else}
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {#each data.candidates as cand (cand.id)}
            <CandidateCard candidate={cand}>
              {#snippet actions()}
                {#if data.user && data.election}
                  <a href="/voter/elections/{data.election.id}">
                    <Button variant="primary" size="sm" class="gap-1 shadow-2xs">
                      <Icon name="how_to_vote" size="sm" />
                      <span>Bilik Suara</span>
                    </Button>
                  </a>
                {:else if !data.user}
                  <a href="/auth/login">
                    <Button variant="secondary" size="sm" class="gap-1">
                      <Icon name="login" size="sm" />
                      <span>Masuk untuk Vote</span>
                    </Button>
                  </a>
                {/if}
              {/snippet}
            </CandidateCard>
          {/each}
        </div>
      {/if}
    </section>
  {:else}
    <div class="p-16 rounded-3xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 text-center space-y-3">
      <div class="w-14 h-14 rounded-2xl bg-maroon-50 dark:bg-maroon-950 text-maroon-800 dark:text-maroon-400 flex items-center justify-center mx-auto">
        <Icon name="event_busy" size="lg" />
      </div>
      <h3 class="text-lg font-bold text-ink dark:text-stone-100">Tidak Ada Pemilihan yang Sedang Aktif</h3>
      <p class="text-xs text-stone-500 dark:text-stone-400 max-w-sm mx-auto">
        Saat ini belum ada agenda pemilihan yang dibuka untuk umum. Silakan cek kembali nanti atau hubungi panitia penyelenggara.
      </p>
    </div>
  {/if}
  </div>

  <Footer />
</div>
