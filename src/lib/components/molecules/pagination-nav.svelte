<script lang="ts">
  import { Button, Icon } from '../atoms';

  interface Props {
    page: number;
    totalPages: number;
    total: number;
    limit: number;
    class?: string;
  }

  const { page, totalPages, total, limit, class: className = '' }: Props = $props();

  const startRecord = $derived(total === 0 ? 0 : (page - 1) * limit + 1);
  const endRecord = $derived(Math.min(page * limit, total));
</script>

<div class="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 border-t border-cream-100 dark:border-dark-border bg-cream-50 dark:bg-stone-900 text-xs text-stone-600 dark:text-stone-400 {className}">
  <div>
    Menampilkan <span class="font-semibold text-ink dark:text-stone-100">{startRecord}</span> -{' '}
    <span class="font-semibold text-ink dark:text-stone-100">{endRecord}</span> dari{' '}
    <span class="font-semibold text-ink dark:text-stone-100">{total}</span> data
  </div>

  <div class="flex items-center gap-1.5">
    <!-- Prev button -->
    <a
      href="?page={Math.max(1, page - 1)}"
      class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-sand-border dark:border-dark-border-subtle bg-white dark:bg-surface-dark text-xs font-medium text-ink dark:text-stone-100 hover:bg-cream-100 dark:hover:bg-dark-hover transition-colors {page <= 1
        ? 'pointer-events-none opacity-40'
        : ''}"
      aria-label="Halaman sebelumnya"
    >
      <Icon name="chevron_left" size="sm" />
      <span>Sebelumnya</span>
    </a>

    <span class="px-2 font-medium text-stone-500 dark:text-stone-400">
      Hal <span class="font-semibold text-ink dark:text-stone-100">{page}</span> / {totalPages}
    </span>

    <!-- Next button -->
    <a
      href="?page={Math.min(totalPages, page + 1)}"
      class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-sand-border dark:border-dark-border-subtle bg-white dark:bg-surface-dark text-xs font-medium text-ink dark:text-stone-100 hover:bg-cream-100 dark:hover:bg-dark-hover transition-colors {page >= totalPages
        ? 'pointer-events-none opacity-40'
        : ''}"
      aria-label="Halaman berikutnya"
    >
      <span>Berikutnya</span>
      <Icon name="chevron_right" size="sm" />
    </a>
  </div>
</div>
