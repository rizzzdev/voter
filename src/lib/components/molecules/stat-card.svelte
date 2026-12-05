<script lang="ts">
  import { Icon } from '../atoms';

  interface Props {
    title: string;
    value: string | number;
    subtext?: string;
    icon?: string;
    trend?: {
      value: string;
      positive?: boolean;
    };
    class?: string;
  }

  const { title, value, subtext, icon, trend, class: className = '' }: Props = $props();
</script>

<div class="rounded-xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-5 shadow-2xs flex flex-col justify-between {className}">
  <div class="flex items-start justify-between">
    <div>
      <p class="text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wider">{title}</p>
      <h4 class="text-2xl font-bold text-ink dark:text-stone-100 mt-1 tracking-tight">{value}</h4>
    </div>

    {#if icon}
      <div class="w-10 h-10 rounded-xl bg-maroon-50 dark:bg-maroon-950 text-maroon-800 dark:text-maroon-400 flex items-center justify-center shrink-0 border border-maroon-200 dark:border-maroon-900">
        <Icon name={icon} size="md" />
      </div>
    {/if}
  </div>

  {#if subtext || trend}
    <div class="mt-4 pt-3 border-t border-cream-100 dark:border-dark-border flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
      {#if subtext}
        <span>{subtext}</span>
      {/if}
      {#if trend}
        <span class="inline-flex items-center gap-0.5 font-semibold {trend.positive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}">
          <Icon name={trend.positive ? 'arrow_upward' : 'arrow_downward'} size="sm" />
          {trend.value}
        </span>
      {/if}
    </div>
  {/if}
</div>
