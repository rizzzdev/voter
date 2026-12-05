<script lang="ts">
  import { Icon } from '../atoms';

  interface Props {
    show: boolean;
    type?: 'success' | 'error' | 'warning' | 'info';
    title?: string;
    message: string;
    durationMs?: number;
    onclose?: () => void;
  }

  let { show = $bindable(false), type = 'success', title, message, durationMs = 5000, onclose }: Props = $props();

  const typeConfig = {
    success: { bg: 'bg-emerald-600', icon: 'check_circle' },
    error: { bg: 'bg-rose-600', icon: 'error' },
    warning: { bg: 'bg-amber-600', icon: 'warning' },
    info: { bg: 'bg-maroon-800', icon: 'info' }
  };

  $effect(() => {
    if (show) {
      const timer = setTimeout(() => {
        show = false;
        onclose?.();
      }, durationMs);
      return () => clearTimeout(timer);
    }
  });
</script>

{#if show}
  <div class="fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
    <div
      class="flex items-center gap-3 rounded-2xl {typeConfig[type].bg} text-white px-5 py-3.5 shadow-lg max-w-md animate-in fade-in slide-in-from-bottom-4 duration-200"
      role="status"
    >
      <div class="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
        <Icon name={typeConfig[type].icon} size="sm" />
      </div>
      <div class="text-sm min-w-0">
        {#if title}
          <p class="font-semibold">{title}</p>
        {/if}
        <p class="text-2xs text-white/90">{message}</p>
      </div>
    </div>
  </div>
{/if}
