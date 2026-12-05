<script lang="ts">
  import type { Snippet } from 'svelte';
  import { Icon } from '../atoms';

  interface Props {
    label?: string;
    id?: string;
    required?: boolean;
    hint?: string;
    error?: string;
    class?: string;
    children?: Snippet;
  }

  const { label, id, required = false, hint, error, class: className = '', children }: Props = $props();
</script>

<div class="flex flex-col gap-1.5 w-full {className}">
  {#if label}
    <label for={id} class="text-xs font-semibold text-ink dark:text-stone-200 flex flex-col gap-0.5">
      <span>
        {label}
        {#if required}
          <span class="text-rose-600 dark:text-rose-400 ml-0.5">*</span>
        {/if}
      </span>
      {#if hint}
        <span class="text-3xs text-stone-400 dark:text-stone-500 font-normal">{hint}</span>
      {/if}
    </label>
  {/if}

  {#if children}
    {@render children()}
  {/if}

  {#if error}
    <p class="text-xs text-rose-600 flex items-center gap-1 mt-0.5">
      <Icon name="error" size="sm" class="text-rose-500" />
      <span>{error}</span>
    </p>
  {/if}
</div>
