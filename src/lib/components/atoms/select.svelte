<script lang="ts">
  import Icon from './icon.svelte';
  import type { SelectOption } from './select.types';

  interface Props {
    name?: string;
    id?: string;
    options: SelectOption[];
    value?: string;
    placeholder?: string;
    searchable?: boolean;
    disabled?: boolean;
    required?: boolean;
    error?: string;
    class?: string;
    onchange?: (val: string) => void;
  }

  let {
    name,
    id,
    options = [],
    value = $bindable(''),
    placeholder = 'Pilih salah satu...',
    searchable = false,
    disabled = false,
    required = false,
    error,
    class: className = '',
    onchange
  }: Props = $props();

  let isOpen = $state(false);
  let searchQuery = $state('');

  // Selected option label
  let selectedOption = $derived(options.find((opt) => opt.value === value));
  let isSearchActive = $derived(searchable || options.length > 5);

  let filteredOptions = $derived(
    isSearchActive && searchQuery.trim()
      ? options.filter(
          (opt) =>
            opt.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (opt.description && opt.description.toLowerCase().includes(searchQuery.toLowerCase()))
        )
      : options
  );

  function toggleDropdown() {
    if (disabled) return;
    isOpen = !isOpen;
    if (isOpen) {
      searchQuery = '';
    }
  }

  function selectOption(val: string) {
    value = val;
    isOpen = false;
    searchQuery = '';
    onchange?.(val);
  }

  function handleKeydown(event: KeyboardEvent) {
    if (isOpen && event.key === 'Escape') {
      isOpen = false;
    }
  }
</script>

<svelte:window
  onclick={(event) => {
    // Simple click-outside detection
    const target = event.target as HTMLElement | null;
    if (isOpen && target && !target.closest('.custom-select-container')) {
      isOpen = false;
    }
  }}
  onkeydown={handleKeydown}
/>

<div class="relative w-full custom-select-container {className}">
  <!-- Native Form Actions Integration -->
  {#if name}
    <input type="hidden" {name} value={value || ''} {required} />
  {/if}

  <!-- Trigger Button -->
  <button
    {id}
    type="button"
    {disabled}
    onclick={toggleDropdown}
    class="w-full h-10 flex items-center justify-between rounded-lg border bg-white dark:bg-stone-900 px-3.5 text-xs sm:text-sm text-left transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-maroon-800/20 dark:focus:ring-maroon-400/20 focus:border-maroon-800 dark:focus:border-maroon-400 disabled:bg-cream-100 dark:disabled:bg-stone-800 disabled:text-stone-400 dark:disabled:text-stone-500 disabled:cursor-not-allowed cursor-pointer {error
      ? 'border-rose-500'
      : 'border-sand-border dark:border-dark-border-subtle'}"
    aria-haspopup="listbox"
    aria-expanded={isOpen}
  >
    <div class="flex items-center gap-2 truncate">
      {#if selectedOption}
        <span class="text-ink dark:text-stone-100 font-medium">{selectedOption.label}</span>
        {#if selectedOption.badge}
          <span class="text-3xs uppercase tracking-wider font-semibold px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300">
            {selectedOption.badge}
          </span>
        {/if}
      {:else}
        <span class="text-stone-400">{placeholder}</span>
      {/if}
    </div>

    <Icon
      name={isOpen ? 'expand_less' : 'expand_more'}
      size="sm"
      class="text-stone-400 shrink-0 ml-2 transition-transform duration-150"
    />
  </button>

  <!-- Dropdown Popover -->
  {#if isOpen}
    <div
      class="absolute z-50 mt-1 w-full rounded-xl border border-sand-border dark:border-dark-border-subtle bg-white dark:bg-stone-900 shadow-lg py-1.5 max-h-64 overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-100"
    >
      <!-- Search input if searchable -->
      {#if isSearchActive}
        <div class="px-2 pb-1.5 pt-0.5 border-b border-cream-100 dark:border-dark-border">
          <div class="relative flex items-center">
            <Icon name="search" size="sm" class="absolute left-2.5 text-stone-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Cari opsi..."
              bind:value={searchQuery}
              class="w-full rounded-md bg-cream-50 dark:bg-stone-800 border border-sand-border dark:border-dark-border-subtle pl-8 pr-3 py-1.5 text-xs text-ink dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:border-maroon-800 dark:focus:border-maroon-400"
              onclick={(event) => event.stopPropagation()}
            />
          </div>
        </div>
      {/if}

      <!-- Options List -->
      <div class="overflow-y-auto max-h-48 py-1">
        {#if filteredOptions.length === 0}
          <div class="px-3.5 py-2 text-xs text-stone-400 italic text-center">
            Tidak ada opsi yang cocok
          </div>
        {:else}
          {#each filteredOptions as opt (opt.value)}
            <button
              type="button"
              onclick={() => selectOption(opt.value)}
              class="w-full px-3.5 py-2 text-left text-xs flex items-center justify-between transition-colors cursor-pointer {opt.value === value
                ? 'bg-maroon-50 dark:bg-maroon-950 text-maroon-800 dark:text-maroon-400 font-semibold'
                : 'text-ink dark:text-stone-100 hover:bg-cream-50 dark:hover:bg-stone-800'}"
              role="option"
              aria-selected={opt.value === value}
            >
              <div class="flex flex-col truncate pr-2">
                <span class="truncate">{opt.label}</span>
                {#if opt.description}
                  <span class="text-3xs text-stone-400 font-normal">{opt.description}</span>
                {/if}
              </div>

              {#if opt.value === value}
                <Icon name="check" size="sm" class="text-maroon-800 shrink-0" />
              {/if}
            </button>
          {/each}
        {/if}
      </div>
    </div>
  {/if}

  {#if error}
    <p class="mt-1 text-xs text-rose-600 flex items-center gap-1">
      <Icon name="error" size="sm" class="text-rose-500" />
      <span>{error}</span>
    </p>
  {/if}
</div>
