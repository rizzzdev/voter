<script lang="ts">
  import { Icon } from '../atoms';

  interface Props {
    type?: 'success' | 'error' | 'warning' | 'info';
    title?: string;
    message: string;
    dismissible?: boolean;
    class?: string;
    ondismiss?: () => void;
  }

  let {
    type = 'info',
    title,
    message,
    dismissible = true,
    class: className = '',
    ondismiss
  }: Props = $props();

  let visible = $state(true);

  const typeConfig = {
    success: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200',
      icon: 'check_circle',
      iconColor: 'text-emerald-600 dark:text-emerald-400'
    },
    error: {
      bg: 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200',
      icon: 'error',
      iconColor: 'text-rose-600 dark:text-rose-400'
    },
    warning: {
      bg: 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200',
      icon: 'warning',
      iconColor: 'text-amber-600 dark:text-amber-400'
    },
    info: {
      bg: 'bg-maroon-50 dark:bg-maroon-950/40 border-maroon-200 dark:border-maroon-900 text-maroon-800 dark:text-maroon-400',
      icon: 'info',
      iconColor: 'text-maroon-800 dark:text-maroon-400'
    }
  };

  function dismiss() {
    visible = false;
    ondismiss?.();
  }
</script>

{#if visible}
  <div
    class="w-full rounded-xl border p-4 flex items-start gap-3 transition-all duration-150 {typeConfig[type].bg} {className}"
    role="alert"
  >
    <Icon name={typeConfig[type].icon} size="md" class="{typeConfig[type].iconColor} shrink-0 mt-0.5" />

    <div class="flex-1 text-xs leading-relaxed">
      {#if title}
        <h5 class="font-semibold text-sm mb-0.5">{title}</h5>
      {/if}
      <p>{message}</p>
    </div>

    {#if dismissible}
      <button
        type="button"
        onclick={dismiss}
        class="p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-current/60 hover:text-current transition-colors cursor-pointer"
        aria-label="Tutup notifikasi"
      >
        <Icon name="close" size="sm" />
      </button>
    {/if}
  </div>
{/if}
