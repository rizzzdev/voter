<script lang="ts">
  import type { PageServerData, ActionData } from './$types';
  import {
    CandidateCard,
    Button,
    Input,
    Select,
    Modal,
    FormGroup,
    Badge,
    Icon,
    AlertBanner,
    PageHeader,
    ConfirmModal,
    ImageUpload,
    DynamicListInput
  } from '$lib/components';
  import type { SelectOption } from '$lib/components';
  import { enhance } from '$app/forms';

  interface Props {
    data: PageServerData;
    form?: ActionData;
  }

  const { data, form }: Props = $props();

  let showAddModal = $state(false);
  let isSubmitting = $state(false);

  const isPairedElection = $derived(data.election.candidateType === 'PAIRED');
  const isDraftElection = $derived(data.election.status === 'DRAFT');

  // Form states (Add)
  // svelte-ignore state_referenced_locally
  let formNumber = $state<number>(data.candidates.length + 1);
  let formOrientation = $state('landscape');
  let formName = $state('');
  let formViceName = $state('');
  let formPhotoUrl = $state('');
  let formVision = $state('');
  let formMissions = $state<string[]>(['']);
  let formWorkPrograms = $state<string[]>(['']);

  // Form states (Edit)
  let showEditModal = $state(false);
  let editId = $state('');
  let editNumber = $state<number>(1);
  let editOrientation = $state('landscape');
  let editName = $state('');
  let editViceName = $state('');
  let editPhotoUrl = $state('');
  let editVision = $state('');
  let editMissions = $state<string[]>(['']);
  let editWorkPrograms = $state<string[]>(['']);

  function parseToList(val: unknown): string[] {
    if (Array.isArray(val)) {
      const filtered = val.map(String).map((entry) => entry.trim()).filter(Boolean);
      return filtered.length > 0 ? filtered : [''];
    }
    if (typeof val === 'string') {
      const filtered = val.split('\n').map((entry) => entry.trim()).filter(Boolean);
      return filtered.length > 0 ? filtered : [''];
    }
    return [''];
  }

  function openEditModal(cand: (typeof data.candidates)[number]) {
    editId = cand.id;
    editNumber = cand.candidateNumber;
    editOrientation = cand.bannerOrientation || (isPairedElection ? 'landscape' : 'portrait');
    editName = cand.name;
    editViceName = cand.viceName || '';
    editPhotoUrl = cand.photoUrl || '';
    editVision = cand.vision || '';
    editMissions = parseToList(cand.mission);
    editWorkPrograms = parseToList(cand.workPrograms);
    showEditModal = true;
  }

  // Confirm delete candidate state
  let showDeleteConfirm = $state(false);
  let candidateToDelete = $state<any>(null);
  let deleteFormEl = $state<HTMLFormElement | null>(null);

  function promptDeleteCandidate(cand: any) {
    candidateToDelete = cand;
    showDeleteConfirm = true;
  }

  function executeDeleteCandidate() {
    if (deleteFormEl) {
      deleteFormEl.requestSubmit();
    }
    showDeleteConfirm = false;
  }

  const typeOptions: SelectOption[] = [
    { value: 'PAIRED', label: 'Pasangan Calon (Ketua & Wakil)', description: 'Cocok untuk pemilihan berpasangan' },
    { value: 'INDIVIDUAL', label: 'Perorangan / Tunggal', description: 'Cocok untuk pemilihan formatur tunggal' }
  ];

  const orientationOptions: SelectOption[] = [
    { value: 'landscape', label: 'Lanskap (Horizontal)', description: 'Direkomendasikan untuk pasangan calon (2 orang)' },
    { value: 'portrait', label: 'Potret (Vertikal)', description: 'Direkomendasikan untuk calon perorangan (1 orang)' }
  ];
</script>

<svelte:head>
  <title>Kelola Kandidat: {data.election.title} — Voter</title>
</svelte:head>

<div class="p-6 sm:p-8 space-y-6">
    <!-- Standardized PageHeader -->
    <PageHeader
      title="Kandidat Pasangan Calon"
      subtitle={data.election.title}
      backHref="/admin/elections"
      backLabel="Kembali ke Manajemen Pemilihan"
    >
      {#snippet actions()}
        <Button variant="primary" size="md" onclick={() => (showAddModal = true)} class="gap-1.5 shadow-sm font-semibold">
          <Icon name="person_add" size="sm" />
          <span>Tambah Kandidat Baru</span>
        </Button>
      {/snippet}
    </PageHeader>

    {#if form?.error}
      <AlertBanner type="error" title="Gagal" message={form.error} />
    {/if}

    <!-- Candidate List -->
    {#if data.candidates.length === 0}
      <div class="rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-12 text-center text-xs text-stone-500 dark:text-stone-400 space-y-3">
        <div class="w-12 h-12 rounded-2xl bg-cream-50 dark:bg-surface-dark text-stone-400 flex items-center justify-center mx-auto">
          <Icon name="groups" size="lg" />
        </div>
        <p class="font-bold text-ink dark:text-stone-100">Belum Ada Kandidat Terdaftar</p>
        <p class="max-w-sm mx-auto text-3xs">
          Silakan tambahkan nomor urut dan data kandidat ketua serta wakil ketua untuk pemilihan ini.
        </p>
        <Button variant="primary" size="sm" onclick={() => (showAddModal = true)} class="mt-2">
          Tambah Kandidat Sekarang
        </Button>
      </div>
    {:else}
      <div class="border-b border-sand-border dark:border-dark-border pb-3 flex items-center justify-between">
        <h2 class="text-base font-bold text-ink dark:text-stone-100">Daftar Kandidat Terdaftar — {data.election.title}</h2>
        <span class="text-xs font-semibold text-maroon-800 dark:text-maroon-400">{data.candidates.length} Kandidat</span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {#each data.candidates as cand (cand.id)}
          <CandidateCard candidate={cand} showManifesto>
            {#snippet actions()}
              <div class="w-full flex items-center justify-end gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  class="w-8 h-8 !p-0 text-stone-600 dark:text-stone-300 hover:text-maroon-800 dark:hover:text-maroon-400 hover:bg-cream-50 dark:hover:bg-dark-border"
                  title="Edit Kandidat"
                  aria-label="Edit Kandidat"
                  onclick={() => openEditModal(cand)}
                >
                  <Icon name="edit" size="sm" />
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  class="w-8 h-8 !p-0 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                  title={isDraftElection ? 'Hapus Kandidat' : 'Kandidat hanya dapat dihapus selama pemilihan berstatus Draft'}
                  aria-label="Hapus Kandidat"
                  disabled={!isDraftElection}
                  onclick={() => promptDeleteCandidate(cand)}
                >
                  <Icon name="delete" size="sm" />
                </Button>
              </div>
            {/snippet}
          </CandidateCard>
        {/each}
      </div>
    {/if}
  </div>

<!-- Hidden delete form triggered by ConfirmModal -->
<form
  method="POST"
  action="?/delete"
  bind:this={deleteFormEl}
  use:enhance={() => {
    isSubmitting = true;
    return async ({ update }) => {
      await update();
      isSubmitting = false;
      candidateToDelete = null;
    };
  }}
  class="hidden"
>
  {#if candidateToDelete}
    <input type="hidden" name="id" value={candidateToDelete.id} />
  {/if}
</form>

<!-- Modal Tambah Kandidat -->
<Modal bind:open={showAddModal} title="Tambah Kandidat Baru" size="lg" onclose={() => (showAddModal = false)}>
  <form
    method="POST"
    action="?/create"
    use:enhance={() => {
      isSubmitting = true;
      return async ({ update }) => {
        await update();
        isSubmitting = false;
        showAddModal = false;
        formName = '';
        formViceName = '';
        formPhotoUrl = '';
        formVision = '';
        formMissions = [''];
        formWorkPrograms = [''];
      };
    }}
    class="space-y-4"
  >
    <!-- Election Candidate Type Banner -->
    <div class="p-3 rounded-xl bg-cream-50 dark:bg-surface-dark border border-sand-border dark:border-dark-border flex items-center justify-between text-xs">
      <span class="text-stone-600 dark:text-stone-400 font-medium">Format Kandidat Pemilihan:</span>
      <Badge variant={isPairedElection ? 'maroon' : 'stone'} size="xs">
        {isPairedElection ? 'Pasangan Calon (Ketua & Wakil)' : 'Calon Tunggal / Perorangan'}
      </Badge>
    </div>

    <FormGroup label="Nomor Urut Calon" id="candidateNumber" required>
      <Input
        id="candidateNumber"
        name="candidateNumber"
        type="number"
        bind:value={formNumber}
        required
      />
    </FormGroup>

    <div class="grid grid-cols-1 {isPairedElection ? 'sm:grid-cols-2' : ''} gap-4">
      <FormGroup label={isPairedElection ? 'Nama Calon Ketua' : 'Nama Lengkap Calon'} id="name" required>
        <Input id="name" name="name" placeholder={isPairedElection ? 'Nama lengkap calon ketua' : 'Nama lengkap calon'} bind:value={formName} required />
      </FormGroup>

      {#if isPairedElection}
        <FormGroup label="Nama Calon Wakil Ketua" id="viceName" required>
          <Input id="viceName" name="viceName" placeholder="Nama lengkap calon wakil ketua" bind:value={formViceName} required />
        </FormGroup>
      {/if}
    </div>

    <div class="space-y-4">
      <ImageUpload
        id="photoUrl"
        name="photoUrl"
        label="Foto Kandidat"
        hint="Unggah berkas foto kandidat atau masukkan tautan URL"
        aspect={formOrientation === 'landscape' ? 'landscape' : 'portrait'}
        bind:value={formPhotoUrl}
      />

      <FormGroup label="Orientasi Foto Banner" id="bannerOrientation" hint="Pilih rasio tampilan foto di kartu dan modal">
        <Select
          name="bannerOrientation"
          options={orientationOptions}
          bind:value={formOrientation}
        />
      </FormGroup>
    </div>

    <FormGroup label="Visi Kandidat" id="vision" required>
      <textarea
        id="vision"
        name="vision"
        rows="2"
        placeholder="Visi utama kandidat..."
        bind:value={formVision}
        required
        class="w-full rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark p-3 text-xs text-ink dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-maroon-800/20 focus:border-maroon-800"
      ></textarea>
    </FormGroup>

    <DynamicListInput
      id="mission"
      name="mission"
      label="Misi Kandidat"
      hint="Satu input per poin misi"
      placeholder="Contoh: Mengembangkan minat, bakat, dan kepemimpinan murid..."
      addButtonText="Tambah Poin Misi"
      bind:items={formMissions}
      required
    />

    <DynamicListInput
      id="workPrograms"
      name="workPrograms"
      label="Program Kerja Unggulan"
      hint="Satu input per program kerja — opsional"
      placeholder="Contoh: Pentas Seni, Kotak Aspirasi Digital, Gerakan Peduli Sampah..."
      addButtonText="Tambah Program Kerja"
      bind:items={formWorkPrograms}
    />

    <div class="flex items-center justify-end gap-3 pt-3 border-t border-cream-100 dark:border-dark-border">
      <Button
        type="button"
        variant="secondary"
        size="md"
        disabled={isSubmitting}
        onclick={() => (showAddModal = false)}
      >
        Batal
      </Button>

      <Button
        type="submit"
        variant="primary"
        size="md"
        loading={isSubmitting}
        class="gap-1.5 shadow-sm font-semibold"
      >
        <Icon name="check" size="sm" />
        <span>Simpan Kandidat</span>
      </Button>
    </div>
  </form>
</Modal>

<!-- Modal Edit Kandidat -->
<Modal bind:open={showEditModal} title="Edit Data Kandidat" size="lg" onclose={() => (showEditModal = false)}>
  <form
    method="POST"
    action="?/update"
    use:enhance={() => {
      isSubmitting = true;
      return async ({ update }) => {
        await update();
        isSubmitting = false;
        showEditModal = false;
      };
    }}
    class="space-y-4"
  >
    <input type="hidden" name="id" value={editId} />

    <!-- Election Candidate Type Banner -->
    <div class="p-3 rounded-xl bg-cream-50 dark:bg-surface-dark border border-sand-border dark:border-dark-border flex items-center justify-between text-xs">
      <span class="text-stone-600 dark:text-stone-400 font-medium">Format Kandidat Pemilihan:</span>
      <Badge variant={isPairedElection ? 'maroon' : 'stone'} size="xs">
        {isPairedElection ? 'Pasangan Calon (Ketua & Wakil)' : 'Calon Tunggal / Perorangan'}
      </Badge>
    </div>

    <FormGroup label="Nomor Urut Calon" id="edit-candidateNumber" required>
      <Input
        id="edit-candidateNumber"
        name="candidateNumber"
        type="number"
        bind:value={editNumber}
        required
      />
    </FormGroup>

    <div class="grid grid-cols-1 {isPairedElection ? 'sm:grid-cols-2' : ''} gap-4">
      <FormGroup label={isPairedElection ? 'Nama Calon Ketua' : 'Nama Lengkap Calon'} id="edit-name" required>
        <Input id="edit-name" name="name" placeholder={isPairedElection ? 'Nama lengkap calon ketua' : 'Nama lengkap calon'} bind:value={editName} required />
      </FormGroup>

      {#if isPairedElection}
        <FormGroup label="Nama Calon Wakil Ketua" id="edit-viceName" required>
          <Input id="edit-viceName" name="viceName" placeholder="Nama lengkap calon wakil ketua" bind:value={editViceName} required />
        </FormGroup>
      {/if}
    </div>

    <div class="space-y-4">
      <ImageUpload
        id="edit-photoUrl"
        name="photoUrl"
        label="Foto Kandidat"
        hint="Unggah berkas foto kandidat atau masukkan tautan URL"
        aspect={editOrientation === 'landscape' ? 'landscape' : 'portrait'}
        bind:value={editPhotoUrl}
      />

      <FormGroup label="Orientasi Foto Banner" id="edit-bannerOrientation" hint="Pilih rasio tampilan foto di kartu dan modal">
        <Select
          name="bannerOrientation"
          options={orientationOptions}
          bind:value={editOrientation}
        />
      </FormGroup>
    </div>

    <FormGroup label="Visi Kandidat" id="edit-vision" required>
      <textarea
        id="edit-vision"
        name="vision"
        rows="2"
        placeholder="Visi utama kandidat..."
        bind:value={editVision}
        required
        class="w-full rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark p-3 text-xs text-ink dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-maroon-800/20 focus:border-maroon-800"
      ></textarea>
    </FormGroup>

    <DynamicListInput
      id="edit-mission"
      name="mission"
      label="Misi Kandidat"
      hint="Satu input per poin misi"
      placeholder="Contoh: Mengembangkan minat, bakat, dan kepemimpinan murid..."
      addButtonText="Tambah Poin Misi"
      bind:items={editMissions}
      required
    />

    <DynamicListInput
      id="edit-workPrograms"
      name="workPrograms"
      label="Program Kerja Unggulan"
      hint="Satu input per program kerja — opsional"
      placeholder="Contoh: Pentas Seni, Kotak Aspirasi Digital, Gerakan Peduli Sampah..."
      addButtonText="Tambah Program Kerja"
      bind:items={editWorkPrograms}
    />

    <div class="flex items-center justify-end gap-3 pt-3 border-t border-cream-100 dark:border-dark-border">
      <Button
        type="button"
        variant="secondary"
        size="md"
        disabled={isSubmitting}
        onclick={() => (showEditModal = false)}
      >
        Batal
      </Button>

      <Button
        type="submit"
        variant="primary"
        size="md"
        loading={isSubmitting}
        class="gap-1.5 shadow-sm font-semibold"
      >
        <Icon name="check" size="sm" />
        <span>Perbarui Kandidat</span>
      </Button>
    </div>
  </form>
</Modal>

<!-- Confirm Delete Modal -->
<ConfirmModal
  bind:open={showDeleteConfirm}
  title="Hapus Kandidat"
  message="Apakah Anda yakin ingin menghapus kandidat No. 0{candidateToDelete?.candidateNumber} ({candidateToDelete?.name})? Seluruh data profil dan visi misi kandidat ini akan dihapus."
  confirmLabel="Hapus Kandidat"
  variant="danger"
  icon="delete_forever"
  loading={isSubmitting}
  onconfirm={executeDeleteCandidate}
/>
