<script lang="ts">
  import { Icon } from '../atoms';

  interface Props {
    label: string;
    id: string;
    name: string;
    items?: string[];
    placeholder?: string;
    addButtonText?: string;
    hint?: string;
    required?: boolean;
    class?: string;
  }

  let {
    label,
    id,
    name,
    items = $bindable(['']),
    placeholder = 'Tuliskan poin...',
    addButtonText = 'Tambah Poin',
    hint,
    required = false,
    class: className = ''
  }: Props = $props();

  // Ensure at least one item exists initially
  $effect(() => {
    if (!items || items.length === 0) {
      items = [''];
    }
  });

  function addItem() {
    items = [...items, ''];
  }

  function removeItem(index: number) {
    if (items.length > 1) {
      items = items.filter((_, i) => i !== index);
    } else {
      items = [''];
    }
  }

  const serializedValue = $derived(
    items
      .map((item) => item.trim())
      .filter(Boolean)
      .join('\n')
  );
</script>

<div class="flex flex-col gap-2 w-full {className}">
  <!-- Header / Label -->
  <div class="flex items-center justify-between">
    <label for="{id}-0" class="text-xs font-semibold text-ink dark:text-stone-200 flex items-center gap-1">
      <span>{label}</span>
      {#if required}
        <span class="text-rose-600 dark:text-rose-400">*</span>
      {/if}
      <span class="text-3xs font-normal text-stone-400 dark:text-stone-500">
        ({items.filter((entry) => entry.trim()).length} poin terisi)
      </span>
    </label>

    {#if hint}
      <span class="text-3xs text-stone-400 dark:text-stone-500 font-normal">{hint}</span>
    {/if}
  </div>

  <!-- Hidden input for standard Form submission -->
  <input type="hidden" {name} value={serializedValue} />

  <!-- List of Unit Inputs -->
  <div class="space-y-2">
    {#each items as item, index (index)}
      <div class="flex items-center gap-2 group">
        <!-- Unit Number Badge -->
        <span
          class="w-6 h-6 rounded-lg bg-cream-100 dark:bg-surface-dark border border-sand-border dark:border-dark-border flex items-center justify-center text-3xs font-bold text-stone-600 dark:text-stone-400 shrink-0"
        >
          {index + 1}
        </span>

        <!-- Input Field per Unit -->
        <input
          id="{id}-{index}"
          type="text"
          bind:value={items[index]}
          {placeholder}
          required={required && index === 0 && serializedValue === ''}
          class="flex-1 rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark px-3 py-2 text-xs text-ink dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-maroon-800/20 focus:border-maroon-800 transition-colors"
        />

        <!-- Remove Unit Button -->
        <button
          type="button"
          onclick={() => removeItem(index)}
          title="Hapus poin ini"
          aria-label="Hapus poin nomor {index + 1}"
          class="w-7 h-7 rounded-lg border border-transparent hover:border-rose-200 dark:hover:border-rose-900/50 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-stone-400 hover:text-rose-600 dark:hover:text-rose-400 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
        >
          <Icon name="delete_outline" size="sm" />
        </button>
      </div>
    {/each}
  </div>

  <!-- Add Unit Button -->
  <button
    type="button"
    onclick={addItem}
    class="mt-1 flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-lg border border-dashed border-stone-300 dark:border-stone-700 hover:border-maroon-800 dark:hover:border-maroon-500 text-xs font-semibold text-stone-600 dark:text-stone-300 hover:text-maroon-800 dark:hover:text-maroon-400 bg-stone-50/50 dark:bg-stone-800/30 hover:bg-maroon-50/40 dark:hover:bg-maroon-950/20 transition-all cursor-pointer"
  >
    <Icon name="add" size="sm" />
    <span>{addButtonText}</span>
  </button>
</div>
