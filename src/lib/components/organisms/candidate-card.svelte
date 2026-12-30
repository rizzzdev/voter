<script lang="ts">
  import type { Snippet } from 'svelte';
  import { Badge, Icon, Button, Modal } from '../atoms';
  import type { PublicCandidate } from '$lib/modules';

  interface Props {
    candidate: PublicCandidate;
    voteCount?: number;
    votePercentage?: number;
    showVotes?: boolean;
    /** Tombol + modal manifesto (visi, misi, program kerja) — hanya diaktifkan di halaman admin kandidat. */
    showManifesto?: boolean;
    class?: string;
    actions?: Snippet;
  }

  const {
    candidate,
    voteCount,
    votePercentage,
    showVotes = false,
    showManifesto = false,
    class: className = '',
    actions
  }: Props = $props();

  let isDetailModalOpen = $state(false);

  const isPaired = $derived(
    candidate.candidateType === 'PAIRED' || Boolean(candidate.viceName)
  );

  const isLandscape = $derived(
    candidate.bannerOrientation === 'landscape' ||
    (!candidate.bannerOrientation && (candidate.candidateType === 'PAIRED' || Boolean(candidate.viceName)))
  );

  const parsedMissions = $derived<string[]>(
    Array.isArray(candidate.mission)
      ? candidate.mission
      : candidate.mission
        ? candidate.mission.split('\n').map((entry) => entry.trim()).filter(Boolean)
        : []
  );

  const parsedPrograms = $derived<string[]>(
    Array.isArray(candidate.workPrograms)
      ? candidate.workPrograms
      : candidate.workPrograms
        ? candidate.workPrograms.split(/[\n,]+/).map((entry) => entry.trim()).filter(Boolean)
        : []
  );
</script>

<div
  class="rounded-3xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 overflow-hidden shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between h-full {className}"
>
  <div class="flex flex-col flex-1">
    <!-- Top Photo Banner: Dynamic aspect ratio matching candidate data (Landscape vs Portrait) -->
    <div
      class="relative w-full bg-cream-200 dark:bg-surface-dark overflow-hidden border-b border-sand-border dark:border-dark-border shrink-0 {isLandscape
        ? 'aspect-video'
        : 'aspect-3/4'}"
    >
      {#if candidate.photoUrl}
        <img
          src={candidate.photoUrl}
          alt={candidate.name}
          class="w-full h-full object-cover {isLandscape ? 'object-center' : 'object-top'} transition-transform duration-300 hover:scale-102"
        />
      {:else}
        <div class="w-full h-full flex flex-col items-center justify-center text-stone-400 gap-2 p-6 bg-cream-50 dark:bg-canvas-dark">
          <div class="w-14 h-14 rounded-2xl bg-cream-300 dark:bg-dark-border flex items-center justify-center text-stone-600 dark:text-stone-300">
            <Icon name={isPaired ? 'groups' : 'person'} size="lg" />
          </div>
          <span class="text-3xs uppercase tracking-wider font-semibold text-stone-500">Foto Kandidat</span>
        </div>
      {/if}

      <!-- Floating Badge over Photo Banner -->
      <div class="absolute top-3 left-3 flex items-center pointer-events-none">
        <span
          class="px-3.5 py-1.5 rounded-xl bg-maroon-800/90 backdrop-blur-xs text-white text-base font-black shadow-md tracking-wider flex items-center gap-1"
        >
          <span>0{candidate.candidateNumber}</span>
        </span>
      </div>
    </div>

    <!-- Candidate Content: Compact, Symmetric & Proportionate -->
    <div class="p-5 flex flex-col flex-1 gap-4">
      <!-- Candidate Identification & Equal Names Header -->
      <div class="flex flex-col justify-start {isPaired ? 'min-h-22' : ''}">
        {#if isPaired}
          <div class="space-y-2">
            <!-- Calon Ketua -->
            <div class="space-y-0.5">
              <span class="text-3xs font-bold uppercase tracking-wider text-maroon-800 dark:text-maroon-400">
                Calon Ketua
              </span>
              <h3 class="text-base sm:text-lg font-extrabold text-ink dark:text-stone-100 tracking-tight leading-snug truncate" title={candidate.name}>
                {candidate.name}
              </h3>
            </div>

            <!-- Calon Wakil - SAMA BESAR & SEJAJAR -->
            {#if candidate.viceName}
              <div class="pt-2 border-t border-cream-100 dark:border-dark-border space-y-0.5">
                <span class="text-3xs font-bold uppercase tracking-wider text-maroon-800 dark:text-maroon-400">
                  Calon Wakil Ketua
                </span>
                <h3 class="text-base sm:text-lg font-extrabold text-ink dark:text-stone-100 tracking-tight leading-snug truncate" title={candidate.viceName}>
                  {candidate.viceName}
                </h3>
              </div>
            {/if}
          </div>
        {:else}
          <div class="space-y-0.5">
            <span class="text-3xs font-bold uppercase tracking-wider text-maroon-800 dark:text-maroon-400">
              Calon Tunggal
            </span>
            <h3 class="text-base sm:text-lg font-extrabold text-ink dark:text-stone-100 tracking-tight leading-snug truncate" title={candidate.name}>
              {candidate.name}
            </h3>
          </div>
        {/if}
      </div>

      <!-- Tombol Eksplorasi Manifesto Paslon (Menarik, Elegan & Interaktif) -->
      {#if showManifesto}
      <button
        type="button"
        onclick={() => (isDetailModalOpen = true)}
        class="group relative w-full p-3 rounded-2xl bg-gradient-to-r from-maroon-50/90 via-cream-50 to-white dark:from-maroon-950/40 dark:via-surface-dark dark:to-stone-900 border border-maroon-200 dark:border-maroon-900/80 hover:border-maroon-800 dark:hover:border-maroon-400 shadow-2xs hover:shadow-md transition-all duration-200 flex items-center justify-between gap-3 text-left cursor-pointer overflow-hidden mt-1"
      >
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-9 h-9 rounded-xl bg-white dark:bg-maroon-950 border border-maroon-200 dark:border-maroon-900 flex items-center justify-center text-maroon-800 dark:text-maroon-400 shadow-2xs shrink-0 group-hover:scale-108 group-hover:bg-maroon-800 group-hover:text-white transition-all duration-200">
            <Icon name="menu_book" size="sm" />
          </div>
          <div class="flex flex-col min-w-0">
            <span class="text-xs font-extrabold text-ink dark:text-stone-100 group-hover:text-maroon-800 dark:group-hover:text-maroon-400 transition-colors truncate">
              Visi, Misi & Program Kerja
            </span>
            <span class="text-2xs text-stone-500 dark:text-stone-400 group-hover:text-stone-700 dark:group-hover:text-stone-300 transition-colors truncate">
              Buka manifesto lengkap calon
            </span>
          </div>
        </div>

        <div class="w-7 h-7 rounded-lg bg-white/80 dark:bg-maroon-950 border border-maroon-200/60 dark:border-maroon-900/60 flex items-center justify-center text-maroon-800 dark:text-maroon-400 shrink-0 group-hover:translate-x-1 group-hover:bg-maroon-800 group-hover:text-white transition-all duration-200 shadow-2xs">
          <Icon name="arrow_forward" size="xs" />
        </div>
      </button>
      {/if}

      <!-- Perolehan Suara (Bila diaktifkan pada halaman hasil) -->
      {#if showVotes && voteCount !== undefined}
        <div class="p-3 rounded-2xl bg-maroon-50 dark:bg-maroon-950/40 border border-maroon-200 dark:border-maroon-900 flex items-center justify-between shrink-0">
          <span class="text-xs text-stone-600 dark:text-stone-300 font-medium">Perolehan Suara:</span>
          <div class="text-right flex items-baseline gap-1">
            <span class="text-base font-black text-maroon-800 dark:text-maroon-400">{voteCount}</span>
            <span class="text-xs text-stone-500 dark:text-stone-400">Suara</span>
            {#if votePercentage !== undefined}
              <span class="text-3xs font-bold text-maroon-800 dark:text-maroon-400 bg-white dark:bg-surface-dark px-1.5 py-0.5 rounded-full border border-maroon-200 dark:border-maroon-900 ml-1">
                {votePercentage}%
              </span>
            {/if}
          </div>
        </div>
      {/if}
    </div>
  </div>

  <!-- Actions Footer Slot: Pinned firmly to the bottom -->
  {#if actions}
    <div class="p-4 border-t border-sand-border dark:border-dark-border bg-cream-50 dark:bg-surface-dark mt-auto flex items-center justify-end gap-2">
      {@render actions()}
    </div>
  {/if}
</div>

<!-- Modal Rincian Visi, Misi & Program Kerja -->
{#if showManifesto}
<Modal
  bind:open={isDetailModalOpen}
  title={`Manifesto Calon 0${candidate.candidateNumber}`}
  size="lg"
  onclose={() => (isDetailModalOpen = false)}
>
  <div class="space-y-6 py-1">
    <!-- Header Paslon Banner inside Modal -->
    <div class="flex items-center gap-4 p-4 rounded-2xl bg-cream-50 dark:bg-surface-dark border border-sand-border dark:border-dark-border">
      {#if candidate.photoUrl}
        <img
          src={candidate.photoUrl}
          alt={candidate.name}
          class="{isLandscape ? 'w-24 h-16' : 'w-16 h-20'} rounded-xl object-cover border border-sand-border dark:border-dark-border shrink-0"
        />
      {:else}
        <div class="{isLandscape ? 'w-24 h-16' : 'w-16 h-20'} rounded-xl bg-cream-200 dark:bg-dark-border flex items-center justify-center text-stone-500 shrink-0">
          <Icon name={isPaired ? 'groups' : 'person'} size="md" />
        </div>
      {/if}

      <div class="flex-1 min-w-0 space-y-1">
        <div class="flex items-center gap-2">
          <span class="px-2 py-0.5 rounded-md bg-maroon-800 text-white text-3xs font-black">
            0{candidate.candidateNumber}
          </span>
          <Badge variant={isPaired ? 'maroon' : 'stone'} size="xs">
            {isPaired ? 'Pasangan Calon' : 'Calon Tunggal'}
          </Badge>
        </div>

        <div>
          <h4 class="text-base font-bold text-ink dark:text-stone-100 truncate">
            {candidate.name}
          </h4>
          {#if candidate.viceName}
            <p class="text-xs text-stone-600 dark:text-stone-400 font-medium truncate">
              & {candidate.viceName}
            </p>
          {/if}
        </div>
      </div>
    </div>

    <!-- Visi Penuh -->
    <div class="space-y-2">
      <div class="flex items-center gap-2 text-xs font-bold text-maroon-800 dark:text-maroon-400 uppercase tracking-wider">
        <Icon name="lightbulb" size="sm" />
        <span>Visi</span>
      </div>
      <div class="p-4 rounded-2xl bg-cream-50 dark:bg-surface-dark border border-sand-border dark:border-dark-border text-sm text-stone-700 dark:text-stone-300 italic leading-relaxed">
        "{candidate.vision}"
      </div>
    </div>

    <!-- Misi Lengkap -->
    <div class="space-y-2">
      <div class="flex items-center justify-between text-xs font-bold text-maroon-800 dark:text-maroon-400 uppercase tracking-wider">
        <div class="flex items-center gap-2">
          <Icon name="checklist" size="sm" />
          <span>Misi</span>
        </div>
        <span class="text-3xs font-normal text-stone-500 lowercase">({parsedMissions.length} butir)</span>
      </div>

      {#if parsedMissions.length === 0}
        <p class="text-xs text-stone-400 italic">Belum ada rincian misi.</p>
      {:else}
        <div class="space-y-2">
          {#each parsedMissions as item, idx}
            <div class="flex items-start gap-3 p-3 rounded-xl bg-cream-50 dark:bg-surface-dark border border-sand-border dark:border-dark-border">
              <span
                class="w-5 h-5 rounded-full bg-maroon-50/60 dark:bg-maroon-950 text-maroon-800 dark:text-maroon-400 border border-maroon-200 dark:border-maroon-900 text-2xs font-bold flex items-center justify-center shrink-0 mt-0.5"
              >
                {idx + 1}
              </span>
              <span class="text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
                {item.replace(/^\d+[\.\)]\s*/, '')}
              </span>
            </div>
          {/each}
        </div>
      {/if}
    </div>

    <!-- Program Kerja Unggulan (disembunyikan total kalau kosong, tidak ada placeholder) -->
    {#if parsedPrograms.length > 0}
      <div class="space-y-2">
        <div class="flex items-center justify-between text-xs font-bold text-maroon-800 dark:text-maroon-400 uppercase tracking-wider">
          <div class="flex items-center gap-2">
            <Icon name="rocket_launch" size="sm" />
            <span>Program Kerja Unggulan</span>
          </div>
          <span class="text-3xs font-normal text-stone-500 lowercase">({parsedPrograms.length} program)</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {#each parsedPrograms as prog}
            <div class="flex items-start gap-2.5 p-3 rounded-xl bg-cream-50 dark:bg-surface-dark border border-sand-border dark:border-dark-border">
              <span class="text-maroon-800 dark:text-maroon-400 shrink-0 mt-0.5">
                <Icon name="check_circle" size="xs" />
              </span>
              <span class="text-xs font-medium text-stone-700 dark:text-stone-300 leading-relaxed">
                {prog}
              </span>
            </div>
          {/each}
        </div>
      </div>
    {/if}
  </div>

  {#snippet footer()}
    <Button
      type="button"
      variant="secondary"
      size="sm"
      onclick={() => (isDetailModalOpen = false)}
    >
      Tutup Rincian
    </Button>
  {/snippet}
</Modal>
{/if}

