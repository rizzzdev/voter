<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    variant?: 'maroon' | 'emerald' | 'amber' | 'stone' | 'rose' | 'indigo';
    size?: 'xs' | 'sm' | 'md';
    dot?: boolean;
    class?: string;
    children?: Snippet;
  }

  const {
    variant = 'stone',
    size = 'sm',
    dot = false,
    class: className = '',
    children
  }: Props = $props();

  const variantClasses = {
    maroon:
      'bg-maroon-50 dark:bg-maroon-950/70 text-maroon-800 dark:text-maroon-400 border border-maroon-200/90 dark:border-maroon-900/80 shadow-2xs',
    emerald:
      'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200/90 dark:border-emerald-800/60 shadow-2xs',
    amber:
      'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200/90 dark:border-amber-800/60 shadow-2xs',
    stone:
      'bg-cream-100 dark:bg-dark-surface-hover text-stone-700 dark:text-stone-300 border border-sand-border dark:border-dark-border-subtle shadow-2xs',
    rose:
      'bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border border-rose-200/90 dark:border-rose-800/60 shadow-2xs',
    indigo:
      'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-300 border border-indigo-200/90 dark:border-indigo-800/60 shadow-2xs'
  };

  const sizeClasses = {
    xs: 'px-2 py-0.5 text-3xs font-bold tracking-wider rounded-full',
    sm: 'px-2.5 py-0.5 text-2xs font-semibold tracking-wide rounded-full',
    md: 'px-3 py-1 text-xs font-semibold tracking-wide rounded-full'
  };
</script>

<span
  class="inline-flex items-center gap-1.5 uppercase select-none transition-colors {variantClasses[variant]} {sizeClasses[size]} {className}"
>
  {#if dot}
    <span class="w-1.5 h-1.5 rounded-full bg-current shrink-0 opacity-80"></span>
  {/if}
  {#if children}
    {@render children()}
  {/if}
</span>
