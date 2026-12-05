<script lang="ts">
  import Icon from './icon.svelte';

  interface Props {
    name?: string;
    id?: string;
    type?: 'text' | 'password' | 'email' | 'number' | 'datetime-local' | 'search';
    value?: string | number;
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    readonly?: boolean;
    error?: string;
    leadingIcon?: string;
    class?: string;
    inputmode?: 'text' | 'numeric' | 'decimal' | 'tel' | 'search' | 'email' | 'url' | 'none';
    oninput?: (inputEvent: Event & { currentTarget: HTMLInputElement }) => void;
    onchange?: (changeEvent: Event & { currentTarget: HTMLInputElement }) => void;
  }

  let {
    name,
    id,
    type = 'text',
    value = $bindable(''),
    placeholder = '',
    disabled = false,
    required = false,
    readonly = false,
    error,
    leadingIcon,
    class: className = '',
    inputmode,
    oninput,
    onchange
  }: Props = $props();
</script>

<div class="relative w-full">
  {#if leadingIcon}
    <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
      <Icon name={leadingIcon} size="sm" />
    </div>
  {/if}
  <input
    {id}
    {name}
    {type}
    bind:value
    {placeholder}
    {disabled}
    {required}
    {readonly}
    {inputmode}
    {oninput}
    {onchange}
    class="w-full h-10 rounded-lg border bg-white dark:bg-stone-900 px-3.5 text-xs sm:text-sm text-ink dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-maroon-800/20 dark:focus:ring-maroon-400/20 focus:border-maroon-800 dark:focus:border-maroon-400 disabled:bg-cream-100 dark:disabled:bg-stone-800 disabled:text-stone-400 dark:disabled:text-stone-500 disabled:cursor-not-allowed {leadingIcon
      ? 'pl-10'
      : ''} {error ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20' : 'border-sand-border dark:border-dark-border-subtle'} {className}"
  />
  {#if error}
    <p class="mt-1 text-xs text-rose-600 flex items-center gap-1">
      <Icon name="error" size="sm" class="text-rose-500" />
      <span>{error}</span>
    </p>
  {/if}
</div>
