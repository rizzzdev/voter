<script lang="ts">
  import type { PageServerData, ActionData } from './$types';
  import {
    DataTable,
    Button,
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
    Toast,
    SearchableMultiSelect
  } from '$lib/components';
  import type { SelectOption } from '$lib/components';
  import { formatToWIB, WA_BLAST_PLACEHOLDERS } from '$lib/modules';
  import { enhance } from '$app/forms';

  interface Props {
    data: PageServerData;
    form?: ActionData;
  }

  const { data, form }: Props = $props();

  let showAddModal = $state(false);
  let isSubmitting = $state(false);
  let selectedUserIds = $state<string[]>([]);
  let addVoterSearchQuery = $state('');

  const availableUserOptions: SelectOption[] = $derived(
    data.allUsers.map((availableUser) => ({
      value: availableUser.id,
      label: `${availableUser.fullName} (${availableUser.username})`,
      description: `${availableUser.userType} • ${availableUser.group}`
    }))
  );

  const filteredAddVoterOptions = $derived(
    addVoterSearchQuery.trim()
      ? availableUserOptions.filter(
          (opt) =>
            opt.label.toLowerCase().includes(addVoterSearchQuery.toLowerCase()) ||
            (opt.description && opt.description.toLowerCase().includes(addVoterSearchQuery.toLowerCase()))
        )
      : availableUserOptions
  );

  function toggleSelectedUser(userId: string) {
    selectedUserIds = selectedUserIds.includes(userId)
      ? selectedUserIds.filter((id) => id !== userId)
      : [...selectedUserIds, userId];
  }

  function selectAllFiltered() {
    const filteredIds = filteredAddVoterOptions.map((opt) => opt.value);
    const merged = new Set([...selectedUserIds, ...filteredIds]);
    selectedUserIds = Array.from(merged);
  }

  function clearSelectedUsers() {
    selectedUserIds = [];
  }

  function closeAddModal() {
    showAddModal = false;
    selectedUserIds = [];
    addVoterSearchQuery = '';
  }

  // Confirm delete states
  let showConfirmDelete = $state(false);
  let voterToDelete = $state<any>(null);
  let removeFormEl = $state<HTMLFormElement | null>(null);

  function promptRemoveVoter(item: any) {
    voterToDelete = item;
    showConfirmDelete = true;
  }

  function executeRemoveVoter() {
    if (removeFormEl) {
      removeFormEl.requestSubmit();
    }
    showConfirmDelete = false;
  }

  // Bulk delete (modal searchable multi-select, sama seperti pola bulk action di admin/users)
  let showBulkDeleteModal = $state(false);
  let selectedDeleteIds = $state<string[]>([]);

  const deletableOptions: SelectOption[] = $derived(
    (data.deletableEligibility || []).map((item: any) => ({
      value: item.id,
      label: `${item.user?.fullName || '-'} (${item.user?.username || '-'})`,
      description: `${item.user?.userType || '-'} • ${item.user?.group || 'Tanpa Rombel'}`
    }))
  );

  function closeBulkDeleteModal() {
    showBulkDeleteModal = false;
    selectedDeleteIds = [];
  }

  // Kirim WA Blast (modal searchable multi-select + textarea redaksi, pola sama seperti Hapus Massal)
  let showWaBlastModal = $state(false);
  let selectedWaBlastIds = $state<string[]>([]);
  // svelte-ignore state_referenced_locally
  let waBlastTemplateText = $state(data.effectiveWaBlastTemplate);

  const waBlastOptions: SelectOption[] = $derived(
    (data.waBlastCandidates || []).map((item: any) => ({
      value: item.id,
      label: `${item.user?.fullName || '-'} (${item.user?.username || '-'})`,
      description: item.user?.phone || '-'
    }))
  );

  function openWaBlastModal() {
    waBlastTemplateText = data.effectiveWaBlastTemplate;
    showWaBlastModal = true;
  }

  function closeWaBlastModal() {
    showWaBlastModal = false;
    selectedWaBlastIds = [];
  }

  function useGlobalWaBlastTemplate() {
    if (data.globalDefaultTemplate) {
      waBlastTemplateText = data.globalDefaultTemplate;
    }
  }

  // Confirm reset token states
  let showConfirmReset = $state(false);
  let voterToReset = $state<any>(null);
  let resetFormEl = $state<HTMLFormElement | null>(null);

  function promptResetToken(item: any) {
    voterToReset = item;
    showConfirmReset = true;
  }

  function executeResetToken() {
    if (resetFormEl) {
      resetFormEl.requestSubmit();
    }
    showConfirmReset = false;
  }

  // Import DPT via Excel
  let showImportModal = $state(false);
  let isImporting = $state(false);
  let selectedImportFileName = $state('');

  function handleImportFileSelect(changeEvent: Event) {
    const target = changeEvent.target as HTMLInputElement;
    selectedImportFileName = target.files?.[0]?.name || '';
  }

  function closeImportModal() {
    showImportModal = false;
    selectedImportFileName = '';
  }

  // Reset semua token (yang belum coblos)
  let showConfirmResetAll = $state(false);
  let resetAllFormEl = $state<HTMLFormElement | null>(null);
  let showResetAllToast = $state(false);

  function executeResetAll() {
    if (resetAllFormEl) {
      resetAllFormEl.requestSubmit();
    }
    showConfirmResetAll = false;
  }

  $effect(() => {
    if (form?.resetAllSuccess) {
      showResetAllToast = true;
    }
  });

  // Filters
  // svelte-ignore state_referenced_locally
  let filterUserType = $state(data.filters.userType);
  // svelte-ignore state_referenced_locally
  let filterHasVoted = $state(data.filters.hasVoted);

  const userTypeOptions: SelectOption[] = [
    { value: '', label: 'Semua Kategori' },
    { value: 'STUDENT', label: 'Murid' },
    { value: 'TEACHER', label: 'Guru / Tenaga Pendidik' },
    { value: 'STAFF', label: 'Staf / Tata Usaha' },
    { value: 'OTHER', label: 'Lainnya' }
  ];

  const hasVotedOptions: SelectOption[] = [
    { value: '', label: 'Semua Status Hak Suara' },
    { value: 'true', label: 'Sudah Memberikan Suara' },
    { value: 'false', label: 'Belum Memberikan Suara' }
  ];

  function applyFilter(key: 'userType' | 'hasVoted', val: string) {
    const params = new URLSearchParams(window.location.search);
    if (val) {
      params.set(key, val);
    } else {
      params.delete(key);
    }

    params.set('page', '1');
    window.location.search = params.toString();
  }
</script>

<svelte:head>
  <title>Kelola DPT: {data.election.title} — Voter</title>
</svelte:head>

<div class="p-6 sm:p-8 space-y-6">
    <!-- Standardized PageHeader -->
    <PageHeader
      title="Daftar Pemilih Tetap (DPT)"
      subtitle={data.election.title}
      backHref="/admin/elections"
      backLabel="Kembali ke Manajemen Pemilihan"
    >
      {#snippet actions()}
        <div class="flex flex-wrap items-center justify-end gap-2">
          <a
            href="/admin/elections/{data.election.id}/eligibility/export"
            download
            class="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-xs font-semibold border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark text-stone-600 dark:text-stone-300 hover:bg-cream-50 dark:hover:bg-dark-border transition-colors shadow-2xs"
          >
            <Icon name="download" size="sm" />
            <span>Ekspor DPT</span>
          </a>

          <a
            href="/admin/elections/{data.election.id}/eligibility/ballot-slips"
            download
            class="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-xs font-semibold border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark text-stone-600 dark:text-stone-300 hover:bg-cream-50 dark:hover:bg-dark-border transition-colors shadow-2xs"
          >
            <Icon name="badge" size="sm" />
            <span>Cetak Surat Suara</span>
          </a>

          <Button variant="secondary" size="md" onclick={() => (showImportModal = true)} class="gap-1.5 shadow-2xs font-semibold">
            <Icon name="upload_file" size="sm" />
            <span>Impor Excel</span>
          </Button>

          <Button variant="secondary" size="md" onclick={() => (showConfirmResetAll = true)} class="gap-1.5 shadow-2xs font-semibold">
            <Icon name="sync" size="sm" />
            <span>Reset Semua Token</span>
          </Button>

          <Button variant="danger" size="md" onclick={() => (showBulkDeleteModal = true)} class="gap-1.5 shadow-2xs font-semibold">
            <Icon name="delete_sweep" size="sm" />
            <span>Hapus Massal</span>
          </Button>

          <Button
            variant="secondary"
            size="md"
            disabled={!data.waBlastConfigured}
            title={data.waBlastConfigured ? undefined : 'Atur Fonnte API key dulu di menu Pengaturan'}
            onclick={openWaBlastModal}
            class="gap-1.5 shadow-2xs font-semibold"
          >
            <Icon name="forward_to_inbox" size="sm" />
            <span>Kirim WA Blast</span>
          </Button>

          <Button variant="primary" size="md" onclick={() => (showAddModal = true)} class="gap-1.5 shadow-sm font-semibold">
            <Icon name="person_add" size="sm" />
            <span>Daftarkan Pemilih ke DPT</span>
          </Button>
        </div>
      {/snippet}
    </PageHeader>

    {#if form?.error}
      <AlertBanner type="error" title="Gagal" message={form.error} />
    {/if}

    {#if form?.success && form?.message && !form?.resetAllSuccess && !form?.importDptSuccess && !form?.bulkRemoveSuccess && !form?.waBlastSuccess}
      <AlertBanner type={form.failures?.length ? 'warning' : 'success'} title="Pendaftaran DPT" message={form.message} />
    {/if}

    {#if form?.bulkRemoveSuccess && form?.message}
      <AlertBanner type="success" title="Hapus Massal Selesai" message={form.message} />
    {/if}

    {#if form?.waBlastSuccess && form?.message}
      <AlertBanner type={form.failed > 0 ? 'warning' : 'success'} title="Kirim WA Blast Selesai" message={form.message} />
      {#if form.failures?.length}
        <div class="rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/30 p-3 text-3xs text-amber-800 dark:text-amber-300 space-y-1 max-h-32 overflow-y-auto">
          <p class="font-semibold">Gagal dikirim:</p>
          <ul class="list-disc list-inside space-y-0.5">
            {#each form.failures as failure}
              <li>{failure.name} ({failure.phone}): {failure.reason}</li>
            {/each}
          </ul>
        </div>
      {/if}
    {/if}

    {#if form?.success && form?.newToken}
      <AlertBanner type="success" title="Token Direset" message={`Token baru: ${form.newToken}`} />
    {/if}

    <!-- Search & Searchable Select Filter Bar -->
    <div class="rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-4 shadow-2xs flex flex-col lg:flex-row items-center justify-between gap-3">
      <form method="GET" class="w-full lg:w-auto flex-1 max-w-sm">
        <SearchBar placeholder="Cari nama atau kelas pemilih..." value={data.filters.search} />
      </form>

      <div class="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
        <div class="w-full sm:w-48">
          <Select
            options={userTypeOptions}
            bind:value={filterUserType}
            placeholder="Tipe Pemilih..."
            onchange={(val) => applyFilter('userType', val)}
          />
        </div>

        <div class="w-full sm:w-48">
          <Select
            options={hasVotedOptions}
            bind:value={filterHasVoted}
            placeholder="Status Memilih..."
            onchange={(val) => applyFilter('hasVoted', val)}
          />
        </div>
      </div>
    </div>

    <!-- Data Table -->
    <DataTable items={data.eligibilityData.items} emptyMessage="Tidak ada pemilih DPT yang cocok dengan filter">
      {#snippet header()}
        <tr>
          <th class="px-5 py-3.5">Nama & Username</th>
          <th class="px-4 py-3.5">Kategori & Rombel</th>
          <th class="px-4 py-3.5">Status Hak Suara</th>
          <th class="px-4 py-3.5">Token</th>
          <th class="px-4 py-3.5">Waktu Memberikan Suara</th>
          <th class="px-5 py-3.5 text-right w-24">Aksi</th>
        </tr>
      {/snippet}

      {#snippet row(item)}
        <td class="px-5 py-4">
          <div class="flex items-center gap-1.5">
            <div class="font-bold text-ink dark:text-stone-100">{item.user?.fullName || '-'}</div>
            {#if item.user?.deletedAt}
              <span title="Akun pemilih ini sudah dinonaktifkan">
                <Badge variant="stone" size="sm">Nonaktif</Badge>
              </span>
            {/if}
          </div>
          <div class="text-3xs text-stone-400 font-mono">{item.user?.username || '-'}</div>
        </td>

        <td class="px-4 py-4">
          <div class="text-xs font-semibold text-stone-700 dark:text-stone-300">{item.user?.group || '-'}</div>
          <div class="text-3xs text-stone-400">{item.user?.userType || '-'}</div>
        </td>

        <td class="px-4 py-4">
          <Badge variant={item.hasVoted ? 'emerald' : 'amber'} size="sm">
            {item.hasVoted ? 'Sudah Memilih' : 'Belum Memilih'}
          </Badge>
        </td>

        <td class="px-4 py-4">
          {#if item.token}
            <div class="font-mono text-xs font-bold text-ink dark:text-stone-100 mb-1">{item.token}</div>
            <Badge variant={item.hasVoted ? 'stone' : 'emerald'} size="sm">
              {item.hasVoted ? 'Token Sudah Dipakai' : 'Token Belum Dipakai'}
            </Badge>
          {:else}
            <div class="text-3xs text-stone-400 italic">Belum ada token</div>
          {/if}
        </td>

        <td class="px-4 py-4 text-stone-500 dark:text-stone-400 font-mono text-3xs">
          {formatToWIB(item.votedAt)}
        </td>

        <td class="px-5 py-4 text-right w-36">
          <div class="flex flex-wrap items-center justify-end gap-1.5">
          {#if item.hasVoted}
            <span
              class="inline-flex items-center gap-1 text-3xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800/60 shadow-2xs cursor-not-allowed"
              title="Pemilih telah menyalurkan hak suara. DPT dikunci permanen demi integritas hasil."
            >
              <Icon name="lock" size="xs" />
              <span>Terkunci</span>
            </span>
          {:else}
            <button
              type="button"
              onclick={() => promptResetToken(item)}
              class="h-8 w-8 rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark text-stone-400 dark:text-stone-400 hover:text-maroon-800 dark:hover:text-maroon-400 hover:bg-cream-50 dark:hover:bg-dark-border inline-flex items-center justify-center transition-colors cursor-pointer"
              title="Reset / Ganti Token"
              aria-label="Reset token pemilih"
            >
              <Icon name="sync" size="sm" />
            </button>
            <button
              type="button"
              onclick={() => promptRemoveVoter(item)}
              class="h-8 w-8 rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark text-stone-400 dark:text-stone-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 inline-flex items-center justify-center transition-colors cursor-pointer"
              title="Hapus Pemilih dari DPT"
              aria-label="Hapus pemilih dari DPT"
            >
              <Icon name="person_remove" size="sm" />
            </button>
          {/if}
          </div>
        </td>
      {/snippet}
    </DataTable>

    <PaginationNav
      page={data.eligibilityData.page}
      totalPages={data.eligibilityData.totalPages}
      total={data.eligibilityData.total}
      limit={data.eligibilityData.limit}
    />
  </div>

<!-- Hidden form for deletion -->
<form
  bind:this={removeFormEl}
  method="POST"
  action="?/removeVoter"
  use:enhance={() => {
    isSubmitting = true;
    return async ({ update }) => {
      await update();
      isSubmitting = false;
      voterToDelete = null;
    };
  }}
  class="hidden"
>
  <input type="hidden" name="id" value={voterToDelete?.id || ''} />
</form>

<!-- Hidden form for reset token -->
<form
  bind:this={resetFormEl}
  method="POST"
  action="?/resetToken"
  use:enhance={() => {
    isSubmitting = true;
    return async ({ update }) => {
      await update();
      isSubmitting = false;
      voterToReset = null;
    };
  }}
  class="hidden"
>
  <input type="hidden" name="id" value={voterToReset?.id || ''} />
</form>

<!-- Hidden form for reset all tokens -->
<form
  bind:this={resetAllFormEl}
  method="POST"
  action="?/resetAllTokens"
  use:enhance={() => {
    isSubmitting = true;
    return async ({ update }) => {
      await update();
      isSubmitting = false;
    };
  }}
  class="hidden"
></form>

<!-- Custom Confirm Modal to replace confirm() -->
<ConfirmModal
  bind:open={showConfirmDelete}
  title="Hapus Pemilih dari DPT"
  message={`Apakah Anda yakin ingin menghapus "${voterToDelete?.user?.fullName || 'pemilih ini'}" dari DPT pemilihan ini? Akun tidak akan dapat memberikan suara pada agenda ini.`}
  confirmLabel="Hapus Pemilih"
  cancelLabel="Batal"
  variant="danger"
  icon="person_remove"
  loading={isSubmitting}
  onconfirm={executeRemoveVoter}
  onclose={() => {
    showConfirmDelete = false;
    voterToDelete = null;
  }}
/>

<!-- Confirm Modal for reset token -->
<ConfirmModal
  bind:open={showConfirmReset}
  title="Reset / Ganti Token"
  message={`Token lama milik "${voterToReset?.user?.fullName || 'pemilih ini'}" akan langsung tidak berlaku dan diganti dengan token baru. Lanjutkan?`}
  confirmLabel="Reset Token"
  cancelLabel="Batal"
  variant="warning"
  icon="sync"
  loading={isSubmitting}
  onconfirm={executeResetToken}
  onclose={() => {
    showConfirmReset = false;
    voterToReset = null;
  }}
/>

<!-- Confirm Modal for reset ALL tokens -->
<ConfirmModal
  bind:open={showConfirmResetAll}
  title="Reset Semua Token"
  message={`Semua token pemilih yang BELUM memberikan suara pada DPT pemilihan "${data.election.title}" akan diganti dengan token baru. Pemilih yang sudah memberikan suara tidak terpengaruh. Lanjutkan?`}
  confirmLabel="Reset Semua Token"
  cancelLabel="Batal"
  variant="danger"
  icon="sync"
  loading={isSubmitting}
  onconfirm={executeResetAll}
  onclose={() => (showConfirmResetAll = false)}
/>

<!-- Toast informatif untuk hasil reset semua token -->
<Toast
  bind:show={showResetAllToast}
  type="success"
  title="Reset Token Massal Selesai"
  message={form?.message || ''}
/>

<!-- Modal Add Voter to DPT — Multi-Select Checklist -->
<Modal bind:open={showAddModal} title="Daftarkan Pemilih ke DPT" size="md" onclose={closeAddModal}>
  <form
    method="POST"
    action="?/addVoter"
    use:enhance={() => {
      isSubmitting = true;
      return async ({ update }) => {
        await update();
        isSubmitting = false;
        closeAddModal();
      };
    }}
    class="space-y-4"
  >
    <FormGroup label="Pilih Akun Pemilih" id="addVoterSearch" required hint="Dapat dicari dengan nama/kelas — bisa pilih lebih dari satu">
      <div class="rounded-xl border border-sand-border dark:border-dark-border-subtle bg-white dark:bg-stone-900 overflow-hidden">
        <div class="relative flex items-center border-b border-cream-100 dark:border-dark-border">
          <Icon name="search" size="sm" class="absolute left-3 text-stone-400 pointer-events-none" />
          <input
            id="addVoterSearch"
            type="text"
            placeholder="Ketik untuk mencari akun..."
            bind:value={addVoterSearchQuery}
            class="w-full h-10 pl-9 pr-3 text-xs sm:text-sm bg-transparent text-ink dark:text-stone-100 placeholder-stone-400 focus:outline-none"
          />
        </div>

        <div class="flex items-center justify-between gap-2 px-3 py-1.5 bg-cream-50/60 dark:bg-surface-dark/60 border-b border-cream-100 dark:border-dark-border">
          <span class="text-3xs font-semibold text-stone-500 dark:text-stone-400">
            {selectedUserIds.length} dipilih dari {availableUserOptions.length} akun tersedia
          </span>
          <div class="flex items-center gap-2">
            <button type="button" onclick={selectAllFiltered} class="text-3xs font-semibold text-maroon-800 dark:text-maroon-400 hover:underline cursor-pointer">
              Pilih semua hasil
            </button>
            {#if selectedUserIds.length > 0}
              <button type="button" onclick={clearSelectedUsers} class="text-3xs font-semibold text-stone-500 dark:text-stone-400 hover:underline cursor-pointer">
                Hapus pilihan
              </button>
            {/if}
          </div>
        </div>

        <div class="max-h-56 overflow-y-auto py-1">
          {#if filteredAddVoterOptions.length === 0}
            <div class="px-3.5 py-4 text-xs text-stone-400 italic text-center">
              {availableUserOptions.length === 0 ? 'Seluruh akun sudah terdaftar di DPT pemilihan ini' : 'Tidak ada akun yang cocok'}
            </div>
          {:else}
            {#each filteredAddVoterOptions as opt (opt.value)}
              <label
                class="flex items-center gap-2.5 px-3.5 py-2 text-xs cursor-pointer transition-colors {selectedUserIds.includes(opt.value)
                  ? 'bg-maroon-50 dark:bg-maroon-950/40'
                  : 'hover:bg-cream-50 dark:hover:bg-stone-800'}"
              >
                <input
                  type="checkbox"
                  checked={selectedUserIds.includes(opt.value)}
                  onchange={() => toggleSelectedUser(opt.value)}
                  class="h-4 w-4 rounded border-sand-border dark:border-dark-border-subtle accent-maroon-800 dark:accent-maroon-400 shrink-0 cursor-pointer"
                />
                <div class="flex flex-col truncate">
                  <span class="truncate font-medium text-ink dark:text-stone-100">{opt.label}</span>
                  {#if opt.description}
                    <span class="text-3xs text-stone-400">{opt.description}</span>
                  {/if}
                </div>
              </label>
            {/each}
          {/if}
        </div>
      </div>

      {#each selectedUserIds as userId (userId)}
        <input type="hidden" name="userIds" value={userId} />
      {/each}
    </FormGroup>

    <p class="text-3xs text-stone-400">
      Pemilih yang didaftarkan akan secara resmi memiliki hak 1 surat suara sah pada pemilihan {data.election.title}.
    </p>

    <div class="flex items-center justify-end gap-3 pt-3 border-t border-cream-100 dark:border-dark-border">
      <Button
        type="button"
        variant="secondary"
        size="md"
        disabled={isSubmitting}
        onclick={closeAddModal}
      >
        Batal
      </Button>

      <Button
        type="submit"
        variant="primary"
        size="md"
        loading={isSubmitting}
        disabled={selectedUserIds.length === 0}
        class="gap-1.5 shadow-sm font-semibold"
      >
        <Icon name="how_to_reg" size="sm" />
        <span>{selectedUserIds.length > 1 ? `Daftarkan ${selectedUserIds.length} Pemilih` : 'Daftarkan ke DPT'}</span>
      </Button>
    </div>
  </form>
</Modal>

<!-- Modal Hapus Massal — Searchable Multi-Select (hanya pemilih yang belum coblos) -->
<Modal bind:open={showBulkDeleteModal} title="Hapus Pemilih Massal" size="md" onclose={closeBulkDeleteModal}>
  <form
    method="POST"
    action="?/bulkRemoveVoters"
    use:enhance={() => {
      isSubmitting = true;
      return async ({ update }) => {
        await update();
        isSubmitting = false;
        closeBulkDeleteModal();
      };
    }}
    class="space-y-4"
  >
    <FormGroup label="Pilih Pemilih" id="bulkDeleteSearch" required hint="Hanya pemilih yang belum memberikan suara yang bisa dihapus — bisa cari & pilih lebih dari satu">
      <SearchableMultiSelect
        options={deletableOptions}
        bind:selectedIds={selectedDeleteIds}
        searchPlaceholder="Ketik untuk mencari pemilih..."
        emptyMessage="Tidak ada pemilih yang bisa dihapus (semua sudah memberikan suara)"
      />
      {#each selectedDeleteIds as id (id)}
        <input type="hidden" name="ids" value={id} />
      {/each}
    </FormGroup>

    <p class="text-3xs text-rose-600 dark:text-rose-400">
      Pemilih terpilih akan dihapus dari DPT pemilihan ini dan tidak akan bisa memberikan suara pada agenda ini.
    </p>

    <div class="flex items-center justify-end gap-3 pt-3 border-t border-cream-100 dark:border-dark-border">
      <Button type="button" variant="secondary" size="md" disabled={isSubmitting} onclick={closeBulkDeleteModal}>
        Batal
      </Button>

      <Button
        type="submit"
        variant="danger"
        size="md"
        loading={isSubmitting}
        disabled={selectedDeleteIds.length === 0}
        class="gap-1.5 shadow-sm font-semibold"
      >
        <Icon name="delete_sweep" size="sm" />
        <span>{selectedDeleteIds.length > 1 ? `Hapus ${selectedDeleteIds.length} Pemilih` : 'Hapus Pemilih'}</span>
      </Button>
    </div>
  </form>
</Modal>

<!-- Modal Kirim WA Blast — redaksi per election + Searchable Multi-Select (belum coblos & punya nomor HP) -->
<Modal bind:open={showWaBlastModal} title="Kirim WA Blast" size="lg" onclose={closeWaBlastModal}>
  <form
    method="POST"
    action="?/sendWaBlast"
    use:enhance={() => {
      isSubmitting = true;
      return async ({ update }) => {
        // reset: false — hindari flicker native form-reset di <textarea> redaksi sebelum modal
        // ditutup (lihat perbaikan serupa di /admin/settings untuk redaksi global).
        await update({ reset: false });
        isSubmitting = false;
        closeWaBlastModal();
      };
    }}
    class="space-y-4"
  >
    <FormGroup
      label="Redaksi Pesan"
      id="waBlastTemplate"
      required
      hint={data.hasElectionOverride ? 'Redaksi khusus pemilihan ini' : 'Memakai redaksi global — mengirim akan menyimpannya sebagai redaksi khusus pemilihan ini'}
    >
      <textarea
        id="waBlastTemplate"
        name="template"
        rows="5"
        bind:value={waBlastTemplateText}
        required
        class="w-full rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark p-3 text-xs text-ink dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-maroon-800/20 focus:border-maroon-800"
      ></textarea>
      {#if data.globalDefaultTemplate}
        <button
          type="button"
          class="mt-1.5 text-3xs font-semibold text-maroon-800 dark:text-maroon-400 hover:underline cursor-pointer"
          onclick={useGlobalWaBlastTemplate}
        >
          Pakai Redaksi Global
        </button>
      {/if}
    </FormGroup>

    <div class="rounded-xl border border-stone-200 dark:border-dark-border bg-cream-50 dark:bg-surface-dark p-3 text-3xs text-stone-600 dark:text-stone-300 space-y-1">
      <p class="font-semibold text-ink dark:text-stone-100">Placeholder yang bisa dipakai:</p>
      <ul class="space-y-0.5">
        {#each WA_BLAST_PLACEHOLDERS as placeholder}
          <li>
            <code class="font-mono bg-white dark:bg-stone-900 px-1 py-0.5 rounded border border-sand-border dark:border-dark-border">{placeholder.key}</code>
            — {placeholder.description}
          </li>
        {/each}
      </ul>
    </div>

    <FormGroup
      label="Pilih Penerima"
      id="waBlastSearch"
      required
      hint={data.noPhoneCount > 0
        ? `Hanya pemilih belum coblos & punya nomor HP — ${data.noPhoneCount} pemilih belum punya nomor HP dan tidak ditampilkan`
        : 'Hanya pemilih yang belum memberikan suara — bisa cari & pilih lebih dari satu'}
    >
      <SearchableMultiSelect
        options={waBlastOptions}
        bind:selectedIds={selectedWaBlastIds}
        searchPlaceholder="Ketik untuk mencari pemilih..."
        emptyMessage="Tidak ada pemilih dengan nomor HP terdaftar yang bisa dikirimi WA"
      />
      {#each selectedWaBlastIds as id (id)}
        <input type="hidden" name="eligibilityIds" value={id} />
      {/each}
    </FormGroup>

    <p class="text-3xs text-stone-400">
      Setiap penerima mendapat tautan login token pribadinya sendiri — proses pengiriman berjalan satu per satu dan bisa memakan waktu untuk banyak penerima.
    </p>

    <div class="flex items-center justify-end gap-3 pt-3 border-t border-cream-100 dark:border-dark-border">
      <Button type="button" variant="secondary" size="md" disabled={isSubmitting} onclick={closeWaBlastModal}>
        Batal
      </Button>

      <Button
        type="submit"
        variant="primary"
        size="md"
        loading={isSubmitting}
        disabled={selectedWaBlastIds.length === 0 || !waBlastTemplateText.trim()}
        class="gap-1.5 shadow-sm font-semibold"
      >
        <Icon name="forward_to_inbox" size="sm" />
        <span>Kirim ke {selectedWaBlastIds.length > 0 ? selectedWaBlastIds.length : ''} Pemilih</span>
      </Button>
    </div>
  </form>
</Modal>

<!-- Modal Import DPT via Excel/CSV (username saja) -->
<Modal
  bind:open={showImportModal}
  title="Impor DPT via Excel"
  size="md"
  onclose={closeImportModal}
>
  <div class="space-y-4">
    <div class="rounded-xl border border-stone-200 dark:border-dark-border bg-cream-50 dark:bg-surface-dark p-4 text-xs text-stone-600 dark:text-stone-300 space-y-3">
      <div class="flex items-center gap-1.5 font-bold text-ink dark:text-stone-100">
        <Icon name="table_chart" size="sm" class="text-maroon-800 dark:text-maroon-400" />
        <span>Format Berkas Excel / CSV:</span>
      </div>
      <p class="text-3xs leading-relaxed">
        Cukup satu kolom: <code class="font-mono bg-white dark:bg-stone-900 px-1 py-0.5 rounded border border-sand-border dark:border-dark-border">username</code>.
        Setiap baris akan didaftarkan ke DPT pemilihan {data.election.title} jika akunnya ditemukan dan belum terdaftar.
      </p>

      <div class="flex flex-col sm:flex-row sm:items-center gap-2.5 pt-3 border-t border-sand-border/70 dark:border-dark-border">
        <p class="text-3xs text-stone-500 dark:text-stone-400 flex-1">
          Belum punya berkasnya? Unduh contoh template yang sudah sesuai format.
        </p>
        <a
          href="/admin/elections/{data.election.id}/eligibility/import-template"
          download
          class="group inline-flex items-center justify-center gap-1.5 shrink-0 h-8 px-3.5 rounded-lg text-3xs font-semibold border border-maroon-800/30 dark:border-maroon-400/40 text-maroon-800 dark:text-maroon-400 bg-white dark:bg-surface-dark shadow-2xs transition-colors hover:bg-maroon-800 hover:text-white hover:border-maroon-800 dark:hover:bg-maroon-700 dark:hover:border-maroon-700 dark:hover:text-white"
        >
          <Icon name="download" size="sm" class="text-maroon-800 dark:text-maroon-400 group-hover:text-white transition-colors" />
          <span>Unduh Template Excel</span>
        </a>
      </div>
    </div>

    {#if !isImporting && form?.error && showImportModal}
      <AlertBanner type="error" title="Impor Gagal" message={form.error} />
    {/if}

    {#if !isImporting && form?.importDptSuccess && form?.message}
      <AlertBanner type={form.notFoundCount || form.alreadyRegisteredCount ? 'warning' : 'success'} title="Impor DPT Selesai" message={form.message} />
    {/if}

    {#if !isImporting && form?.notFound?.length}
      <div class="rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/30 p-3 text-3xs text-amber-800 dark:text-amber-300 space-y-1 max-h-32 overflow-y-auto">
        <p class="font-semibold">
          Username tidak ditemukan{form.notFoundCount > form.notFound.length ? ` (menampilkan ${form.notFound.length} dari ${form.notFoundCount})` : ''}:
        </p>
        <ul class="list-disc list-inside space-y-0.5">
          {#each form.notFound as username}
            <li>{username}</li>
          {/each}
        </ul>
      </div>
    {/if}

    <form
      method="POST"
      action="?/importDpt"
      enctype="multipart/form-data"
      use:enhance={() => {
        isImporting = true;
        return async ({ update }) => {
          await update();
          isImporting = false;
        };
      }}
      class="space-y-4"
    >
      <label
        for="dptExcelFile"
        class="block cursor-pointer border-2 border-dashed border-sand-border dark:border-dark-border rounded-xl p-6 text-center hover:border-maroon-800/50 dark:hover:border-maroon-400/50 transition-colors bg-cream-50/40 dark:bg-surface-dark/40"
      >
        <Icon name="cloud_upload" size="xl" class="text-stone-400 mx-auto mb-2" />
        <p class="text-xs font-semibold text-ink dark:text-stone-100">
          {selectedImportFileName || 'Klik untuk memilih file Excel/CSV'}
        </p>
        <p class="text-3xs text-stone-400 mt-0.5">Mendukung file .xlsx dan .csv (Maks. 5MB)</p>
        <input
          type="file"
          name="file"
          accept=".xlsx,.csv"
          class="hidden"
          id="dptExcelFile"
          required
          onchange={handleImportFileSelect}
        />
      </label>

      <div class="flex items-center justify-end gap-3 pt-3 border-t border-cream-100 dark:border-dark-border">
        <Button type="button" variant="secondary" size="md" disabled={isImporting} onclick={closeImportModal}>
          Batal
        </Button>

        <Button type="submit" variant="primary" size="md" loading={isImporting} class="gap-1.5 shadow-sm font-semibold">
          <Icon name="upload_file" size="sm" />
          <span>Impor DPT</span>
        </Button>
      </div>
    </form>
  </div>
</Modal>


