<script lang="ts">
  import { Icon, Button } from '../atoms';

  interface Props {
    placeholder?: string;
    value?: string;
    name?: string;
    class?: string;
    onsearch?: (query: string) => void;
  }

  let { placeholder = 'Cari data...', value = $bindable(''), name = 'search', class: className = '', onsearch }: Props = $props();

  function handleClear() {
    value = '';
    onsearch?.('');
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      event.preventDefault();
      onsearch?.(value);
    }
  }
</script>

<div class="relative flex items-center w-full max-w-sm {className}">
  <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
    <Icon name="search" size="sm" />
  </div>

  <input
    type="text"
    {name}
    bind:value
    {placeholder}
    onkeydown={handleKeydown}
    class="w-full rounded-lg border border-sand-border dark:border-dark-border-subtle bg-white dark:bg-stone-900 pl-9 pr-16 py-2 text-xs text-ink dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500 transition-colors focus:border-maroon-800 dark:focus:border-maroon-400 focus:ring-2 focus:ring-maroon-800/20 dark:focus:ring-maroon-400/20 focus:outline-none"
  />

  <div class="absolute inset-y-0 right-0 pr-1.5 flex items-center gap-1">
    {#if value}
      <button
        type="button"
        onclick={handleClear}
        class="p-1 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 rounded cursor-pointer"
        aria-label="Hapus pencarian"
      >
        <Icon name="close" size="sm" />
      </button>
    {/if}
    <Button
      type="submit"
      variant="ghost"
      size="sm"
      class="px-2 py-1 text-xs text-maroon-800 dark:text-maroon-400 font-semibold hover:bg-maroon-50 dark:hover:bg-maroon-950/40"
    >
      Cari
    </Button>
  </div>
</div>
