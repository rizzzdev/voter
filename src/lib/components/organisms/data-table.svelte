<script lang="ts" generics="T">
  import type { Snippet } from 'svelte';
  import { Skeleton, Button, Icon } from '../atoms';

  interface Props {
    loading?: boolean;
    error?: string | null;
    items: T[];
    emptyMessage?: string;
    emptyIcon?: string;
    onretry?: () => void;
    header: Snippet;
    row: Snippet<[T, number]>;
    emptyAction?: Snippet;
  }

  const {
    loading = false,
    error = null,
    items = [],
    emptyMessage = 'Belum ada data yang tersedia',
    emptyIcon = 'folder_open',
    onretry,
    header,
    row,
    emptyAction
  }: Props = $props();
</script>

<div class="w-full rounded-xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 overflow-hidden shadow-2xs">
  <!-- 1. Error State -->
  {#if error}
    <div class="p-8 flex flex-col items-center justify-center text-center gap-3 bg-rose-50/50 dark:bg-rose-950/20">
      <div class="w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-400 flex items-center justify-center">
        <Icon name="error" size="lg" />
      </div>
      <div>
        <h4 class="text-sm font-semibold text-rose-900 dark:text-rose-200">Terjadi Kesalahan</h4>
        <p class="text-xs text-rose-700 dark:text-rose-400 mt-1 max-w-md">{error}</p>
      </div>
      {#if onretry}
        <Button variant="danger" size="sm" onclick={onretry} class="mt-2 gap-1.5">
          <Icon name="refresh" size="sm" />
          <span>Coba Lagi</span>
        </Button>
      {/if}
    </div>

  <!-- 2. Loading State (Shimmer Skeleton) -->
  {:else if loading}
    <div class="p-4 space-y-3">
      <div class="flex gap-4 border-b border-cream-100 dark:border-dark-border pb-3">
        <Skeleton width="w-1/4" height="h-5" />
        <Skeleton width="w-1/4" height="h-5" />
        <Skeleton width="w-1/4" height="h-5" />
        <Skeleton width="w-1/4" height="h-5" />
      </div>
      {#each Array(5) as _, i}
        <div class="flex items-center gap-4 py-2 border-b border-cream-100 dark:border-dark-border">
          <Skeleton width="w-1/4" height="h-4" />
          <Skeleton width="w-1/4" height="h-4" />
          <Skeleton width="w-1/4" height="h-4" />
          <Skeleton width="w-1/4" height="h-4" />
        </div>
      {/each}
    </div>

  <!-- 3. Empty State -->
  {:else if items.length === 0}
    <div class="p-12 flex flex-col items-center justify-center text-center gap-3 bg-cream-50/50 dark:bg-canvas-dark/50">
      <div class="w-14 h-14 rounded-2xl bg-cream-200 dark:bg-stone-800 text-stone-500 dark:text-stone-400 flex items-center justify-center">
        <Icon name={emptyIcon} size="lg" />
      </div>
      <div>
        <h4 class="text-sm font-semibold text-ink dark:text-stone-100">Data Tidak Ditemukan</h4>
        <p class="text-xs text-stone-500 dark:text-stone-400 mt-1 max-w-sm">{emptyMessage}</p>
      </div>
      {#if emptyAction}
        <div class="mt-2">
          {@render emptyAction()}
        </div>
      {/if}
    </div>

  <!-- 4. Populated State -->
  {:else}
    <div class="overflow-x-auto">
      <table class="w-full text-left text-xs text-ink dark:text-stone-100">
        <thead class="border-b border-sand-border dark:border-dark-border bg-cream-50 dark:bg-surface-dark text-stone-600 dark:text-stone-400 uppercase font-semibold tracking-wider text-3xs select-none">
          {@render header()}
        </thead>
        <tbody class="divide-y divide-cream-100 dark:divide-dark-border">
          {#each items as item, index (index)}
            <tr class="hover:bg-cream-50/60 dark:hover:bg-surface-dark/60 transition-colors">
              {@render row(item, index)}
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  {/if}
</div>
