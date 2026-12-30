<script lang="ts">
  import { Modal, Button, Icon, Badge } from '../atoms';
  import type { PublicCandidate } from '$lib/modules';
  import { enhance } from '$app/forms';

  interface Props {
    open: boolean;
    candidate: PublicCandidate | null;
    electionId: string;
    onclose: () => void;
    // false untuk halaman yang sengaja mengelola transisi setelah sukses sendiri (mis. toast
    // lalu redirect) — invalidateAll default (true) akan re-run load() dan bisa membatalkan itu.
    invalidateOnSuccess?: boolean;
  }

  let { open = $bindable(false), candidate, electionId, onclose, invalidateOnSuccess = true }: Props = $props();

  let isSubmitting = $state(false);

  const isLandscape = $derived(
    candidate?.bannerOrientation === 'landscape' ||
    (!candidate?.bannerOrientation && (candidate?.candidateType === 'PAIRED' || Boolean(candidate?.viceName)))
  );

  const isPaired = $derived(
    candidate?.candidateType === 'PAIRED' || Boolean(candidate?.viceName)
  );
</script>

<Modal bind:open title="Konfirmasi Pilihan Suara Anda" size="md" {onclose}>
  {#if candidate}
    <div class="flex flex-col items-center text-center gap-4 py-2">
      <!-- Photo and Number Badge (Dynamic Orientation: Landscape vs Portrait) -->
      <div class="relative">
        <div
          class="rounded-2xl overflow-hidden border-2 border-maroon-800 dark:border-maroon-400 shadow-md bg-cream-200 dark:bg-surface-dark transition-all duration-200 {isLandscape
            ? 'w-64 sm:w-80 aspect-video'
            : 'w-36 sm:w-40 h-48 sm:h-52'}"
        >
          {#if candidate.photoUrl}
            <img
              src={candidate.photoUrl}
              alt={candidate.name}
              class="w-full h-full object-cover object-center"
            />
          {:else}
            <div class="w-full h-full flex flex-col items-center justify-center text-stone-400 gap-1.5 p-4">
              <Icon name={isPaired ? 'groups' : 'person'} size="xl" />
              <span class="text-3xs uppercase tracking-wider font-semibold text-stone-500">Foto Kandidat</span>
            </div>
          {/if}
        </div>
        <div class="absolute -top-2.5 -right-2.5 w-9 h-9 rounded-full bg-maroon-800 dark:bg-maroon-400 text-white flex items-center justify-center font-black text-sm shadow-md">
          0{candidate.candidateNumber}
        </div>
      </div>

      <!-- Candidate Info -->
      <div class="space-y-1">
        <Badge variant="maroon" size="sm" class="mb-1 font-bold">
          Pilihan Kandidat Nomor 0{candidate.candidateNumber}
        </Badge>
        <h4 class="text-lg font-extrabold text-ink dark:text-stone-100 tracking-tight">
          {candidate.name}
        </h4>
        {#if candidate.viceName}
          <p class="text-xs text-stone-600 dark:text-stone-300 font-semibold">
            & {candidate.viceName}
          </p>
        {/if}
      </div>

      <!-- Secret Ballot Notice -->
      <div class="p-3.5 rounded-xl bg-cream-50 dark:bg-surface-dark border border-sand-border dark:border-dark-border-subtle text-xs text-stone-600 dark:text-stone-300 text-left space-y-1.5 w-full">
        <div class="flex items-center gap-1.5 font-semibold text-maroon-800 dark:text-maroon-400">
          <Icon name="verified_user" size="sm" />
          <span>Jaminan Kerahasiaan Suara:</span>
        </div>
        <p class="leading-relaxed text-3xs">
          Suara Anda dienkripsi secara anonim dan tidak dapat ditautkan dengan identitas akun Anda oleh siapa pun. Pilihan tidak dapat diubah setelah tombol konfirmasi ditekan.
        </p>
      </div>

      <!-- Form Action with use:enhance and isSubmitting protection -->
      <form
        method="POST"
        action="?/castVote"
        use:enhance={() => {
          isSubmitting = true;
          return async ({ update }) => {
            await update({ invalidateAll: invalidateOnSuccess });
            isSubmitting = false;
            open = false;
          };
        }}
        class="w-full flex items-center justify-end gap-3 mt-2"
      >
        <input type="hidden" name="candidateId" value={candidate.id} />
        <input type="hidden" name="electionId" value={electionId} />

        <Button
          type="button"
          variant="secondary"
          size="md"
          disabled={isSubmitting}
          onclick={onclose}
        >
          Batal
        </Button>

        <Button
          type="submit"
          variant="primary"
          size="md"
          loading={isSubmitting}
          class="gap-1.5 shadow-sm"
        >
          <Icon name="check_circle" size="sm" />
          <span>Ya, Pilih Kandidat Ini</span>
        </Button>
      </form>
    </div>
  {/if}
</Modal>
