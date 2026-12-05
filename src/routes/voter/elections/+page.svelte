<script lang="ts">
  import type { PageServerData } from './$types';
  import { Badge, Button, Icon, CountdownTimer, PageHeader } from '$lib/components';
  import { formatToWIB } from '$lib/modules';

  interface Props {
    data: PageServerData;
  }

  const { data }: Props = $props();
</script>

<svelte:head>
  <title>Daftar Bilik Suara Aktif — Voter</title>
</svelte:head>

<div class="p-6 sm:p-8 space-y-6">
    <!-- Standardized PageHeader -->
    <PageHeader
      title="Bilik Suara Pemilihan"
      subtitle="Daftar seluruh agenda pemilihan aktif di mana akun Anda terdaftar sebagai pemilih sah."
      badgeText="Hak Suara Aktif"
      badgeVariant="maroon"
    />

    {#if data.elections.length === 0}
      <div class="rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-12 text-center text-xs text-stone-500 dark:text-stone-400">
        Belum ada pemilihan yang sedang dibuka saat ini.
      </div>
    {:else}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        {#each data.elections as elec (elec.id)}
          <div class="rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-6 shadow-2xs flex flex-col justify-between gap-5">
            <div class="space-y-3">
              <div class="flex items-center justify-between gap-2">
                <Badge variant={elec.hasVoted ? 'emerald' : 'maroon'} size="sm">
                  {elec.hasVoted ? 'Sudah Memilih' : 'Belum Memilih'}
                </Badge>
                <span class="text-3xs text-stone-400">Selesai: {formatToWIB(elec.endDate)}</span>
              </div>

              <h4 class="text-lg font-bold text-ink dark:text-stone-100 leading-snug">{elec.title}</h4>
              <p class="text-xs text-stone-600 dark:text-stone-300 line-clamp-3 leading-relaxed">{elec.description}</p>
            </div>

            <div class="space-y-3 pt-3 border-t border-cream-100 dark:border-dark-border">
              <CountdownTimer targetDate={elec.endDate} />

              <div class="flex items-center justify-end gap-2 pt-2">
                {#if elec.hasVoted}
                  <a href="/voter/history">
                    <Button variant="secondary" size="sm" class="gap-1">
                      <Icon name="workspace_premium" size="sm" class="text-amber-600 dark:text-amber-400" />
                      <span>Lihat Tanda Partisipasi</span>
                    </Button>
                  </a>
                {:else if !elec.isEligible}
                  <span class="text-xs text-stone-400 italic">Akun tidak terdaftar di DPT</span>
                {:else}
                  <a href="/voter/elections/{elec.id}">
                    <Button variant="primary" size="sm" class="gap-1.5 shadow-sm">
                      <Icon name="how_to_vote" size="sm" />
                      <span>Masuk ke Bilik Suara</span>
                    </Button>
                  </a>
                {/if}
              </div>
            </div>
          </div>
        {/each}
      </div>
    {/if}
  </div>
