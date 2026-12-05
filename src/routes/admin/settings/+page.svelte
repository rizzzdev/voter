<script lang="ts">
  import type { PageServerData, ActionData } from "./$types";
  import { Button, Input, FormGroup, AlertBanner, Icon, PageHeader, Badge } from "$lib/components";
  import { WA_BLAST_PLACEHOLDERS } from "$lib/modules";
  import { enhance } from "$app/forms";

  interface Props {
    data: PageServerData;
    form?: ActionData;
  }

  const { data, form }: Props = $props();

  let isSubmitting = $state(false);
  let fonnteToken = $state("");
  // svelte-ignore state_referenced_locally
  let defaultTemplate = $state(data.defaultTemplate || "");

  const statusMeta = {
    connected: { variant: "emerald" as const, label: "Aktif & Terhubung" },
    disconnected: { variant: "amber" as const, label: "Token Valid, WhatsApp Terputus" },
    invalid: { variant: "rose" as const, label: "Token Tidak Valid" },
    not_configured: { variant: "stone" as const, label: "Belum Diatur" },
  };
</script>

<svelte:head>
  <title>Pengaturan WA Blast — Voter</title>
</svelte:head>

<div class="p-6 sm:p-8 space-y-6">
  <PageHeader
    title="Pengaturan WA Blast"
    subtitle="Kredensial Fonnte dan redaksi default berlaku untuk seluruh pemilihan. Tiap pemilihan bisa menimpa redaksinya sendiri di halaman DPT."
  />

  {#if form?.message}
    <AlertBanner type="success" title="Berhasil" message={form.message} />
  {:else if form?.error}
    <AlertBanner type="error" title="Gagal" message={form.error} />
  {/if}

  <div class="rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-6 sm:p-8 shadow-2xs max-w-2xl space-y-6">
    <form
      method="POST"
      action="?/saveSetting"
      use:enhance={() => {
        isSubmitting = true;
        return async ({ update, result }) => {
          // reset: false — default enhance behavior me-reset elemen <form> native setelah sukses,
          // yang menghapus tampilan <textarea> redaksi walau state Svelte-nya tetap terisi (baru
          // muncul lagi setelah refresh). Redaksi dipertahankan; fonnteToken tetap sengaja
          // dikosongkan lagi demi keamanan (key mentah tidak perlu terlihat lagi setelah tersimpan).
          await update({ reset: false });
          if (result.type === "success") fonnteToken = "";
          isSubmitting = false;
        };
      }}
      class="space-y-5"
    >
      <FormGroup
        label="Fonnte API Key"
        id="fonnteToken"
        required={!data.isConfigured}
        hint={data.isConfigured
          ? "Sudah diatur & terenkripsi di database — kosongkan untuk tetap memakai key yang sekarang, isi untuk menggantinya"
          : "Ambil dari halaman device di akun Fonnte Anda"}
      >
        <div class="flex items-center gap-2 mb-2">
          <Badge variant={statusMeta[data.deviceStatus].variant} dot>
            {statusMeta[data.deviceStatus].label}
          </Badge>
        </div>
        <Input
          id="fonnteToken"
          name="fonnteToken"
          type="text"
          placeholder={data.isConfigured ? "•••••••••• (tersimpan)" : "Contoh: aBcD1234efGh"}
          bind:value={fonnteToken}
        />
      </FormGroup>

      <FormGroup
        label="Redaksi Global (Default)"
        id="defaultTemplate"
        hint="Dipakai untuk pemilihan yang belum punya redaksi sendiri — bisa ditimpa per pemilihan di halaman DPT"
      >
        <textarea
          id="defaultTemplate"
          name="defaultTemplate"
          rows="5"
          placeholder="Halo {'{nama}'}, Anda terdaftar sebagai pemilih pada {'{election}'}..."
          bind:value={defaultTemplate}
          class="w-full rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark p-3 text-xs text-ink dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-maroon-800/20 focus:border-maroon-800"
        ></textarea>
      </FormGroup>

      <div class="rounded-xl border border-stone-200 dark:border-dark-border bg-cream-50 dark:bg-surface-dark p-4 text-3xs text-stone-600 dark:text-stone-300 space-y-1.5">
        <p class="font-semibold text-ink dark:text-stone-100 flex items-center gap-1.5">
          <Icon name="info" size="sm" class="text-maroon-800 dark:text-maroon-400" />
          <span>Placeholder yang bisa dipakai:</span>
        </p>
        <ul class="space-y-0.5">
          {#each WA_BLAST_PLACEHOLDERS as placeholder}
            <li>
              <code class="font-mono bg-white dark:bg-stone-900 px-1 py-0.5 rounded border border-sand-border dark:border-dark-border">{placeholder.key}</code>
              — {placeholder.description}
            </li>
          {/each}
        </ul>
      </div>

      <div class="flex items-center justify-end pt-3 border-t border-cream-100 dark:border-dark-border">
        <Button
          type="submit"
          variant="primary"
          size="md"
          loading={isSubmitting}
          class="gap-1.5 shadow-sm font-semibold"
        >
          <Icon name="check" size="sm" />
          <span>Simpan Pengaturan</span>
        </Button>
      </div>
    </form>
  </div>
</div>
