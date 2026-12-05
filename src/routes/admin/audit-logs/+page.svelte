<script lang="ts">
  import type { PageServerData } from './$types';
  import {
    DataTable,
    Select,
    Badge,
    Icon,
    SearchBar,
    PaginationNav,
    PageHeader
  } from '$lib/components';
  import type { SelectOption } from '$lib/components';
  import { formatToWIB } from '$lib/modules';

  interface Props {
    data: PageServerData;
  }

  const { data }: Props = $props();

  // svelte-ignore state_referenced_locally
  let filterAction = $state(data.filters.action);

  const actionOptions: SelectOption[] = [
    { value: '', label: 'Semua Aksi' },
    { value: 'LOGIN', label: 'Login Sesi' },
    { value: 'VOTE_CAST', label: 'Pemberian Suara' },
    { value: 'PASSWORD_CHANGED', label: 'Ganti Password' },
    { value: 'PASSWORD_RESET_BY_ADMIN', label: 'Reset Password Admin' },
    { value: 'ELECTION_CREATED', label: 'Pemilihan Dibuat' },
    { value: 'CANDIDATE_CREATED', label: 'Kandidat Dibuat' },
    { value: 'DPT_IMPORTED', label: 'DPT Diimpor' },
    { value: 'REPORT_EXPORTED', label: 'Berita Acara Diekspor' },
    { value: 'BALLOT_SLIPS_EXPORTED', label: 'Surat Suara Dicetak' }
  ];

  function applyFilter() {
    const params = new URLSearchParams(window.location.search);
    if (filterAction) params.set('action', filterAction);
    else params.delete('action');
    params.set('page', '1');
    window.location.search = params.toString();
  }
</script>

<svelte:head>
  <title>Log Audit Keamanan — Voter</title>
</svelte:head>

<div class="p-6 sm:p-8 space-y-6">
    <!-- Standardized PageHeader -->
    <PageHeader
      title="Log Audit Keamanan"
      subtitle="Rekaman jejak aktivitas sistem, IP address, waktu WIB, dan verifikasi anti-fraud."
      badgeText="Audit Anti-Fraud"
      badgeVariant="maroon"
    />

    <!-- Filter Bar -->
    <div class="rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-4 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3">
      <form method="GET" class="w-full sm:w-auto flex-1 max-w-md">
        <SearchBar placeholder="Cari aksi, IP address, user-agent..." value={data.filters.search} />
      </form>

      <div class="w-full sm:w-64">
        <Select
          options={actionOptions}
          bind:value={filterAction}
          placeholder="Filter Tipe Aksi..."
          onchange={applyFilter}
        />
      </div>
    </div>

    <!-- Data Table -->
    <DataTable items={data.logData.items} emptyMessage="Tidak ada catatan audit log yang cocok">
      {#snippet header()}
        <tr>
          <th class="px-5 py-3.5">Waktu (WIB)</th>
          <th class="px-4 py-3.5">Aksi Sistem</th>
          <th class="px-4 py-3.5">Pengguna / Aktor</th>
          <th class="px-4 py-3.5">IP Address & Device</th>
          <th class="px-5 py-3.5 text-right">Detail Metadata</th>
        </tr>
      {/snippet}

      {#snippet row(item)}
        <td class="px-5 py-4 font-mono text-3xs text-stone-500 dark:text-stone-400 whitespace-nowrap">
          {formatToWIB(item.createdAt)}
        </td>

        <td class="px-4 py-4">
          <Badge
            variant={item.action === 'VOTE_CAST'
              ? 'emerald'
              : item.action.includes('PASSWORD')
                ? 'amber'
                : item.action.includes('LOGIN')
                  ? 'maroon'
                  : 'stone'}
            size="sm"
          >
            {item.action}
          </Badge>
        </td>

        <td class="px-4 py-4">
          <div class="font-bold text-ink dark:text-stone-100 text-xs">{item.userFullName}</div>
          <div class="text-3xs text-stone-400">{item.userRole}</div>
        </td>

        <td class="px-4 py-4">
          <div class="font-mono text-3xs text-stone-600 dark:text-stone-300 font-semibold">{item.ipAddress || '-'}</div>
          <div class="text-3xs text-stone-400 truncate max-w-xs">{item.userAgent || '-'}</div>
        </td>

        <td class="px-5 py-4 text-right font-mono text-3xs text-stone-500 dark:text-stone-400">
          {#if item.details}
            <span class="bg-cream-50 dark:bg-surface-dark px-2 py-1 rounded border border-sand-border dark:border-dark-border dark:text-stone-300 inline-block max-w-50 truncate">
              {JSON.stringify(item.details)}
            </span>
          {:else}
            <span>-</span>
          {/if}
        </td>
      {/snippet}
    </DataTable>

    <PaginationNav
      page={data.logData.page}
      totalPages={data.logData.totalPages}
      total={data.logData.total}
      limit={data.logData.limit}
    />
  </div>
