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
  let username = $state("");
  let password = $state("");
</script>

<svelte:head>
  <title>Masuk Akun — Voter</title>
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
        <Icon name="how_to_vote" size="lg" />
      </div>
      <h2
        class="text-2xl font-bold text-ink dark:text-stone-100 tracking-tight"
      >
        Masuk ke Bilik Suara
      </h2>
      <p class="text-xs text-stone-500 dark:text-stone-400">
        Gunakan kredensial yang telah dibagikan oleh panitia pemilihan.
      </p>
    </div>

    <!-- Error Banner -->
    {#if form?.error}
      <AlertBanner type="error" title="Gagal Masuk" message={form.error} />
    {/if}

    <!-- Main Login Form -->
    <div
      class="rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-6 sm:p-8 shadow-sm"
    >
      <form
        method="POST"
        action="?/login"
        use:enhance={() => {
          isSubmitting = true;
          return async ({ update }) => {
            await update();
            isSubmitting = false;
          };
        }}
        class="space-y-4"
      >
        <FormGroup label="Username" id="username" required>
          <Input
            id="username"
            name="username"
            type="text"
            placeholder="your_username"
            bind:value={username}
            leadingIcon="person"
            required
          />
        </FormGroup>

        <FormGroup label="Password" id="password" required>
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="********"
            bind:value={password}
            leadingIcon="lock"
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
          <Icon name="login" size="sm" />
          <span>Masuk ke Akun</span>
        </Button>
      </form>
    </div>

    <!-- Help Notice -->
    <p class="text-center text-3xs text-stone-400">
      Lupa password atau akun belum terdaftar? Hubungi admin / panitia.
    </p>
  </div>
</div>
