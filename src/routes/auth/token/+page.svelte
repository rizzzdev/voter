<script lang="ts">
  import type { PageServerData, ActionData } from "./$types";
  import { Button, Input, Icon, FormGroup, AlertBanner } from "$lib/components";
  import { enhance } from "$app/forms";

  interface Props {
    data: PageServerData;
    form?: ActionData;
  }

  const { data, form }: Props = $props();

  let isSubmitting = $state(false);
  let token = $state("");

  const errorMessage = $derived(form?.error || data.error);
</script>

<svelte:head>
  <title>Masuk dengan Token — Voter</title>
</svelte:head>

<div
  class="min-h-screen-auth flex flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8"
>
  <div class="w-full max-w-md space-y-6">
    <!-- Header -->
    <div class="text-center space-y-2">
      <div
        class="w-12 h-12 rounded-2xl bg-maroon-800 text-white flex items-center justify-center mx-auto shadow-sm"
      >
        <Icon name="confirmation_number" size="lg" />
      </div>
      <h2
        class="text-2xl font-bold text-ink dark:text-stone-100 tracking-tight"
      >
        Masuk ke Bilik Suara
      </h2>
      <p class="text-xs text-stone-500 dark:text-stone-400">
        Masukkan token memilih yang telah dibagikan oleh panitia pemilihan.
      </p>
    </div>

    <!-- Error Banner -->
    {#if errorMessage}
      <AlertBanner type="error" title="Gagal Masuk" message={errorMessage} />
    {/if}

    <!-- Main Token Form -->
    <div
      class="rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-6 sm:p-8 shadow-sm"
    >
      <form
        method="POST"
        action="?/loginWithToken"
        use:enhance={() => {
          isSubmitting = true;
          return async ({ update }) => {
            await update();
            isSubmitting = false;
          };
        }}
        class="space-y-4"
      >
        <FormGroup label="Token Memilih" id="token" required>
          <Input
            id="token"
            name="token"
            type="text"
            inputmode="numeric"
            placeholder="Contoh: 482193"
            bind:value={token}
            leadingIcon="confirmation_number"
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
          <Icon name="how_to_vote" size="sm" />
          <span>Masuk & Mulai Memilih</span>
        </Button>
      </form>
    </div>

    <!-- Help Notice -->
    <p class="text-center text-3xs text-stone-400">
      Token hanya berlaku satu kali. Lupa atau kehilangan token? Hubungi panitia di lokasi.
    </p>
  </div>
</div>
