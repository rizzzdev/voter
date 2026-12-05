<script lang="ts">
  import type { PageServerData, ActionData } from './$types';
  import { Button, Badge, Icon, AlertBanner, PageHeader, Modal, Input } from '$lib/components';
  import { enhance } from '$app/forms';
  import { invalidateAll } from '$app/navigation';

  interface Props {
    data: PageServerData;
    form?: ActionData;
  }

  const { data, form }: Props = $props();

  let isStarting = $state(false);
  let isStopping = $state(false);
  let isDrawing = $state(false);

  let durationMinutes = $state(3);
  let durationSecondsPart = $state(0);
  const durationSecondsTotal = $derived(Math.max(0, durationMinutes) * 60 + Math.max(0, durationSecondsPart));

  let audioEl: HTMLAudioElement;

  function unlockAudio() {
    try {
      audioEl?.play().then(() => audioEl?.pause());
      if (audioEl) audioEl.currentTime = 0;
    } catch {
      // Autoplay ditolak browser sebelum interaksi — cukup diabaikan, alarm tetap dicoba saat waktu habis
    }
  }

  function formatMs(ms: number): string {
    const totalSeconds = Math.ceil(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  // Countdown lokal dihitung dari startedAt milik server (bukan disimpan di client) — reload-proof.
  // svelte-ignore state_referenced_locally
  let displayRemainingMs = $state(data.timer.remainingMs);

  $effect(() => {
    if (data.timer.status !== 'RUNNING' || data.timer.startedAt === null) {
      displayRemainingMs = data.timer.remainingMs;
      return;
    }

    const startedAt = data.timer.startedAt;
    const durationMs = data.timer.durationMs;

    function tick() {
      displayRemainingMs = Math.max(0, durationMs - (Date.now() - startedAt));
    }

    tick();
    const tickId = setInterval(tick, 250);
    return () => clearInterval(tickId);
  });

  // Resync ke server tiap 5 detik selagi RUNNING — menangkap event stop dari jendela/admin lain
  $effect(() => {
    if (data.timer.status !== 'RUNNING') return;
    const syncId = setInterval(() => invalidateAll(), 5000);
    return () => clearInterval(syncId);
  });

  const isExpiredDisplay = $derived(data.timer.status === 'RUNNING' && displayRemainingMs <= 0);
  // Mulai/Hentikan harus eksklusif — walau timer sudah habis waktunya (isExpiredDisplay), statusnya
  // tetap RUNNING sampai admin klik "Hentikan", jadi cuma tombol Hentikan yang boleh muncul saat itu.
  const canStart = $derived(data.timer.status !== 'RUNNING');
  const canStop = $derived(data.timer.status === 'RUNNING');

  // Alarm terus berputar (loop) begitu waktu habis, dan cuma berhenti kalau admin klik "Hentikan
  // Timer" (status keluar dari RUNNING). Ini juga berarti alarm bisa "melanjutkan diri" walau
  // halaman di-reload selama status masih RUNNING+habis & belum pernah distop — disengaja, sesuai
  // permintaan: alarm menandakan kondisi "belum diakui/dihentikan", bukan cuma notifikasi sekali.
  // Efek ini hanya bergantung pada `isExpiredDisplay` (boolean), jadi tidak restart tiap poll 5 detik.
  $effect(() => {
    if (isExpiredDisplay) {
      if (audioEl && audioEl.paused) {
        audioEl.currentTime = 0;
        audioEl.play().catch(() => {});
      }
    } else {
      audioEl?.pause();
      if (audioEl) audioEl.currentTime = 0;
    }
  });

  const availableCategories = $derived(data.categories.filter((c) => c.remainingQuestions > 0));

  let selectedCategoryId = $state('');
  $effect(() => {
    if (!selectedCategoryId && availableCategories.length > 0) selectedCategoryId = availableCategories[0].id;
  });

  // --- Efek reveal dramatis: scramble teks sesaat sebelum menetap ke pertanyaan asli ---
  const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ?!#%&';
  let showDrawnModal = $state(false);
  let revealedText = $state('');
  let isRevealing = $state(false);

  // Durasi reveal sengaja diperpanjang (6 detik) dan pakai ease-out kubik supaya terasa seperti
  // "mengunci" huruf demi huruf makin lambat mendekati akhir — bukan sekadar linear cepat.
  // Catatan: ini murni animasi tampilan. Pertanyaan yang benar-benar terpilih sudah ditentukan
  // duluan oleh server (ORDER BY RANDOM() ... FOR UPDATE SKIP LOCKED di PrismaDebateQuestionAdapter,
  // atau pemilihan indeks acak seragam di adapter in-memory) — setiap pertanyaan yang belum dipakai
  // punya peluang yang sama untuk terpilih, terlepas dari animasi ini.
  function startReveal(finalText: string) {
    isRevealing = true;
    revealedText = '';
    const durationMs = 6000;
    const startTime = performance.now();

    function step(now: number) {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const revealCount = Math.floor(eased * finalText.length);

      revealedText = finalText
        .split('')
        .map((ch, i) => (ch === ' ' || i < revealCount ? ch : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]))
        .join('');

      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        revealedText = finalText;
        isRevealing = false;
      }
    }

    requestAnimationFrame(step);
  }

  // `form` hanya berisi hasil action TERAKHIR yang di-submit — kalau disimpan langsung, pertanyaan
  // yang sudah terpilih akan "hilang" begitu admin submit action lain (mis. mulai/hentikan timer)
  // karena action itu me-return `{ success: true }` tanpa `drawnQuestion`. Jadi disalin ke state
  // lokal yang persist sampai ada draw baru atau dibatalkan lewat unmarkUsed.
  let lastDrawnQuestion = $state<{ id: string; text: string } | null>(null);

  $effect(() => {
    if (form?.drawnQuestion) {
      lastDrawnQuestion = form.drawnQuestion;
      showDrawnModal = true;
      startReveal(form.drawnQuestion.text);
    }
  });

  // --- Mode Layar Penuh: tampilan timer + pertanyaan tanpa sidebar, untuk proyektor/layar audiens ---
  let isFullscreen = $state(false);
  let fullscreenEl: HTMLDivElement | undefined = $state();

  function enterFullscreen() {
    isFullscreen = true;
    requestAnimationFrame(() => {
      fullscreenEl?.requestFullscreen?.().catch(() => {});
    });
  }

  function exitFullscreen() {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    isFullscreen = false;
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape' && isFullscreen) exitFullscreen();
  }

  // Sinkronkan state kalau user keluar fullscreen browser lewat Esc/UI browser (bukan tombol kita)
  $effect(() => {
    function handleFullscreenChange() {
      if (!document.fullscreenElement) isFullscreen = false;
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  });
</script>

<svelte:head>
  <title>Ruang Kontrol Debat: {data.election.title} — Voter</title>
</svelte:head>

<svelte:window onkeydown={handleKeydown} />

<audio bind:this={audioEl} src="/sounds/timer-end.wav" preload="auto" loop></audio>

{#if !isFullscreen}
<div class="p-6 sm:p-8 space-y-6">
  <PageHeader
    title="Ruang Kontrol Debat"
    subtitle={data.election.title}
    backHref="/admin/elections"
    backLabel="Kembali ke Manajemen Pemilihan"
  >
    {#snippet actions()}
      <button
        type="button"
        onclick={enterFullscreen}
        class="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-cream-50 dark:hover:bg-dark-border transition-colors"
      >
        <Icon name="fullscreen" size="sm" />
        <span>Layar Penuh</span>
      </button>
      <a
        href="/admin/elections/{data.election.id}/debate-questions"
        class="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-cream-50 dark:hover:bg-dark-border transition-colors"
      >
        <Icon name="quiz" size="sm" />
        <span>Kelola Bank Pertanyaan</span>
      </a>
    {/snippet}
  </PageHeader>

  {#if form?.error}
    <AlertBanner type="error" title="Gagal" message={form.error} />
  {/if}

  {@render debateContent()}
</div>
{/if}

{#snippet debateContent()}
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
    <!-- Panel Timer -->
    <div class="rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-6 shadow-2xs space-y-5">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-bold text-ink dark:text-stone-100">Timer Debat Terbuka</h3>
        {#if data.timer.status === 'RUNNING'}
          <Badge variant={isExpiredDisplay ? 'maroon' : 'emerald'} size="xs" dot>
            {isExpiredDisplay ? 'Waktu Habis' : 'Berjalan'}
          </Badge>
        {:else if data.timer.status === 'STOPPED'}
          <Badge variant="stone" size="xs" dot>Dihentikan</Badge>
        {:else}
          <Badge variant="stone" size="xs" dot>Belum Dimulai</Badge>
        {/if}
      </div>

      <div class="flex items-center justify-center py-6">
        <span
          class="text-6xl font-mono font-extrabold tabular-nums {isExpiredDisplay
            ? 'text-rose-600 dark:text-rose-400 animate-pulse'
            : data.timer.status === 'RUNNING'
              ? 'text-maroon-800 dark:text-maroon-400'
              : 'text-stone-400 dark:text-stone-500'}"
        >
          {formatMs(displayRemainingMs)}
        </span>
      </div>

      {#if canStart}
        <form
          method="POST"
          action="?/startTimer"
          use:enhance={() => {
            isStarting = true;
            return async ({ update }) => {
              await update();
              isStarting = false;
            };
          }}
          class="space-y-3"
        >
          <input type="hidden" name="durationSeconds" value={durationSecondsTotal} />
          <div class="flex items-end gap-3">
            <div class="flex-1">
              <label for="duration-minutes" class="block text-3xs font-semibold text-stone-500 dark:text-stone-400 mb-1">Menit</label>
              <Input id="duration-minutes" type="number" bind:value={durationMinutes} />
            </div>
            <div class="flex-1">
              <label for="duration-seconds" class="block text-3xs font-semibold text-stone-500 dark:text-stone-400 mb-1">Detik</label>
              <Input id="duration-seconds" type="number" bind:value={durationSecondsPart} />
            </div>
            <Button
              type="submit"
              variant="primary"
              size="md"
              loading={isStarting}
              disabled={durationSecondsTotal <= 0}
              onclick={unlockAudio}
              class="gap-1.5 font-semibold shrink-0"
            >
              <Icon name="play_arrow" size="sm" />
              <span>Mulai</span>
            </Button>
          </div>
        </form>
      {/if}

      {#if canStop}
        <form
          method="POST"
          action="?/stopTimer"
          use:enhance={() => {
            isStopping = true;
            return async ({ update }) => {
              await update();
              isStopping = false;
            };
          }}
        >
          <Button type="submit" variant="secondary" size="md" loading={isStopping} class="w-full gap-1.5 font-semibold">
            <Icon name="stop" size="sm" />
            <span>Hentikan Timer</span>
          </Button>
        </form>
      {/if}

      <p class="text-3xs text-stone-400 dark:text-stone-500">
        Timer tidak akan reset walau halaman di-reload — hanya berhenti jika waktu benar-benar habis atau dihentikan manual.
        Saat waktu habis, alarm akan terus berbunyi berulang sampai tombol "Hentikan Timer" diklik.
        Pastikan sudah klik tombol "Mulai" di halaman ini agar bunyi alarm bisa aktif otomatis.
      </p>
    </div>

    <!-- Panel Draw Pertanyaan -->
    <div class="rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-6 shadow-2xs space-y-5">
      <h3 class="text-sm font-bold text-ink dark:text-stone-100">Acak Pertanyaan Debat</h3>

      {#if data.categories.length === 0}
        <p class="text-xs text-stone-400">
          Belum ada kategori pertanyaan. <a href="/admin/elections/{data.election.id}/debate-questions" class="text-maroon-800 dark:text-maroon-400 font-semibold underline">Kelola bank pertanyaan</a> terlebih dahulu.
        </p>
      {:else}
        <form
          method="POST"
          action="?/draw"
          use:enhance={() => {
            isDrawing = true;
            return async ({ update }) => {
              await update();
              isDrawing = false;
            };
          }}
          class="space-y-3"
        >
          <input type="hidden" name="categoryId" value={selectedCategoryId} />
          <div class="grid grid-cols-2 gap-2">
            {#each data.categories as category (category.id)}
              {@const isExhausted = category.remainingQuestions === 0}
              <button
                type="button"
                disabled={isExhausted}
                onclick={() => (selectedCategoryId = category.id)}
                class="text-left p-3 rounded-xl border-2 transition-all {isExhausted
                  ? 'cursor-not-allowed opacity-50 border-dashed border-sand-border dark:border-dark-border bg-cream-50/60 dark:bg-surface-dark/40'
                  : selectedCategoryId === category.id
                    ? 'cursor-pointer border-maroon-800 dark:border-maroon-400 bg-maroon-50 dark:bg-maroon-950/30 shadow-sm'
                    : 'cursor-pointer border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark hover:border-maroon-300 dark:hover:border-maroon-700'}"
              >
                <div class="flex items-center justify-between gap-1">
                  <p class="text-xs font-bold text-ink dark:text-stone-100 truncate">{category.name}</p>
                  {#if isExhausted}
                    <Badge variant="maroon" size="xs" class="shrink-0">Habis</Badge>
                  {:else if selectedCategoryId === category.id}
                    <Icon name="check_circle" size="xs" class="text-maroon-800 dark:text-maroon-400 shrink-0" />
                  {/if}
                </div>
                <p class="text-3xs text-stone-500 dark:text-stone-400 mt-1">{category.remainingQuestions} pertanyaan tersisa</p>
              </button>
            {/each}
          </div>
          <Button type="submit" variant="primary" size="md" loading={isDrawing} disabled={!selectedCategoryId} class="w-full gap-1.5 font-semibold">
            <Icon name="casino" size="sm" />
            <span>Acak Pertanyaan</span>
          </Button>
        </form>
      {/if}

      {#if lastDrawnQuestion}
        <div class="rounded-xl border border-maroon-800/20 bg-cream-50 dark:bg-surface-dark p-4 space-y-3">
          <p class="text-3xs font-semibold text-maroon-800 dark:text-maroon-400 uppercase tracking-wide">Pertanyaan Terpilih</p>
          <p class="text-sm font-medium text-ink dark:text-stone-100">{lastDrawnQuestion.text}</p>
          <form
            method="POST"
            action="?/unmarkUsed"
            use:enhance={() => {
              return async ({ update }) => {
                await update();
                lastDrawnQuestion = null;
              };
            }}
          >
            <input type="hidden" name="questionId" value={lastDrawnQuestion.id} />
            <button type="submit" class="text-3xs font-semibold text-stone-500 dark:text-stone-400 hover:text-amber-600 dark:hover:text-amber-400 underline cursor-pointer">
              Salah pencet? Batalkan status pemakaian
            </button>
          </form>
        </div>
      {/if}
    </div>
  </div>
{/snippet}

<!-- Modal Reveal Dramatis: pertanyaan hasil acak -->
<Modal bind:open={showDrawnModal} title="" size="md" onclose={() => (showDrawnModal = false)}>
  <div class="flex flex-col items-center text-center py-4 space-y-5">
    <div class="reveal-icon-wrap {isRevealing ? 'is-spinning' : 'is-settled'}">
      <Icon name="casino" size="lg" class="text-maroon-800 dark:text-maroon-400" />
    </div>

    <p class="text-3xs font-bold text-maroon-800 dark:text-maroon-400 uppercase tracking-[0.2em]">
      {isRevealing ? 'Mengacak Pertanyaan...' : 'Pertanyaan Terpilih!'}
    </p>

    <p class="reveal-text text-lg font-bold text-ink dark:text-stone-100 leading-snug px-2 {isRevealing ? '' : 'is-settled'}">
      {revealedText}
    </p>

    {#if !isRevealing && lastDrawnQuestion}
      <form
        method="POST"
        action="?/unmarkUsed"
        use:enhance={() => {
          return async ({ update }) => {
            await update();
            lastDrawnQuestion = null;
          };
        }}
      >
        <input type="hidden" name="questionId" value={lastDrawnQuestion.id} />
        <button type="submit" class="text-3xs font-semibold text-stone-500 dark:text-stone-400 hover:text-amber-600 dark:hover:text-amber-400 underline cursor-pointer">
          Salah pencet? Batalkan status pemakaian
        </button>
      </form>
    {/if}
  </div>

  {#snippet footer()}
    <Button variant="secondary" size="sm" onclick={() => (showDrawnModal = false)}>Tutup</Button>
  {/snippet}
</Modal>

<!-- Mode Layar Penuh: hanya timer + pertanyaan terpilih. Acak pertanyaan & atur durasi dilakukan
     di halaman normal sebelum masuk layar penuh — di sini admin cuma mulai/hentikan timer. -->
{#if isFullscreen}
  <div
    bind:this={fullscreenEl}
    class="fixed inset-0 z-100 overflow-y-auto bg-cream-50 dark:bg-canvas-dark p-6 sm:p-8 flex flex-col"
  >
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-xl sm:text-2xl font-extrabold text-ink dark:text-stone-100 tracking-tight">Ruang Kontrol Debat</h1>
        <p class="text-xs sm:text-sm text-stone-600 dark:text-stone-300">{data.election.title}</p>
      </div>
      <button
        type="button"
        onclick={exitFullscreen}
        class="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-cream-50 dark:hover:bg-dark-border transition-colors"
      >
        <Icon name="fullscreen_exit" size="sm" />
        <span>Keluar Layar Penuh</span>
      </button>
    </div>

    {#if form?.error}
      <div class="mt-4">
        <AlertBanner type="error" title="Gagal" message={form.error} />
      </div>
    {/if}

    <div class="flex-1 flex flex-col items-center justify-center gap-8 py-8">
      <div class="flex flex-col items-center gap-4">
        {#if data.timer.status === 'RUNNING'}
          <Badge variant={isExpiredDisplay ? 'maroon' : 'emerald'} size="sm" dot>
            {isExpiredDisplay ? 'Waktu Habis' : 'Berjalan'}
          </Badge>
        {:else if data.timer.status === 'STOPPED'}
          <Badge variant="stone" size="sm" dot>Dihentikan</Badge>
        {:else}
          <Badge variant="stone" size="sm" dot>Belum Dimulai</Badge>
        {/if}

        <span
          class="font-mono font-extrabold tabular-nums leading-none text-[20vw] sm:text-[13rem] {isExpiredDisplay
            ? 'text-rose-600 dark:text-rose-400 animate-pulse'
            : data.timer.status === 'RUNNING'
              ? 'text-maroon-800 dark:text-maroon-400'
              : 'text-stone-400 dark:text-stone-500'}"
        >
          {formatMs(displayRemainingMs)}
        </span>

        {#if canStart}
          <form
            method="POST"
            action="?/startTimer"
            use:enhance={() => {
              isStarting = true;
              return async ({ update }) => {
                await update();
                isStarting = false;
              };
            }}
          >
            <input type="hidden" name="durationSeconds" value={durationSecondsTotal} />
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={isStarting}
              disabled={durationSecondsTotal <= 0}
              onclick={unlockAudio}
              class="gap-2 font-semibold"
            >
              <Icon name="play_arrow" size="sm" />
              <span>Mulai Timer</span>
            </Button>
          </form>
        {/if}

        {#if canStop}
          <form
            method="POST"
            action="?/stopTimer"
            use:enhance={() => {
              isStopping = true;
              return async ({ update }) => {
                await update();
                isStopping = false;
              };
            }}
          >
            <Button type="submit" variant="secondary" size="lg" loading={isStopping} class="gap-2 font-semibold">
              <Icon name="stop" size="sm" />
              <span>Hentikan Timer</span>
            </Button>
          </form>
        {/if}
      </div>

      {#if lastDrawnQuestion}
        <div class="max-w-4xl text-center space-y-2 px-4">
          <p class="text-3xs font-semibold text-maroon-800 dark:text-maroon-400 uppercase tracking-[0.2em]">Pertanyaan Terpilih</p>
          <p class="text-xl sm:text-3xl font-bold text-ink dark:text-stone-100 leading-snug">{lastDrawnQuestion.text}</p>
        </div>
      {:else}
        <p class="text-sm text-stone-400 dark:text-stone-500">Belum ada pertanyaan terpilih. Acak pertanyaan dari halaman normal terlebih dahulu.</p>
      {/if}
    </div>
  </div>
{/if}

<style>
  .reveal-icon-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 3.5rem;
    height: 3.5rem;
    border-radius: 9999px;
    background: color-mix(in oklch, var(--color-maroon-800, #7a1f2b) 12%, transparent);
  }

  .reveal-icon-wrap.is-spinning {
    animation: reveal-spin 0.5s linear infinite;
  }

  .reveal-icon-wrap.is-settled {
    animation: reveal-pop 0.4s ease-out;
  }

  .reveal-text {
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    transition: font-family 0.2s ease-out;
  }

  .reveal-text.is-settled {
    font-family: inherit;
    animation: reveal-settle 0.35s ease-out;
  }

  @keyframes reveal-spin {
    from {
      transform: rotate(0deg) scale(1);
    }
    50% {
      transform: rotate(180deg) scale(1.15);
    }
    to {
      transform: rotate(360deg) scale(1);
    }
  }

  @keyframes reveal-pop {
    0% {
      transform: scale(0.7);
    }
    60% {
      transform: scale(1.15);
    }
    100% {
      transform: scale(1);
    }
  }

  @keyframes reveal-settle {
    0% {
      transform: scale(0.92);
      opacity: 0.4;
    }
    100% {
      transform: scale(1);
      opacity: 1;
    }
  }
</style>
