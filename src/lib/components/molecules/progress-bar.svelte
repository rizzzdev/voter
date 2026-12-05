<script lang="ts">
  interface Props {
    progress: number; // 0 to 100
    label?: string;
    sublabel?: string;
    status?: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
    class?: string;
  }

  const { progress = 0, label, sublabel, status = 'PROCESSING', class: className = '' }: Props = $props();

  const clampedProgress = $derived(Math.min(100, Math.max(0, progress)));

  const barColor = $derived(
    status === 'COMPLETED'
      ? 'bg-emerald-600'
      : status === 'FAILED'
        ? 'bg-rose-600'
        : 'bg-maroon-800'
  );
</script>

<div class="w-full flex flex-col gap-1.5 {className}">
  {#if label || sublabel}
    <div class="flex items-center justify-between text-xs">
      <span class="font-medium text-ink dark:text-stone-100">{label || 'Memproses...'}</span>
      <span class="font-semibold text-stone-600 dark:text-stone-300">{clampedProgress}%</span>
    </div>
  {/if}

  <div class="w-full h-2.5 rounded-full bg-cream-200 dark:bg-dark-border overflow-hidden p-0.5">
    <div
      class="h-full rounded-full transition-all duration-300 ease-out {barColor}"
      style="width: {clampedProgress}%"
    ></div>
  </div>

  {#if sublabel}
    <p class="text-3xs text-stone-400 dark:text-stone-500">{sublabel}</p>
  {/if}
</div>
