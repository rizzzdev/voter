<script lang="ts">
  import type { PageServerData, ActionData } from './$types';
  import {
    DataTable,
    Button,
    Input,
    Select,
    Modal,
    FormGroup,
    Badge,
    Icon,
    SearchBar,
    PaginationNav,
    AlertBanner,
    PageHeader,
    ConfirmModal,
    ImageUpload
  } from '$lib/components';
  import type { SelectOption } from '$lib/components';
  import { formatToWIB } from '$lib/modules';
  import { enhance } from '$app/forms';

  interface Props {
    data: PageServerData;
    form?: ActionData;
  }

  const { data, form }: Props = $props();

  let showCreateModal = $state(false);
  let isSubmitting = $state(false);

  // Form states (Create)
  let formTitle = $state('');
  let formDescription = $state('');
  let formBannerUrl = $state('');
  let formStartDate = $state('');
  let formEndDate = $state('');
  let formCandidateType = $state('PAIRED');
  let formStatus = $state('DRAFT');
  let formVisibility = $state('ADMIN_ONLY_UNTIL_CLOSED');

  // Form states (Edit)
  let showEditModal = $state(false);
  let editId = $state('');
  let editTitle = $state('');
  let editDescription = $state('');
  let editBannerUrl = $state('');
  let editStartDate = $state('');
  let editEndDate = $state('');
  let editCandidateType = $state('PAIRED');
  let editStatus = $state('DRAFT');
  let editVisibility = $state('ADMIN_ONLY_UNTIL_CLOSED');

  const candidateTypeOptions = [
    { value: 'PAIRED', label: 'Pasangan Calon (Ketua & Wakil)' },
    { value: 'INDIVIDUAL', label: 'Calon Tunggal / Perorangan' }
  ];

  function openEditModal(item: any) {
    editId = item.id;
    editTitle = item.title;
    editDescription = item.description || '';
    editBannerUrl = item.bannerUrl || '';
    const start = new Date(item.startDate);
    const end = new Date(item.endDate);
    editStartDate = new Date(start.getTime() - start.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    editEndDate = new Date(end.getTime() - end.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    editCandidateType = item.candidateType || 'PAIRED';
    editStatus = item.status;
    editVisibility = item.resultVisibility;
    showEditModal = true;
  }

  // Confirm delete states
  let showDeleteConfirm = $state(false);
  let electionToDelete = $state<any>(null);
  let deleteFormEl = $state<HTMLFormElement | null>(null);

  function promptDeleteElection(item: any) {
    electionToDelete = item;
    showDeleteConfirm = true;
  }

  function executeDeleteElection() {
    if (deleteFormEl) {
      deleteFormEl.requestSubmit();
    }
    showDeleteConfirm = false;
  }

  // Filter state
  // svelte-ignore state_referenced_locally
  let filterStatus = $state(data.filters.status);

  const statusOptions: SelectOption[] = [
    { value: '', label: 'Semua Status' },
    { value: 'DRAFT', label: 'Draf (Persiapan)' },
    { value: 'ACTIVE', label: 'Sedang Berlangsung' },
    { value: 'PAUSED', label: 'Dijeda Sementara' },
    { value: 'CLOSED', label: 'Selesai / Ditutup' }
  ];

  const visibilityOptions: SelectOption[] = [
    { value: 'ADMIN_ONLY_UNTIL_CLOSED', label: 'Hanya Panitia (Hingga Selesai)', description: 'Hasil dirahasiakan hingga pemungutan suara berakhir' },
    { value: 'PUBLIC', label: 'Publik Real-time', description: 'Hasil perhitungan suara dapat dilihat langsung' }
  ];

  function applyFilter(val: string) {
    const params = new URLSearchParams(window.location.search);
    if (val) {
      params.set('status', val);
    } else {
      params.delete('status');
    }
    params.set('page', '1');
    window.location.search = params.toString();
  }

  const statusMap: Record<string, { label: string; variant: 'emerald' | 'amber' | 'stone' | 'maroon' }> = {
    ACTIVE: { label: 'Berlangsung', variant: 'emerald' },
    DRAFT: { label: 'Persiapan', variant: 'amber' },
    PAUSED: { label: 'Dijeda', variant: 'stone' },
    CLOSED: { label: 'Selesai', variant: 'maroon' }
  };
</script>

<svelte:head>
  <title>Kelola Pemilihan — Voter</title>
</svelte:head>

<div class="p-6 sm:p-8 space-y-6">
    <!-- Standardized PageHeader -->
    <PageHeader
      title="Manajemen Pemilihan"
      subtitle="Kelola agenda pemilihan umum, penetapan sorotan landing page, kandidat, dan pemilih tetap."
    >
      {#snippet actions()}
        <Button variant="primary" size="md" onclick={() => (showCreateModal = true)} class="gap-1.5 shadow-sm font-semibold">
          <Icon name="add" size="sm" />
          <span>Buat Pemilihan Baru</span>
        </Button>
      {/snippet}
    </PageHeader>

    {#if form?.error}
      <AlertBanner type="error" title="Gagal" message={form.error} />
    {/if}

    <!-- Search & Searchable Select Filter Bar -->
    <div class="rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-4 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3">
      <form method="GET" class="w-full sm:w-auto flex-1 max-w-md">
        <SearchBar placeholder="Cari judul pemilihan..." value={data.filters.search} />
      </form>

      <div class="w-full sm:w-60">
        <Select
          options={statusOptions}
          value={filterStatus}
          placeholder="Filter Status..."
          onchange={applyFilter}
        />
      </div>
    </div>

    <!-- Data Table -->
    <DataTable items={data.electionData.items} emptyMessage="Tidak ada agenda pemilihan yang sesuai filter">
      {#snippet header()}
        <tr>
          <th class="px-5 py-3.5">Judul & Periode</th>
          <th class="px-4 py-3.5">Format Calon</th>
          <th class="px-4 py-3.5">Status</th>
          <th class="px-4 py-3.5">Visibilitas Hasil</th>
          <th class="px-5 py-3.5 text-right w-24">Aksi</th>
        </tr>
      {/snippet}

      {#snippet row(item)}
        <td class="px-5 py-4">
          <div class="space-y-1">
            <div class="flex items-center gap-2">
              <a href="/admin/elections/{item.id}/results" class="font-bold text-sm text-ink dark:text-stone-100 hover:text-maroon-800 dark:hover:text-maroon-400 transition-colors">
                {item.title}
              </a>
              {#if item.isFeatured}
                <Badge variant="amber" size="xs" dot>Sorotan Landing Page</Badge>
              {/if}
            </div>
            <p class="text-3xs text-stone-500 dark:text-stone-400 line-clamp-1">{item.description || 'Tidak ada deskripsi'}</p>
            <p class="text-3xs text-stone-400 dark:text-stone-500 font-mono">
              {formatToWIB(item.startDate)} - {formatToWIB(item.endDate)}
            </p>
          </div>
        </td>

        <td class="px-4 py-4">
          <Badge variant={item.candidateType === 'PAIRED' ? 'maroon' : 'stone'} size="xs">
            {item.candidateType === 'PAIRED' ? 'Paslon (Ketua & Wakil)' : 'Calon Tunggal'}
          </Badge>
        </td>

        <td class="px-4 py-4">
          <Badge variant={(statusMap[item.status] ?? { variant: 'stone' }).variant} size="xs" dot>
            {(statusMap[item.status] ?? { label: item.status }).label}
          </Badge>
        </td>

        <td class="px-4 py-4">
          <span class="text-xs text-stone-600 dark:text-stone-300 font-medium">
            {item.resultVisibility === 'PUBLIC' ? 'Publik Real-time' : 'Hanya Panitia'}
          </span>
        </td>

        <td class="px-5 py-4 text-right w-24">
          <div class="flex flex-wrap items-center justify-end gap-1">
            <!-- 1-Click Set Featured -->
            <form method="POST" action="?/setFeatured" use:enhance class="inline">
              <input type="hidden" name="id" value={item.id} />
              <button
                type="submit"
                class="h-8 w-8 rounded-lg border flex items-center justify-center transition-all cursor-pointer {item.isFeatured
                  ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700 text-amber-600 dark:text-amber-400 shadow-2xs'
                  : 'bg-white dark:bg-surface-dark border-sand-border dark:border-dark-border text-stone-400 dark:text-stone-400 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-cream-50 dark:hover:bg-dark-border'}"
                title={item.isFeatured ? 'Sedang menjadi sorotan utama di landing page' : 'Jadikan sorotan utama di landing page'}
                aria-label="Sorotan landing page"
              >
                <Icon name={item.isFeatured ? 'star' : 'star_border'} size="sm" />
              </button>
            </form>

            <button
              type="button"
              class="h-8 w-8 rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark text-stone-600 dark:text-stone-300 hover:text-maroon-800 dark:hover:text-maroon-400 hover:bg-cream-50 dark:hover:bg-dark-border flex items-center justify-center transition-colors cursor-pointer"
              title="Edit Pemilihan"
              aria-label="Edit pemilihan"
              onclick={() => openEditModal(item)}
            >
              <Icon name="edit" size="sm" />
            </button>

            <a
              href="/admin/elections/{item.id}/results"
              class="h-8 w-8 rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark text-stone-600 dark:text-stone-300 hover:text-maroon-800 dark:hover:text-maroon-400 hover:bg-cream-50 dark:hover:bg-dark-border flex items-center justify-center transition-colors"
              title="Lihat Rekapitulasi Hasil"
              aria-label="Hasil Pemilihan"
            >
              <Icon name="leaderboard" size="sm" />
            </a>

            <a
              href="/admin/elections/{item.id}/candidates"
              class="h-8 w-8 rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark text-stone-600 dark:text-stone-300 hover:text-maroon-800 dark:hover:text-maroon-400 hover:bg-cream-50 dark:hover:bg-dark-border flex items-center justify-center transition-colors"
              title="Kelola Kandidat"
              aria-label="Kandidat"
            >
              <Icon name="groups" size="sm" />
            </a>

            <a
              href="/admin/elections/{item.id}/eligibility"
              class="h-8 w-8 rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark text-stone-600 dark:text-stone-300 hover:text-maroon-800 dark:hover:text-maroon-400 hover:bg-cream-50 dark:hover:bg-dark-border flex items-center justify-center transition-colors"
              title="Kelola Daftar Pemilih (DPT)"
              aria-label="Daftar Pemilih"
            >
              <Icon name="how_to_reg" size="sm" />
            </a>

            <a
              href="/admin/elections/{item.id}/debate-questions"
              class="h-8 w-8 rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark text-stone-600 dark:text-stone-300 hover:text-maroon-800 dark:hover:text-maroon-400 hover:bg-cream-50 dark:hover:bg-dark-border flex items-center justify-center transition-colors"
              title="Kelola Bank Pertanyaan Debat"
              aria-label="Bank Pertanyaan Debat"
            >
              <Icon name="quiz" size="sm" />
            </a>

            <a
              href="/admin/elections/{item.id}/debate"
              class="h-8 w-8 rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark text-stone-600 dark:text-stone-300 hover:text-maroon-800 dark:hover:text-maroon-400 hover:bg-cream-50 dark:hover:bg-dark-border flex items-center justify-center transition-colors"
              title="Ruang Kontrol Debat (Timer & Acak Pertanyaan)"
              aria-label="Ruang Kontrol Debat"
            >
              <Icon name="timer" size="sm" />
            </a>

            <button
              type="button"
              class="h-8 w-8 rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark text-stone-400 dark:text-stone-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 flex items-center justify-center transition-colors cursor-pointer"
              title="Hapus Pemilihan"
              aria-label="Hapus pemilihan"
              onclick={() => promptDeleteElection(item)}
            >
              <Icon name="delete" size="sm" />
            </button>
          </div>
        </td>
      {/snippet}
    </DataTable>

    <PaginationNav
      page={data.electionData.page}
      totalPages={data.electionData.totalPages}
      total={data.electionData.total}
      limit={data.electionData.limit}
    />
  </div>

<!-- Hidden form for delete action triggered by ConfirmModal -->
<form
  method="POST"
  action="?/delete"
  bind:this={deleteFormEl}
  use:enhance={() => {
    isSubmitting = true;
    return async ({ update }) => {
      await update();
      isSubmitting = false;
      electionToDelete = null;
    };
  }}
  class="hidden"
>
  {#if electionToDelete}
    <input type="hidden" name="id" value={electionToDelete.id} />
  {/if}
</form>

<!-- Modal Create Election (Zero radio button — uses Custom Select!) -->
<Modal bind:open={showCreateModal} title="Buat Agenda Pemilihan Baru" size="lg" onclose={() => (showCreateModal = false)}>
  <form
    method="POST"
    action="?/create"
    use:enhance={() => {
      isSubmitting = true;
      return async ({ update }) => {
        await update();
        isSubmitting = false;
        showCreateModal = false;
      };
    }}
    class="space-y-4"
  >
    <FormGroup label="Judul Pemilihan" id="title" required>
      <Input
        id="title"
        name="title"
        placeholder="Contoh: Pemilihan Ketua & Wakil Ketua OSIS 2026/2027"
        bind:value={formTitle}
        required
      />
    </FormGroup>

    <FormGroup label="Deskripsi Agenda" id="description">
      <textarea
        id="description"
        name="description"
        rows="3"
        placeholder="Jelaskan maksud dan tujuan pelaksanaan pemilihan ini..."
        bind:value={formDescription}
        class="w-full rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark p-3 text-xs text-ink dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-maroon-800/20 focus:border-maroon-800"
      ></textarea>
    </FormGroup>

    <ImageUpload
      name="bannerUrl"
      label="Banner Gambar Agenda"
      hint="Upload berkas banner kampanye langsung atau gunakan tautan URL"
      aspect="landscape"
      bind:value={formBannerUrl}
    />

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <FormGroup label="Waktu Mulai Pemilihan" id="startDate" required>
        <Input
          id="startDate"
          name="startDate"
          type="datetime-local"
          bind:value={formStartDate}
          required
        />
      </FormGroup>

      <FormGroup label="Waktu Selesai (Batas Vote)" id="endDate" required>
        <Input
          id="endDate"
          name="endDate"
          type="datetime-local"
          bind:value={formEndDate}
          required
        />
      </FormGroup>
    </div>

    <FormGroup label="Format Calon / Tipe Kandidat" id="candidateType" required>
      <Select
        name="candidateType"
        options={candidateTypeOptions}
        bind:value={formCandidateType}
        required
      />
    </FormGroup>

    <!-- Custom Select replacing radio buttons -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <FormGroup label="Status Awal" id="status" required>
        <Select
          name="status"
          options={statusOptions.filter((opt) => opt.value !== '')}
          bind:value={formStatus}
          required
        />
      </FormGroup>

      <FormGroup label="Visibilitas Hasil Rekapitulasi" id="resultVisibility" required>
        <Select
          name="resultVisibility"
          options={visibilityOptions}
          bind:value={formVisibility}
          required
        />
      </FormGroup>
    </div>

    <div class="flex items-center justify-end gap-3 pt-3 border-t border-cream-100 dark:border-dark-border">
      <Button
        type="button"
        variant="secondary"
        size="md"
        disabled={isSubmitting}
        onclick={() => (showCreateModal = false)}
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
        <span>Simpan Pemilihan</span>
      </Button>
    </div>
  </form>
</Modal>

<!-- Modal Edit Election -->
<Modal bind:open={showEditModal} title="Edit Agenda Pemilihan" size="lg" onclose={() => (showEditModal = false)}>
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

    <FormGroup label="Judul Pemilihan" id="edit-title" required>
      <Input
        id="edit-title"
        name="title"
        placeholder="Judul pemilihan..."
        bind:value={editTitle}
        required
      />
    </FormGroup>

    <FormGroup label="Deskripsi Agenda" id="edit-description">
      <textarea
        id="edit-description"
        name="description"
        rows="3"
        placeholder="Deskripsi pemilihan..."
        bind:value={editDescription}
        class="w-full rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark p-3 text-xs text-ink dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-maroon-800/20 focus:border-maroon-800"
      ></textarea>
    </FormGroup>

    <ImageUpload
      name="bannerUrl"
      label="Banner Gambar Agenda"
      hint="Upload berkas banner kampanye langsung atau gunakan tautan URL"
      aspect="landscape"
      bind:value={editBannerUrl}
    />

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <FormGroup label="Waktu Mulai Pemilihan" id="edit-startDate" required>
        <Input
          id="edit-startDate"
          name="startDate"
          type="datetime-local"
          bind:value={editStartDate}
          required
        />
      </FormGroup>

      <FormGroup label="Waktu Selesai (Batas Vote)" id="edit-endDate" required>
        <Input
          id="edit-endDate"
          name="endDate"
          type="datetime-local"
          bind:value={editEndDate}
          required
        />
      </FormGroup>
    </div>

    <FormGroup label="Format Calon / Tipe Kandidat" id="edit-candidateType" required>
      <Select
        name="candidateType"
        options={candidateTypeOptions}
        bind:value={editCandidateType}
        required
      />
    </FormGroup>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <FormGroup label="Status Pemilihan" id="edit-status" required>
        <Select
          name="status"
          options={statusOptions.filter((opt) => opt.value !== '')}
          bind:value={editStatus}
          required
        />
      </FormGroup>

      <FormGroup label="Visibilitas Hasil Rekapitulasi" id="edit-resultVisibility" required>
        <Select
          name="resultVisibility"
          options={visibilityOptions}
          bind:value={editVisibility}
          required
        />
      </FormGroup>
    </div>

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
        <span>Perbarui Pemilihan</span>
      </Button>
    </div>
  </form>
</Modal>

<!-- Confirm Delete Modal -->
<ConfirmModal
  bind:open={showDeleteConfirm}
  title="Hapus Pemilihan"
  message="Apakah Anda yakin ingin menghapus agenda pemilihan &quot;{electionToDelete?.title}&quot;? Seluruh data kandidat, bilik suara, dan suara terkait akan terhapus."
  confirmLabel="Hapus Pemilihan"
  variant="danger"
  icon="delete_forever"
  loading={isSubmitting}
  onconfirm={executeDeleteElection}
/>
