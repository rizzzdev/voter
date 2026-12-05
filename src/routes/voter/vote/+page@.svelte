<script lang="ts">
  import type { PageServerData, ActionData } from './$types';
  import { Button, Icon, CandidateCard, BallotConfirmModal, AlertBanner, Footer, Modal, Toast, ParticipationCertificate } from '$lib/components';
  import type { CandidateEntity } from '$lib/modules';
  import { enhance } from '$app/forms';

  const USER_TYPE_LABEL: Record<string, string> = {
    STUDENT: 'Murid',
    TEACHER: 'Guru',
    STAFF: 'Staf Kependidikan',
    OTHER: 'Lainnya'
  };

  interface Props {
    data: PageServerData;
    form?: ActionData;
  }

  const { data, form }: Props = $props();

  let selectedCandidate: CandidateEntity | null = $state(null);
  let showConfirmModal = $state(false);
  let showCertificate = $state(false);
  let showAutoLogoutToast = $state(false);
  let logoutFormEl: HTMLFormElement | null = $state(null);

  function openConfirm(cand: CandidateEntity) {
    selectedCandidate = cand;
    showConfirmModal = true;
  }

  // Vote sukses -> tampilkan sertifikat partisipasi dulu (sesi tetap hidup, lihat catatan di
  // +page.server.ts). Voter menutup modal sendiri (tombol Tutup/X/klik luar) — begitu ditutup,
  // baru mulai hitung mundur 5 detik lalu auto-logout + redirect ke /auth/token.
  $effect(() => {
    if (form?.success) showCertificate = true;
  });

  function closeCertificate() {
    showCertificate = false;
    showAutoLogoutToast = true;
  }

  const recipientSubtitle = $derived(
    [data.userGroup || 'Tanpa Rombel', USER_TYPE_LABEL[data.userType] || data.userType].join(' • ')
  );
</script>

<svelte:head>
  <title>Bilik Suara: {data.electionTitle} — Voter</title>
</svelte:head>

<div class="p-6 sm:p-8 space-y-6">
  {#if form?.error}
    <AlertBanner type="error" title="Gagal Memilih" message={form.error} />
  {/if}

  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-sand-border dark:border-dark-border">
    <div class="space-y-1">
      <h1 class="text-2xl sm:text-3xl font-extrabold text-ink dark:text-stone-100 tracking-tight leading-tight">
        Selamat datang, {data.userName}
      </h1>
      <p class="text-sm sm:text-base font-bold text-maroon-800 dark:text-maroon-400">
        Pemilihan: {data.electionTitle}
      </p>
    </div>

    <form method="POST" action="?/logout" bind:this={logoutFormEl} use:enhance>
      <Button type="submit" variant="secondary" size="md" class="gap-1.5 font-semibold">
        <Icon name="logout" size="sm" />
        <span>Keluar</span>
      </Button>
    </form>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {#each data.candidates as cand (cand.id)}
      <CandidateCard candidate={cand}>
        {#snippet actions()}
          <Button
            variant="primary"
            size="md"
            onclick={() => openConfirm(cand)}
            disabled={Boolean(form?.success)}
            class="w-full gap-2 shadow-sm font-semibold"
          >
            <Icon name="how_to_vote" size="sm" />
            <span>Pilih Kandidat 0{cand.candidateNumber}</span>
          </Button>
        {/snippet}
      </CandidateCard>
    {/each}
  </div>
</div>

<Footer />

<!-- 2-Step Confirmation Modal -->
<BallotConfirmModal
  bind:open={showConfirmModal}
  candidate={selectedCandidate}
  electionId={data.electionId}
  onclose={() => (showConfirmModal = false)}
  invalidateOnSuccess={false}
/>

<!-- Sertifikat Partisipasi: muncul setelah vote sukses. Voter menutup modal ini sendiri
     (Tutup/X/klik di luar modal semuanya lewat onclose) — begitu ditutup, Toast di bawah mulai
     hitung mundur 5 detik lalu auto-submit form logout di atas. -->
<Modal bind:open={showCertificate} title="Piagam Tanda Partisipasi Demokrasi" size="lg" onclose={closeCertificate}>
  {#if form?.success && form.receipt}
    <ParticipationCertificate
      recipientName={data.userName}
      {recipientSubtitle}
      electionTitle={data.electionTitle}
      issuedAt={form.receipt.votedAt}
      certificateNumber={form.receipt.ballotHash}
    />
  {/if}

  {#snippet footer()}
    <Button variant="secondary" size="sm" onclick={closeCertificate}>
      Tutup
    </Button>
  {/snippet}
</Modal>

<!-- Begitu sertifikat ditutup: hitung mundur 5 detik lalu auto-logout + redirect ke /auth/token. -->
<Toast
  show={showAutoLogoutToast}
  type="info"
  title="Sesi akan berakhir"
  message="Anda akan otomatis keluar dalam 5 detik..."
  durationMs={5000}
  onclose={() => logoutFormEl?.requestSubmit()}
/>
