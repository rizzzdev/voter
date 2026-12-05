<script lang="ts">
  import type { PageServerData, ActionData } from './$types';
  import { Button, Input, Icon, FormGroup, AlertBanner } from '$lib/components';
  import { enhance } from '$app/forms';

  interface Props {
    data: PageServerData;
    form?: ActionData;
  }

  const { data, form }: Props = $props();

  let isSubmitting = $state(false);
  let oldPassword = $state('');
  let newPassword = $state('');
  let confirmPassword = $state('');
</script>

<svelte:head>
  <title>Ganti Password — Voter</title>
</svelte:head>

<div class="min-h-screen-auth flex flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
  <div class="w-full max-w-md space-y-6">
    <!-- Notice Card -->
    <div class="rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-950/30 p-4 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-3">
      <Icon name="lock_reset" size="md" class="text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
      <div>
        <h4 class="font-bold text-sm">Ganti Password Wajib</h4>
        <p class="mt-1 leading-relaxed text-amber-800 dark:text-amber-300">
          Untuk menjaga kerahasiaan hak suara Anda, Anda wajib mengganti password awal sebelum dapat mengakses bilik suara digital.
        </p>
      </div>
    </div>

    {#if form?.error}
      <AlertBanner type="error" title="Gagal Menyimpan" message={form.error} />
    {/if}

    <!-- Form -->
    <div class="rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-6 sm:p-8 shadow-sm">
      <form
        method="POST"
        use:enhance={() => {
          isSubmitting = true;
          return async ({ update }) => {
            await update();
            isSubmitting = false;
          };
        }}
        class="space-y-4"
      >
        <FormGroup label="Password Saat Ini" id="oldPassword">
          <Input
            id="oldPassword"
            name="oldPassword"
            type="password"
            placeholder="Password default yang Anda terima"
            bind:value={oldPassword}
            leadingIcon="key"
          />
        </FormGroup>

        <FormGroup label="Password Baru" id="newPassword" required hint="Min. 6 karakter">
          <Input
            id="newPassword"
            name="newPassword"
            type="password"
            placeholder="Buat password baru yang aman"
            bind:value={newPassword}
            leadingIcon="lock"
            required
          />
        </FormGroup>

        <FormGroup label="Konfirmasi Password Baru" id="confirmPassword" required>
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            placeholder="Ulangi password baru Anda"
            bind:value={confirmPassword}
            leadingIcon="lock_clock"
            required
          />
        </FormGroup>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={isSubmitting}
          class="w-full gap-2 mt-2 shadow-sm font-semibold"
        >
          <Icon name="check" size="sm" />
          <span>Simpan & Lanjutkan ke Dashboard</span>
        </Button>
      </form>
    </div>
  </div>
</div>
