<script lang="ts">
  import type { Snippet } from 'svelte';
  import { Icon, Badge } from '../atoms';

  interface Props {
    title: string;
    subtitle?: string;
    backHref?: string;
    backLabel?: string;
    badgeText?: string;
    badgeVariant?: 'maroon' | 'emerald' | 'amber' | 'stone' | 'rose';
    class?: string;
    actions?: Snippet;
  }

  const {
    title,
    subtitle,
    backHref,
    backLabel = 'Kembali',
    badgeText,
    badgeVariant = 'maroon',
    class: className = '',
    actions
  }: Props = $props();
</script>

<div class="flex flex-col gap-4 pb-2 border-b border-sand-border dark:border-dark-border {className}">
  <div class="space-y-1.5">
    {#if backHref}
      <a
        href={backHref}
        class="inline-flex items-center gap-1 text-xs font-semibold text-stone-500 dark:text-stone-400 hover:text-maroon-800 dark:hover:text-maroon-400 transition-colors mb-1 group"
      >
        <Icon name="arrow_back" size="xs" class="transition-transform group-hover:-translate-x-0.5" />
        <span>{backLabel}</span>
      </a>
    {/if}

    <div class="flex flex-wrap items-center gap-2.5">
      <h1 class="text-2xl sm:text-3xl font-extrabold text-ink dark:text-stone-100 tracking-tight leading-tight">
        {title}
      </h1>

      {#if badgeText}
        <Badge variant={badgeVariant} size="xs" dot>
          {badgeText}
        </Badge>
      {/if}
    </div>

    {#if subtitle}
      <p class="text-xs sm:text-sm text-stone-600 dark:text-stone-300 max-w-2xl leading-relaxed">
        {subtitle}
      </p>
    {/if}
  </div>

  {#if actions}
    <div class="flex flex-wrap items-center gap-2.5">
      {@render actions()}
    </div>
  {/if}
</div>
