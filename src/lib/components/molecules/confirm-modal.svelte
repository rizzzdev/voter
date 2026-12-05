<script lang="ts">
  import { Modal, Button, Icon } from '../atoms';

  interface Props {
    open: boolean;
    title?: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    variant?: 'danger' | 'warning' | 'primary';
    icon?: string;
    loading?: boolean;
    onconfirm: () => void | Promise<void>;
    onclose?: () => void;
  }

  let {
    open = $bindable(false),
    title = 'Konfirmasi Tindakan',
    message,
    confirmLabel = 'Ya, Lanjutkan',
    cancelLabel = 'Batal',
    variant = 'danger',
    icon = 'warning',
    loading = false,
    onconfirm,
    onclose
  }: Props = $props();

  const variantStyles = {
    danger: {
      btn: 'bg-rose-700 hover:bg-rose-800 dark:bg-rose-600 dark:hover:bg-rose-700 text-white',
      iconBg: 'bg-rose-100 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50'
    },
    warning: {
      btn: 'bg-amber-600 hover:bg-amber-700 dark:bg-amber-600 dark:hover:bg-amber-700 text-white',
      iconBg: 'bg-amber-100 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-900/50'
    },
    primary: {
      btn: 'bg-maroon-800 hover:bg-maroon-900 dark:bg-maroon-700 dark:hover:bg-maroon-600 text-white',
      iconBg: 'bg-maroon-50 dark:bg-maroon-950 text-maroon-800 dark:text-maroon-400 border border-maroon-200 dark:border-maroon-900'
    }
  };

  async function handleConfirm() {
    await onconfirm();
  }

  function handleClose() {
    open = false;
    onclose?.();
  }
</script>

<Modal bind:open {title} size="sm" onclose={handleClose}>
  <div class="py-2 text-center sm:text-left space-y-4">
    <div class="flex flex-col sm:flex-row items-center sm:items-start gap-3.5">
      <div class="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-2xs {variantStyles[variant].iconBg}">
        <Icon name={icon} size="md" />
      </div>
      <div class="space-y-1">
        <p class="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
          {message}
        </p>
      </div>
    </div>
  </div>

  {#snippet footer()}
    <Button
      type="button"
      variant="secondary"
      size="sm"
      disabled={loading}
      onclick={handleClose}
    >
      {cancelLabel}
    </Button>
    <Button
      type="button"
      size="sm"
      {loading}
      onclick={handleConfirm}
      class="{variantStyles[variant].btn} font-semibold shadow-2xs"
    >
      {confirmLabel}
    </Button>
  {/snippet}
</Modal>
