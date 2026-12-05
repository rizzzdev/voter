<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from './icon.svelte';

  interface Props {
    open: boolean;
    title?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    onclose?: () => void;
    children?: Snippet;
    footer?: Snippet;
  }

  let { open = $bindable(false), title, size = 'md', onclose, children, footer }: Props = $props();

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-xl',
    xl: 'max-w-2xl'
  };

  function handleClose() {
    open = false;
    onclose?.();
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && open) {
      handleClose();
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
  <div
    class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-150"
    role="dialog"
    aria-modal="true"
  >
    <!-- Backdrop dismiss click -->
    <button
      type="button"
      class="fixed inset-0 w-full h-full cursor-default bg-transparent border-none outline-none"
      onclick={handleClose}
      aria-label="Tutup dialog"
    ></button>

    <!-- Dialog Box with max height constraint for mobile and small screens -->
    <div
      class="relative w-full max-h-[calc(100dvh-1.5rem)] sm:max-h-[90dvh] rounded-2xl bg-white dark:bg-stone-900 border border-sand-border dark:border-dark-border shadow-2xl overflow-hidden flex flex-col z-10 animate-in zoom-in-95 duration-150 {sizeClasses[size]}"
    >
      <!-- Header (shrink-0 stays visible) -->
      {#if title}
        <div class="px-5 sm:px-6 py-4 border-b border-cream-100 dark:border-dark-border flex items-center justify-between bg-cream-50 dark:bg-surface-dark shrink-0">
          <h3 class="text-base font-semibold text-ink dark:text-stone-100">{title}</h3>
          <button
            type="button"
            onclick={handleClose}
            class="p-1 rounded-lg text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-cream-100 dark:hover:bg-dark-hover transition-colors cursor-pointer"
            aria-label="Tutup modal"
          >
            <Icon name="close" size="sm" />
          </button>
        </div>
      {/if}

      <!-- Body Content (flex-1 min-h-0 with smooth overflow-y-auto scroll) -->
      <div class="px-5 sm:px-6 py-5 overflow-y-auto flex-1 min-h-0 text-ink dark:text-stone-100 overscroll-contain">
        {#if children}
          {@render children()}
        {/if}
      </div>

      <!-- Footer (shrink-0 stays visible) -->
      {#if footer}
        <div class="px-5 sm:px-6 py-3.5 border-t border-cream-100 dark:border-dark-border bg-cream-50 dark:bg-surface-dark flex items-center justify-end gap-3 shrink-0">
          {@render footer()}
        </div>
      {/if}
    </div>
  </div>
{/if}
