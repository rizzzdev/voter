<script lang="ts">
  import type { PageServerData } from './$types';
  import { StatCard, Badge, Button, Icon, CountdownTimer, PageHeader } from '$lib/components';
  import { formatToWIB } from '$lib/modules';

  interface Props {
    data: PageServerData;
  }

  const { data }: Props = $props();
</script>

<svelte:head>
  <title>Dashboard Pemilih — Voter</title>
</svelte:head>

<div class="p-6 sm:p-8 space-y-8">
    <!-- Standardized PageHeader -->
    <PageHeader
      title="Ringkasan Pemilih"
      subtitle="Selamat datang, {data.user.fullName}! Pastikan Anda menggunakan hak suara Anda sebelum batas waktu pemilihan berakhir."
      badgeText="DPT Terdaftar"
      badgeVariant="maroon"
    >
      {#snippet actions()}
        <span class="text-xs font-semibold text-stone-600 dark:text-stone-300 bg-white dark:bg-stone-900 px-3 py-1.5 rounded-xl border border-sand-border dark:border-dark-border shadow-2xs">
          {data.user.userType} • {data.user.group || 'Tanpa Rombel'}
        </span>
      {/snippet}
    </PageHeader>

    <!-- Generalized Stat Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <StatCard
        title="Partisipasi Suara Saya"
        value="{data.votedCount} dari {data.eligibleCount} Agenda"
        subtext={data.pendingCount === 0 && data.eligibleCount > 0 ? 'Semua hak suara telah Anda gunakan' : `${data.pendingCount} pemilihan menanti suara Anda`}
        icon={data.pendingCount === 0 && data.eligibleCount > 0 ? 'task_alt' : 'how_to_vote'}
      />

      <StatCard
        title="Agenda Pemilihan Aktif"
        value="{data.elections.length} Agenda"
        subtext="Sedang dibuka untuk pemilihan"
        icon="ballot"
      />

      <StatCard
        title="Tanda Terima Digital"
        value="{data.receiptCount} Bukti Memilih"
        subtext="Terverifikasi kriptografi SHA-256"
        icon="receipt_long"
      />
    </div>

    <!-- Active Elections Section -->
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-lg font-bold text-ink dark:text-stone-100">Agenda Pemilihan Aktif</h3>
        <a href="/voter/elections" class="text-xs font-semibold text-maroon-800 dark:text-maroon-400 hover:underline flex items-center gap-0.5">
          <span>Lihat Semua</span>
          <Icon name="chevron_right" size="sm" />
        </a>
      </div>

      {#if data.elections.length === 0}
        <div class="rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-12 text-center text-xs text-stone-500 dark:text-stone-400">
          Belum ada agenda pemilihan yang dibuka untuk akun Anda.
        </div>
      {:else}
        <div class="space-y-4">
          {#each data.elections as elec (elec.id)}
            <div class="rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div class="space-y-2 max-w-xl">
                <div class="flex items-center gap-2">
                  <Badge variant={elec.hasVoted ? 'emerald' : 'maroon'} size="sm">
                    {elec.hasVoted ? 'Sudah Memberikan Suara' : 'Hak Suara Tersedia'}
                  </Badge>
                  <span class="text-3xs text-stone-400">Batas: {formatToWIB(elec.endDate)}</span>
                </div>

                <h4 class="text-lg font-bold text-ink dark:text-stone-100">{elec.title}</h4>
                <p class="text-xs text-stone-600 dark:text-stone-300 line-clamp-2 leading-relaxed">{elec.description}</p>

                <div class="pt-1">
                  <CountdownTimer targetDate={elec.endDate} />
                </div>
              </div>

              <div class="shrink-0 flex sm:flex-col items-end justify-between sm:justify-center gap-3">
                {#if elec.hasVoted}
                  <a href="/voter/history">
                    <Button variant="secondary" size="md" class="gap-1.5 border-sand-border dark:border-dark-border-subtle">
                      <Icon name="workspace_premium" size="sm" class="text-amber-600 dark:text-amber-400" />
                      <span>Lihat Tanda Partisipasi</span>
                    </Button>
                  </a>
                {:else if !elec.isEligible}
                  <Badge variant="stone" size="md">Tidak Terdaftar di DPT</Badge>
                {:else}
                  <a href="/voter/elections/{elec.id}">
                    <Button variant="primary" size="md" class="gap-1.5 shadow-sm">
                      <Icon name="how_to_vote" size="sm" />
                      <span>Masuk Bilik Suara</span>
                    </Button>
                  </a>
                {/if}
              </div>
            </div>
          {/each}
        </div>
      {/if}
    </div>
  </div>
