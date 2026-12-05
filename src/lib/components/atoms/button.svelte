<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    type?: 'button' | 'submit' | 'reset';
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
    size?: 'xs' | 'sm' | 'md' | 'lg';
    disabled?: boolean;
    loading?: boolean;
    class?: string;
    title?: string;
    'aria-label'?: string;
    onclick?: (e: MouseEvent) => void;
    children?: Snippet;
  }

  const {
    type = 'button',
    variant = 'primary',
    size = 'md',
    disabled = false,
    loading = false,
    class: className = '',
    title,
    'aria-label': ariaLabel,
    onclick,
    children
  }: Props = $props();

  const variantClasses = {
    primary:
      'bg-maroon-800 dark:bg-maroon-700 text-white hover:bg-maroon-900 dark:hover:bg-maroon-600 active:bg-maroon-950 shadow-sm border border-transparent disabled:bg-maroon-800/50 dark:disabled:bg-maroon-700/50',
    secondary:
      'bg-white dark:bg-surface-dark text-ink dark:text-stone-100 hover:bg-cream-100 dark:hover:bg-dark-hover border border-sand-border dark:border-dark-border-subtle shadow-2xs hover:border-stone-400/60 dark:hover:border-stone-600 disabled:bg-gray-100 dark:disabled:bg-stone-900 disabled:text-gray-400 dark:disabled:text-stone-600 disabled:border-stone-200 dark:disabled:border-stone-800',
    danger:
      'bg-rose-700 dark:bg-rose-600 text-white hover:bg-rose-800 dark:hover:bg-rose-700 active:bg-rose-900 shadow-sm border border-transparent disabled:bg-rose-400 dark:disabled:bg-rose-900/60',
    ghost:
      'bg-transparent text-ink dark:text-stone-200 hover:bg-cream-100 dark:hover:bg-dark-surface-hover hover:text-maroon-800 dark:hover:text-maroon-400 disabled:text-gray-400 dark:disabled:text-stone-600'
  };

  const sizeClasses = {
    xs: 'h-7 px-2 text-3xs font-medium rounded-md gap-1',
    sm: 'h-8 px-3 text-xs font-medium rounded-lg gap-1.5',
    md: 'h-10 px-4 text-xs sm:text-sm font-medium rounded-lg gap-2',
    lg: 'h-11 px-6 text-sm sm:text-base font-semibold rounded-xl gap-2.5'
  };
</script>

<button
  {type}
  {title}
  disabled={disabled || loading}
  {onclick}
  aria-label={ariaLabel}
  class="inline-flex items-center justify-center transition-all duration-150 cursor-pointer disabled:cursor-not-allowed select-none {variantClasses[variant]} {sizeClasses[size]} {className}"
>
  {#if loading}
    <svg
      class="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
      <path
        class="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      ></path>
    </svg>
  {/if}
  {#if children}
    {@render children()}
  {/if}
</button>
