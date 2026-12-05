<script lang="ts">
  import type { PageServerData } from './$types';
  import { StatCard, Badge, Button, Icon, PageHeader } from '$lib/components';
  import { formatToWIB } from '$lib/modules';

  interface Props {
    data: PageServerData;
  }

  const { data }: Props = $props();

  const statusMap: Record<string, { label: string; variant: 'emerald' | 'amber' | 'stone' | 'maroon' }> = {
    ACTIVE: { label: 'Berlangsung', variant: 'emerald' },
    DRAFT: { label: 'Persiapan', variant: 'amber' },
    PAUSED: { label: 'Dijeda', variant: 'stone' },
    CLOSED: { label: 'Selesai', variant: 'maroon' }
  };
</script>

<svelte:head>
  <title>Dashboard Utama — Voter</title>
</svelte:head>

<div class="p-6 sm:p-8 space-y-8">
  <!-- Standardized PageHeader -->
  <PageHeader
    title="Ikhtisar Sistem"
    subtitle="Pantau operasional pemilihan elektronik, metrik pengguna, dan riwayat aktivitas audit secara terpusat."
    badgeText="Panel Administrator"
    badgeVariant="maroon"
  >
    {#snippet actions()}
      <a href="/voter/elections">
        <Button variant="secondary" size="md" class="gap-1.5 font-semibold text-maroon-800 dark:text-maroon-400 border-maroon-200 dark:border-maroon-900 hover:bg-maroon-50 dark:hover:bg-maroon-950/50 shadow-2xs">
          <Icon name="how_to_vote" size="sm" />
          <span>Gunakan Hak Suara</span>
        </Button>
      </a>

      <a href="/admin/elections">
        <Button variant="secondary" size="md" class="gap-1.5 font-medium">
          <Icon name="ballot" size="sm" />
          <span>Kelola Pemilihan</span>
        </Button>
      </a>

      <a href="/admin/users">
        <Button variant="primary" size="md" class="gap-1.5 font-semibold">
          <Icon name="people" size="sm" />
          <span>Kelola Pengguna</span>
        </Button>
      </a>
    {/snippet}
  </PageHeader>

  <!-- General System Stat Cards Overview -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    <StatCard
      title="Total Pengguna Terdaftar"
      value="{data.stats.totalUsers} Akun"
      subtext="Murid, Pendidik, dan Panitia"
      icon="people"
    />

    <StatCard
      title="Agenda Pemilihan"
      value="{data.stats.totalElections} Agenda"
      subtext="{data.stats.activeElections} Berlangsung • {data.stats.draftElections} Draf"
      icon="ballot"
    />

    <StatCard
      title="Partisipasi Suara Global"
      value="{data.stats.globalPercentage}%"
      subtext="{data.stats.totalVoted} dari {data.stats.totalEligible} hak suara"
      icon="pie_chart"
    />

    <StatCard
      title="Integritas Kriptografis"
      value="{data.stats.totalBallots} Suara Sah"
      subtext="100% Terverifikasi SHA-256"
      icon="verified_user"
    />
  </div>

  <!-- Main Content Grid: Recent Elections & Live Audit Trail -->
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <!-- Recent Elections (2 cols) -->
    <div class="lg:col-span-2 rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-6 shadow-2xs space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-cream-100 dark:border-dark-border pb-3">
        <div>
          <h4 class="text-sm font-bold text-ink dark:text-stone-100">Agenda Pemilihan Terbaru</h4>
          <p class="text-3xs text-stone-500 dark:text-stone-400">Daftar agenda pemilihan yang sedang aktif dan terjadwal</p>
        </div>
        <a href="/admin/elections">
          <Button variant="ghost" size="sm" class="text-maroon-800 dark:text-maroon-400 text-xs font-semibold gap-1">
            <span>Lihat Semua</span>
            <Icon name="arrow_forward" size="sm" />
          </Button>
        </a>
      </div>

      {#if data.recentElections.length === 0}
        <div class="p-8 text-center text-xs text-stone-400">
          Belum ada agenda pemilihan yang dibuat.
        </div>
      {:else}
        <div class="space-y-3">
          {#each data.recentElections as elec (elec.id)}
            {@const statusInfo = statusMap[elec.status] || { label: elec.status, variant: 'stone' }}
            <div class="p-4 rounded-xl border border-cream-100 dark:border-dark-border bg-cream-50 dark:bg-surface-dark flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div class="space-y-1">
                <div class="flex items-center gap-2">
                  <Badge variant={statusInfo.variant} size="sm">
                    {statusInfo.label}
                  </Badge>
                  <span class="text-3xs text-stone-400 font-mono">Batas: {formatToWIB(elec.endDate)}</span>
                </div>
                <h5 class="text-sm font-bold text-ink dark:text-stone-100">{elec.title}</h5>
              </div>

              <div class="flex items-center gap-1.5 flex-wrap">
                <a href="/admin/elections/{elec.id}/results">
                  <Button variant="secondary" size="sm" class="gap-1 text-xs">
                    <Icon name="leaderboard" size="xs" />
                    <span>Hasil</span>
                  </Button>
                </a>

                <a href="/admin/elections/{elec.id}/candidates">
                  <Button variant="secondary" size="sm" class="gap-1 text-xs">
                    <Icon name="groups" size="xs" />
                    <span>Kandidat</span>
                  </Button>
                </a>

                <a href="/admin/elections/{elec.id}/eligibility">
                  <Button variant="secondary" size="sm" class="gap-1 text-xs">
                    <Icon name="how_to_reg" size="xs" />
                    <span>DPT</span>
                  </Button>
                </a>

                <a href="/admin/elections/{elec.id}/debate">
                  <Button variant="secondary" size="sm" class="gap-1 text-xs text-maroon-800 dark:text-maroon-400 border-maroon-200 dark:border-maroon-900">
                    <Icon name="timer" size="xs" />
                    <span>Debat</span>
                    <Badge variant="amber" size="xs" class="ml-0.5">Baru</Badge>
                  </Button>
                </a>
              </div>
            </div>
          {/each}
        </div>
      {/if}
    </div>

    <!-- Live Audit Activity Feed (1 col) -->
    <div class="rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-6 shadow-2xs space-y-4">
      <div class="flex items-center justify-between border-b border-cream-100 dark:border-dark-border pb-3">
        <div>
          <h4 class="text-sm font-bold text-ink dark:text-stone-100">Aktivitas Sistem</h4>
          <p class="text-3xs text-stone-500 dark:text-stone-400">Log audit peristiwa terkini</p>
        </div>
        <Icon name="history" size="md" class="text-stone-400" />
      </div>

      {#if data.recentLogs.length === 0}
        <div class="p-8 text-center text-xs text-stone-400">
          Belum ada rekaman log aktivitas.
        </div>
      {:else}
        <div class="space-y-3">
          {#each data.recentLogs as logItem (logItem.id)}
            <div class="p-3 rounded-xl border border-cream-100 dark:border-dark-border bg-cream-50/60 dark:bg-surface-dark/60 space-y-1">
              <div class="flex items-center justify-between">
                <span class="text-3xs font-bold font-mono text-maroon-800 dark:text-maroon-400">
                  {logItem.action}
                </span>
                <span class="text-3xs text-stone-400 font-mono">
                  {formatToWIB(logItem.createdAt)}
                </span>
              </div>
              <p class="text-xs text-stone-600 dark:text-stone-300 font-medium">
                {logItem.userFullName || 'Sistem'} ({logItem.userRole || 'SYSTEM'})
              </p>
            </div>
          {/each}
        </div>
      {/if}
    </div>
  </div>
</div>
