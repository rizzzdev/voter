<script lang="ts">
  import Icon from '../atoms/icon.svelte';
  import type { SelectOption } from '../atoms/select.types';

  interface Props {
    options: SelectOption[];
    selectedIds?: string[];
    searchPlaceholder?: string;
    emptyMessage?: string;
    noMatchMessage?: string;
  }

  let {
    options,
    selectedIds = $bindable([]),
    searchPlaceholder = 'Ketik untuk mencari...',
    emptyMessage = 'Tidak ada akun yang tersedia',
    noMatchMessage = 'Tidak ada akun yang cocok'
  }: Props = $props();

  let searchQuery = $state('');

  const filteredOptions = $derived(
    searchQuery.trim()
      ? options.filter(
          (opt) =>
            opt.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (opt.description && opt.description.toLowerCase().includes(searchQuery.toLowerCase()))
        )
      : options
  );

  function toggle(id: string) {
    selectedIds = selectedIds.includes(id) ? selectedIds.filter((existingId) => existingId !== id) : [...selectedIds, id];
  }

  function selectAllFiltered() {
    const filteredValues = filteredOptions.map((opt) => opt.value);
    selectedIds = Array.from(new Set([...selectedIds, ...filteredValues]));
  }

  function clearSelected() {
    selectedIds = [];
  }
</script>

<div class="rounded-xl border border-sand-border dark:border-dark-border-subtle bg-white dark:bg-stone-900 overflow-hidden">
  <div class="relative flex items-center border-b border-cream-100 dark:border-dark-border">
    <Icon name="search" size="sm" class="absolute left-3 text-stone-400 pointer-events-none" />
    <input
      type="text"
      placeholder={searchPlaceholder}
      bind:value={searchQuery}
      class="w-full h-10 pl-9 pr-3 text-xs sm:text-sm bg-transparent text-ink dark:text-stone-100 placeholder-stone-400 focus:outline-none"
    />
  </div>

  <div class="flex items-center justify-between gap-2 px-3 py-1.5 bg-cream-50/60 dark:bg-surface-dark/60 border-b border-cream-100 dark:border-dark-border">
    <span class="text-3xs font-semibold text-stone-500 dark:text-stone-400">
      {selectedIds.length} dipilih dari {options.length} akun tersedia
    </span>
    <div class="flex items-center gap-2">
      <button type="button" onclick={selectAllFiltered} class="text-3xs font-semibold text-maroon-800 dark:text-maroon-400 hover:underline cursor-pointer">
        Pilih semua hasil
      </button>
      {#if selectedIds.length > 0}
        <button type="button" onclick={clearSelected} class="text-3xs font-semibold text-stone-500 dark:text-stone-400 hover:underline cursor-pointer">
          Hapus pilihan
        </button>
      {/if}
    </div>
  </div>

  <div class="max-h-56 overflow-y-auto py-1">
    {#if filteredOptions.length === 0}
      <div class="px-3.5 py-4 text-xs text-stone-400 italic text-center">
        {options.length === 0 ? emptyMessage : noMatchMessage}
      </div>
    {:else}
      {#each filteredOptions as opt (opt.value)}
        <label
          class="flex items-center gap-2.5 px-3.5 py-2 text-xs cursor-pointer transition-colors {selectedIds.includes(opt.value)
            ? 'bg-maroon-50 dark:bg-maroon-950/40'
            : 'hover:bg-cream-50 dark:hover:bg-stone-800'}"
        >
          <input
            type="checkbox"
            checked={selectedIds.includes(opt.value)}
            onchange={() => toggle(opt.value)}
            class="h-4 w-4 rounded border-sand-border dark:border-dark-border-subtle accent-maroon-800 dark:accent-maroon-400 shrink-0 cursor-pointer"
          />
          <div class="flex flex-col truncate">
            <span class="truncate font-medium text-ink dark:text-stone-100">{opt.label}</span>
            {#if opt.description}
              <span class="text-3xs text-stone-400">{opt.description}</span>
            {/if}
          </div>
        </label>
      {/each}
    {/if}
  </div>
</div>
