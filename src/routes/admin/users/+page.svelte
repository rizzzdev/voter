<script lang="ts">
  import type { PageServerData, ActionData } from "./$types";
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
    ProgressBar,
    PageHeader,
    ConfirmModal,
    SearchableMultiSelect,
  } from "$lib/components";
  import type { SelectOption } from "$lib/components";
  import { enhance } from "$app/forms";

  interface Props {
    data: PageServerData;
    form?: ActionData;
  }

  const { data, form }: Props = $props();

  let showCreateModal = $state(false);
  let showImportModal = $state(false);
  let isSubmitting = $state(false);

  // Form states (Create)
  let formUsername = $state("");
  let formFullName = $state("");
  let formUserType = $state("STUDENT");
  let formGroup = $state("XII MIPA 1");
  let formRole = $state("VOTER");
  let formPassword = $state("Murid123!");
  let formPhone = $state("");

  // Form states (Edit)
  let showEditModal = $state(false);
  let editId = $state("");
  let editUsername = $state("");
  let editFullName = $state("");
  let editUserType = $state("STUDENT");
  let editGroup = $state("");
  let editRole = $state("VOTER");
  let editMustChangePassword = $state(false);
  let editPhone = $state("");

  function openEditModal(item: any) {
    editId = item.id;
    editUsername = item.username;
    editFullName = item.fullName;
    editUserType = item.userType;
    editGroup = item.group || "";
    editRole = item.role;
    editMustChangePassword = item.mustChangePassword;
    editPhone = item.phone || "";
    showEditModal = true;
  }

  // Reset password confirm state
  let showResetConfirm = $state(false);
  let userToReset = $state<any>(null);
  let resetFormEl = $state<HTMLFormElement | null>(null);

  function promptResetPassword(item: any) {
    userToReset = item;
    showResetConfirm = true;
  }

  function executeResetPassword() {
    if (resetFormEl) {
      resetFormEl.requestSubmit();
    }
    showResetConfirm = false;
  }

  // Delete user confirm state
  let showDeleteConfirm = $state(false);
  let userToDelete = $state<any>(null);
  let deleteFormEl = $state<HTMLFormElement | null>(null);

  function promptDeleteUser(item: any) {
    userToDelete = item;
    showDeleteConfirm = true;
  }

  function executeDeleteUser() {
    if (deleteFormEl) {
      deleteFormEl.requestSubmit();
    }
    showDeleteConfirm = false;
  }

  // Activate/deactivate confirm state
  let showStatusConfirm = $state(false);
  let userToToggleStatus = $state<any>(null);
  let statusFormEl = $state<HTMLFormElement | null>(null);

  function promptToggleStatus(item: any) {
    userToToggleStatus = item;
    showStatusConfirm = true;
  }

  function executeToggleStatus() {
    if (statusFormEl) {
      statusFormEl.requestSubmit();
    }
    showStatusConfirm = false;
  }

  const nextStatusForToggle = $derived(userToToggleStatus?.status === "ACTIVE" ? "INACTIVE" : "ACTIVE");

  // Bulk status update (searchable multi-select modal)
  let showBulkStatusModal = $state(false);
  let bulkStatusSelectedIds = $state<string[]>([]);
  let bulkTargetStatus = $state("INACTIVE");

  const allUserOptions: SelectOption[] = $derived(
    (data.allUsers || []).map((u: any) => ({
      value: u.id,
      label: `${u.fullName} (${u.username})`,
      description: `${u.userType} • ${u.status === "ACTIVE" ? "Aktif" : "Nonaktif"}`,
    })),
  );

  const statusTargetOptions: SelectOption[] = [
    { value: "INACTIVE", label: "Nonaktifkan" },
    { value: "ACTIVE", label: "Aktifkan Kembali" },
  ];

  function closeBulkStatusModal() {
    showBulkStatusModal = false;
    bulkStatusSelectedIds = [];
  }

  // Bulk group update (searchable multi-select modal — hanya user AKTIF)
  let showBulkGroupModal = $state(false);
  let bulkGroupSelectedIds = $state<string[]>([]);
  let bulkTargetGroup = $state("");

  const activeUserOptions: SelectOption[] = $derived(
    (data.activeUsers || []).map((u: any) => ({
      value: u.id,
      label: `${u.fullName} (${u.username})`,
      description: `${u.userType} • ${u.group || "Tanpa Rombel"}`,
    })),
  );

  function closeBulkGroupModal() {
    showBulkGroupModal = false;
    bulkGroupSelectedIds = [];
    bulkTargetGroup = "";
  }

  // Filter states
  // svelte-ignore state_referenced_locally
  let filterUserType = $state(data.filters.userType);
  // svelte-ignore state_referenced_locally
  let filterStatus = $state(data.filters.status);

  const statusFilterOptions: SelectOption[] = [
    { value: "", label: "Semua Status" },
    { value: "ACTIVE", label: "Aktif" },
    { value: "INACTIVE", label: "Nonaktif" },
  ];

  // Import task progress bar state (visual feedback while the server parses the file)
  let importProgress = $state(0);
  let isImporting = $state(false);
  let importStatus = $state<"PROCESSING" | "COMPLETED">("PROCESSING");
  let selectedFileName = $state("");

  function handleFileSelect(event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    selectedFileName = input.files?.[0]?.name || "";
  }

  const userTypeOptions: SelectOption[] = [
    { value: "", label: "Semua Kategori" },
    { value: "STUDENT", label: "Murid" },
    { value: "TEACHER", label: "Guru / Pendidik" },
    { value: "STAFF", label: "Staf / Tata Usaha" },
    { value: "OTHER", label: "Lainnya / Komite" },
  ];

  const roleOptions: SelectOption[] = [
    {
      value: "VOTER",
      label: "Pemilih (Hak Suara Bilik)",
      description: "Akses terbatas ke bilik suara dan bukti memilih",
    },
    {
      value: "ADMIN",
      label: "Panitia / Administrator",
      description: "Hak penuh manajemen sistem dan DPT",
    },
  ];

  function applyFilter() {
    const params = new URLSearchParams(window.location.search);
    if (filterUserType) params.set("userType", filterUserType);
    else params.delete("userType");
    if (filterStatus) params.set("status", filterStatus);
    else params.delete("status");
    params.set("page", "1");
    window.location.search = params.toString();
  }

  let importTimer: ReturnType<typeof setInterval> | null = null;

  function startImportSimulation() {
    isImporting = true;
    importProgress = 10;
    importStatus = "PROCESSING";

    importTimer = setInterval(() => {
      importProgress = Math.min(importProgress + 15, 90);
    }, 300);
  }

  function finishImportSimulation() {
    if (importTimer) clearInterval(importTimer);
    importProgress = 100;
    importStatus = "COMPLETED";
  }
</script>

<svelte:head>
  <title>Data Pengguna & DPT — Voter</title>
</svelte:head>

<div class="p-6 sm:p-8 space-y-6">
  <!-- Standardized PageHeader -->
  <PageHeader
    title="Manajemen Akun & Pemilih"
    subtitle="Kelola akun pemilih, import massal DPT via Excel, dan reset kata sandi akun."
  >
    {#snippet actions()}
      <Button
        variant="secondary"
        size="md"
        onclick={() => (showBulkStatusModal = true)}
        class="gap-1.5 border-sand-border dark:border-dark-border-subtle"
      >
        <Icon name="toggle_on" size="sm" />
        <span>Ubah Status Massal</span>
      </Button>

      <Button
        variant="secondary"
        size="md"
        onclick={() => (showBulkGroupModal = true)}
        class="gap-1.5 border-sand-border dark:border-dark-border-subtle"
      >
        <Icon name="groups" size="sm" />
        <span>Ubah Grup Massal</span>
      </Button>

      <Button
        variant="secondary"
        size="md"
        onclick={() => (showImportModal = true)}
        class="gap-1.5 border-sand-border dark:border-dark-border-subtle"
      >
        <Icon name="upload_file" size="sm" />
        <span>Import Excel DPT</span>
      </Button>

      <Button
        variant="primary"
        size="md"
        onclick={() => (showCreateModal = true)}
        class="gap-1.5 shadow-sm font-semibold"
      >
        <Icon name="person_add" size="sm" />
        <span>Tambah Akun Baru</span>
      </Button>
    {/snippet}
  </PageHeader>

  {#if form?.message}
    <AlertBanner type="success" title="Berhasil" message={form.message} />
  {:else if form?.error}
    <AlertBanner type="error" title="Gagal" message={form.error} />
  {/if}

  <!-- Search & Searchable Select Filter Bar -->
  <div
    class="rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-4 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3"
  >
    <form method="GET" class="w-full sm:w-auto flex-1 max-w-md">
      <SearchBar
        placeholder="Cari username, nama, atau rombel..."
        value={data.filters.search}
      />
    </form>

    <div class="w-full sm:w-60">
      <Select
        name="filterUserType"
        options={userTypeOptions}
        bind:value={filterUserType}
        onchange={applyFilter}
      />
    </div>

    <div class="w-full sm:w-48">
      <Select
        name="filterStatus"
        options={statusFilterOptions}
        bind:value={filterStatus}
        onchange={applyFilter}
      />
    </div>
  </div>

  <!-- Data Table -->
  <DataTable
    items={data.userData.items}
    emptyMessage="Belum ada data pemilih atau admin yang terdaftar sesuai filter."
  >
    {#snippet header()}
      <tr>
        <th class="px-5 py-3.5">Nama & Username</th>
        <th class="px-4 py-3.5">Kategori</th>
        <th class="px-4 py-3.5">Rombel / Unit</th>
        <th class="px-4 py-3.5">Peran</th>
        <th class="px-4 py-3.5">Status Akun</th>
        <th class="px-4 py-3.5">Status Sandi</th>
        <th class="px-5 py-3.5 text-right w-24">Aksi</th>
      </tr>
    {/snippet}

    {#snippet row(item)}
      <td class="px-5 py-4">
        <div class="flex items-center gap-3">
          <div
            class="w-9 h-9 rounded-xl bg-cream-50 dark:bg-surface-dark border border-sand-border dark:border-dark-border flex items-center justify-center font-bold text-xs text-maroon-800 dark:text-maroon-400"
          >
            {item.fullName.charAt(0).toUpperCase()}
          </div>
          <div>
            <p class="font-bold text-ink dark:text-stone-100 text-xs">
              {item.fullName}
            </p>
            <p class="text-3xs text-stone-400 font-mono">@{item.username}</p>
            {#if item.phone}
              <p class="text-3xs text-stone-400 font-mono">{item.phone}</p>
            {/if}
          </div>
        </div>
      </td>

      <td class="px-4 py-4">
        <span class="text-xs text-stone-600 dark:text-stone-300">
          {item.userType === "STUDENT"
            ? "Murid"
            : item.userType === "TEACHER"
              ? "Guru"
              : item.userType === "STAFF"
                ? "Staf"
                : "Lainnya"}
        </span>
      </td>

      <td
        class="px-4 py-4 font-mono text-3xs text-stone-600 dark:text-stone-300"
      >
        {item.group || "-"}
      </td>

      <td class="px-4 py-4">
        <Badge variant={item.role === "ADMIN" ? "maroon" : "stone"} size="sm">
          {item.role === "ADMIN" ? "Panitia" : "Pemilih"}
        </Badge>
      </td>

      <td class="px-4 py-4">
        <Badge variant={item.status === "ACTIVE" ? "emerald" : "stone"} size="sm">
          {item.status === "ACTIVE" ? "Aktif" : "Nonaktif"}
        </Badge>
      </td>

      <td class="px-4 py-4">
        <Badge
          variant={item.mustChangePassword ? "amber" : "emerald"}
          size="sm"
        >
          {item.mustChangePassword ? "Wajib Ganti Sandi" : "Sandi Aktif"}
        </Badge>
      </td>

      <td class="px-5 py-4 text-right w-24">
        <div class="flex flex-wrap items-center justify-end gap-1.5">
          <button
            type="button"
            class="h-8 w-8 rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark text-stone-500 dark:text-stone-400 hover:text-maroon-800 dark:hover:text-maroon-400 hover:bg-cream-50 dark:hover:bg-dark-border flex items-center justify-center transition-colors cursor-pointer"
            title="Edit Pengguna"
            aria-label="Edit pengguna"
            onclick={() => openEditModal(item)}
          >
            <Icon name="edit" size="sm" />
          </button>

          <button
            type="button"
            class="h-8 w-8 rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark text-stone-500 dark:text-stone-400 hover:text-maroon-800 dark:hover:text-maroon-400 hover:bg-maroon-50 dark:hover:bg-maroon-950/30 flex items-center justify-center transition-colors cursor-pointer"
            title="Reset Kata Sandi ke Default"
            aria-label="Reset sandi"
            onclick={() => promptResetPassword(item)}
          >
            <Icon name="lock_reset" size="sm" />
          </button>

          <button
            type="button"
            class="h-8 w-8 rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark text-stone-400 dark:text-stone-400 {item.status === 'ACTIVE' ? 'hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/30' : 'hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30'} flex items-center justify-center transition-colors cursor-pointer"
            title={item.status === "ACTIVE" ? "Nonaktifkan Pengguna" : "Aktifkan Kembali Pengguna"}
            aria-label={item.status === "ACTIVE" ? "Nonaktifkan pengguna" : "Aktifkan kembali pengguna"}
            onclick={() => promptToggleStatus(item)}
          >
            <Icon name={item.status === "ACTIVE" ? "toggle_off" : "toggle_on"} size="sm" />
          </button>

          <button
            type="button"
            class="h-8 w-8 rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark text-stone-400 dark:text-stone-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 flex items-center justify-center transition-colors cursor-pointer"
            title="Hapus Pengguna"
            aria-label="Hapus pengguna"
            onclick={() => promptDeleteUser(item)}
          >
            <Icon name="delete" size="sm" />
          </button>
        </div>
      </td>
    {/snippet}
  </DataTable>

  <PaginationNav
    page={data.userData.page}
    totalPages={data.userData.totalPages}
    total={data.userData.total}
    limit={data.userData.limit}
  />
</div>

<!-- Hidden forms for confirm actions -->
<form
  method="POST"
  action="?/resetPassword"
  bind:this={resetFormEl}
  class="hidden"
>
  <input type="hidden" name="id" value={userToReset?.id} />
</form>

<form
  method="POST"
  action="?/deleteUser"
  bind:this={deleteFormEl}
  class="hidden"
>
  <input type="hidden" name="id" value={userToDelete?.id} />
</form>

<form
  method="POST"
  action="?/updateStatus"
  bind:this={statusFormEl}
  use:enhance={() => {
    isSubmitting = true;
    return async ({ update }) => {
      await update();
      isSubmitting = false;
      userToToggleStatus = null;
    };
  }}
  class="hidden"
>
  <input type="hidden" name="id" value={userToToggleStatus?.id || ""} />
  <input type="hidden" name="status" value={nextStatusForToggle} />
</form>

<ConfirmModal
  bind:open={showStatusConfirm}
  title={userToToggleStatus?.status === "ACTIVE" ? "Nonaktifkan Pengguna" : "Aktifkan Kembali Pengguna"}
  message={userToToggleStatus?.status === "ACTIVE"
    ? `Akun "${userToToggleStatus?.fullName}" akan dinonaktifkan: grupnya dikosongkan, semua sesi login aktif ditutup paksa, dan dicabut dari DPT election yang sedang berjalan (yang belum memberikan suara). Lanjutkan?`
    : `Akun "${userToToggleStatus?.fullName}" akan diaktifkan kembali. Grup tetap kosong, admin dapat mengisinya ulang. Lanjutkan?`}
  confirmLabel={userToToggleStatus?.status === "ACTIVE" ? "Nonaktifkan" : "Aktifkan"}
  variant={userToToggleStatus?.status === "ACTIVE" ? "danger" : "warning"}
  icon={userToToggleStatus?.status === "ACTIVE" ? "toggle_off" : "toggle_on"}
  loading={isSubmitting}
  onconfirm={executeToggleStatus}
  onclose={() => {
    showStatusConfirm = false;
    userToToggleStatus = null;
  }}
/>

<ConfirmModal
  bind:open={showResetConfirm}
  title="Reset Kata Sandi"
  message="Reset kata sandi untuk {userToReset?.fullName}? Password akan direset ke password default dan akun akan diwajibkan mengganti kata sandi saat login berikutnya."
  confirmLabel="Reset Sandi"
  variant="warning"
  icon="lock_reset"
  loading={isSubmitting}
  onconfirm={executeResetPassword}
/>

<ConfirmModal
  bind:open={showDeleteConfirm}
  title="Hapus Pengguna"
  message="Apakah Anda yakin ingin menghapus akun &quot;{userToDelete?.fullName}&quot; (@{userToDelete?.username})? Tindakan ini tidak dapat dibatalkan."
  confirmLabel="Hapus Akun"
  variant="danger"
  icon="delete_forever"
  loading={isSubmitting}
  onconfirm={executeDeleteUser}
/>

<!-- Modal Create User -->
<Modal
  bind:open={showCreateModal}
  title="Tambah Pengguna / Pemilih Baru"
  size="md"
  onclose={() => (showCreateModal = false)}
>
  {#if form?.error && showCreateModal}
    <div class="mb-4">
      <AlertBanner
        type="error"
        title="Gagal Menambahkan"
        message={form.error}
      />
    </div>
  {/if}

  <form
    method="POST"
    action="?/createUser"
    use:enhance={() => {
      isSubmitting = true;
      return async ({ update, result }) => {
        await update();
        isSubmitting = false;
        if (result.type === "success") {
          showCreateModal = false;
        }
      };
    }}
    class="space-y-4"
  >
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <FormGroup label="Username" id="username" required>
        <Input
          id="username"
          name="username"
          placeholder="murid.nama"
          bind:value={formUsername}
          required
        />
      </FormGroup>

      <FormGroup label="Nama Lengkap" id="fullName" required>
        <Input
          id="fullName"
          name="fullName"
          placeholder="Nama murid/guru"
          bind:value={formFullName}
          required
        />
      </FormGroup>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <FormGroup label="Kategori Pengguna" id="userType" required>
        <Select
          name="userType"
          options={userTypeOptions.filter((opt) => opt.value !== "")}
          bind:value={formUserType}
          required
        />
      </FormGroup>

      <FormGroup
        label="Rombel / Unit"
        id="group"
        required
        hint="Kelas atau Ruang"
      >
        <Input
          id="group"
          name="group"
          placeholder="Contoh: XII MIPA 1"
          bind:value={formGroup}
          required
        />
      </FormGroup>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <FormGroup label="Peran Akun" id="role" required>
        <Select
          name="role"
          options={roleOptions}
          bind:value={formRole}
          required
        />
      </FormGroup>

      <FormGroup
        label="Nomor WhatsApp"
        id="phone"
        hint="Format 08xxx atau 628xxx, dipakai untuk WA Blast"
      >
        <Input
          id="phone"
          name="phone"
          type="text"
          inputmode="numeric"
          placeholder="6281234567890"
          bind:value={formPhone}
        />
      </FormGroup>
    </div>

    <FormGroup
      label="Password Awal"
      id="password"
      required
      hint="Wajib diganti saat login pertama"
    >
      <Input
        id="password"
        name="password"
        type="text"
        bind:value={formPassword}
        required
      />
    </FormGroup>

    <div
      class="flex items-center justify-end gap-3 pt-3 border-t border-cream-100 dark:border-dark-border"
    >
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
        <span>Simpan Akun</span>
      </Button>
    </div>
  </form>
</Modal>

<!-- Modal Import Excel with Task Lifecycle Live ProgressBar -->
<Modal
  bind:open={showImportModal}
  title="Import Massal Akun DPT via Excel"
  size="md"
  onclose={() => (showImportModal = false)}
>
  <div class="space-y-4">
    <div
      class="rounded-xl border border-stone-200 dark:border-dark-border bg-cream-50 dark:bg-surface-dark p-4 text-xs text-stone-600 dark:text-stone-300 space-y-3"
    >
      <div
        class="flex items-center gap-1.5 font-bold text-ink dark:text-stone-100"
      >
        <Icon
          name="table_chart"
          size="sm"
          class="text-maroon-800 dark:text-maroon-400"
        />
        <span>Format Template File Excel / CSV:</span>
      </div>
      <p class="text-3xs leading-relaxed">
        Kolom wajib: <code
          class="font-mono bg-white dark:bg-stone-900 px-1 py-0.5 rounded border border-sand-border dark:border-dark-border"
          >username | fullName | userType | group | defaultPassword</code
        >
      </p>
      <p class="text-3xs leading-relaxed text-stone-500 dark:text-stone-400">
        <code class="font-mono">userType</code>: STUDENT / TEACHER / STAFF /
        OTHER. <code class="font-mono">defaultPassword</code> boleh dikosongkan (default:
        Murid123!). Kolom <code class="font-mono">phone</code> opsional (format 08xxx/628xxx) untuk fitur WA Blast.
      </p>

      <div
        class="flex flex-col sm:flex-row sm:items-center gap-2.5 pt-3 border-t border-sand-border/70 dark:border-dark-border"
      >
        <p class="text-3xs text-stone-500 dark:text-stone-400 flex-1">
          Belum punya berkasnya? Unduh contoh template yang sudah sesuai format.
        </p>
        <a
          href="/admin/users/dpt-template"
          download
          class="group inline-flex items-center justify-center gap-1.5 shrink-0 h-8 px-3.5 rounded-lg text-3xs font-semibold border border-maroon-800/30 dark:border-maroon-400/40 text-maroon-800 dark:text-maroon-400 bg-white dark:bg-surface-dark shadow-2xs transition-colors hover:bg-maroon-800 hover:text-white hover:border-maroon-800 dark:hover:bg-maroon-700 dark:hover:border-maroon-700 dark:hover:text-white"
        >
          <Icon
            name="download"
            size="sm"
            class="text-maroon-800 dark:text-maroon-400 group-hover:text-white transition-colors"
          />
          <span>Unduh Template Excel</span>
        </a>
      </div>
    </div>

    {#if !isImporting && form?.error && showImportModal}
      <AlertBanner type="error" title="Impor Gagal" message={form.error} />
    {/if}

    {#if !isImporting && form?.success && showImportModal}
      <AlertBanner
        type="success"
        title="Impor Selesai"
        message={form.message || "Impor berhasil diproses."}
      />
    {/if}

    {#if !isImporting && form?.invalidRows?.length && showImportModal}
      <div
        class="rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/30 p-3 text-3xs text-amber-800 dark:text-amber-300 space-y-1 max-h-32 overflow-y-auto"
      >
        <p class="font-semibold">
          Baris bermasalah{form.invalidRowsCount > form.invalidRows.length
            ? ` (menampilkan ${form.invalidRows.length} dari ${form.invalidRowsCount})`
            : ""}:
        </p>
        <ul class="list-disc list-inside space-y-0.5">
          {#each form.invalidRows as row}
            <li>Baris {row.row}: {row.reason}</li>
          {/each}
        </ul>
      </div>
    {/if}

    <!-- Task Lifecycle Progress Bar (server-backed: startTask -> createMany -> completeTask) -->
    {#if isImporting}
      <div
        class="p-4 rounded-xl border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark space-y-2"
      >
        <ProgressBar
          progress={importProgress}
          label={importStatus === "COMPLETED"
            ? "Import Selesai!"
            : "Memproses baris data Excel..."}
          sublabel={importStatus === "COMPLETED"
            ? "Akun DPT berhasil dibuat dengan status mustChangePassword = true"
            : "Membaca berkas dan membuat akun DPT..."}
          status={importStatus}
        />
      </div>
    {/if}

    <form
      method="POST"
      action="?/importExcel"
      enctype="multipart/form-data"
      use:enhance={() => {
        startImportSimulation();
        return async ({ update, result }) => {
          await update();
          finishImportSimulation();
          if (result.type === "success") {
            setTimeout(() => {
              showImportModal = false;
              isImporting = false;
              importProgress = 0;
              selectedFileName = "";
            }, 1200);
          } else {
            isImporting = false;
          }
        };
      }}
      class="space-y-4"
    >
      <label
        for="excelFile"
        class="block cursor-pointer border-2 border-dashed border-sand-border dark:border-dark-border rounded-xl p-6 text-center hover:border-maroon-800/50 dark:hover:border-maroon-400/50 transition-colors bg-cream-50/40 dark:bg-surface-dark/40"
      >
        <Icon
          name="cloud_upload"
          size="xl"
          class="text-stone-400 mx-auto mb-2"
        />
        <p class="text-xs font-semibold text-ink dark:text-stone-100">
          {selectedFileName || "Klik untuk memilih file Excel/CSV"}
        </p>
        <p class="text-3xs text-stone-400 mt-0.5">
          Mendukung file .xlsx dan .csv (Maks. 5MB)
        </p>
        <input
          type="file"
          name="file"
          accept=".xlsx,.csv"
          class="hidden"
          id="excelFile"
          required
          onchange={handleFileSelect}
        />
      </label>

      <div
        class="flex items-center justify-end gap-3 pt-3 border-t border-cream-100 dark:border-dark-border"
      >
        <Button
          type="button"
          variant="secondary"
          size="md"
          disabled={isImporting}
          onclick={() => (showImportModal = false)}
        >
          Batal
        </Button>

        <Button
          type="submit"
          variant="primary"
          size="md"
          loading={isImporting}
          class="gap-1.5 shadow-sm font-semibold"
        >
          <Icon name="play_arrow" size="sm" />
          <span>Jalankan Impor Massal</span>
        </Button>
      </div>
    </form>
  </div>
</Modal>

<!-- Modal Edit User -->
<Modal
  bind:open={showEditModal}
  title="Edit Data Pengguna"
  size="md"
  onclose={() => (showEditModal = false)}
>
  {#if form?.error && showEditModal}
    <div class="mb-4">
      <AlertBanner
        type="error"
        title="Gagal Memperbarui"
        message={form.error}
      />
    </div>
  {/if}

  <form
    method="POST"
    action="?/updateUser"
    use:enhance={() => {
      isSubmitting = true;
      return async ({ update, result }) => {
        await update();
        isSubmitting = false;
        if (result.type === "success") {
          showEditModal = false;
        }
      };
    }}
    class="space-y-4"
  >
    <input type="hidden" name="id" value={editId} />

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <FormGroup
        label="Username"
        id="edit-username"
        required
        hint="Karakter unik untuk identitas & login"
      >
        <Input
          id="edit-username"
          name="username"
          placeholder="username.baru"
          bind:value={editUsername}
          required
        />
      </FormGroup>

      <FormGroup label="Nama Lengkap" id="edit-fullName" required>
        <Input
          id="edit-fullName"
          name="fullName"
          placeholder="Nama murid/guru"
          bind:value={editFullName}
          required
        />
      </FormGroup>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <FormGroup label="Kategori Pengguna" id="edit-userType" required>
        <Select
          name="userType"
          options={userTypeOptions.filter((opt) => opt.value !== "")}
          bind:value={editUserType}
          required
        />
      </FormGroup>

      <FormGroup
        label="Rombel / Unit"
        id="edit-group"
        required
        hint="Kelas atau Ruang"
      >
        <Input
          id="edit-group"
          name="group"
          placeholder="Contoh: XII MIPA 1"
          bind:value={editGroup}
          required
        />
      </FormGroup>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <FormGroup label="Peran Akun" id="edit-role" required>
        <Select
          name="role"
          options={roleOptions}
          bind:value={editRole}
          required
        />
      </FormGroup>

      <FormGroup
        label="Nomor WhatsApp"
        id="edit-phone"
        hint="Format 08xxx atau 628xxx, dipakai untuk WA Blast"
      >
        <Input
          id="edit-phone"
          name="phone"
          type="text"
          inputmode="numeric"
          placeholder="6281234567890"
          bind:value={editPhone}
        />
      </FormGroup>
    </div>

    <div
      class="p-3.5 rounded-xl border border-sand-border dark:border-dark-border bg-cream-50/60 dark:bg-surface-dark/60 flex items-center justify-between"
    >
      <div>
        <p class="text-xs font-bold text-ink dark:text-stone-100">
          Wajib Ganti Password
        </p>
        <p class="text-3xs text-stone-400">
          Pengguna diminta merubah sandi saat login berikutnya
        </p>
      </div>
      <input
        type="checkbox"
        name="mustChangePassword"
        value="true"
        bind:checked={editMustChangePassword}
        class="h-4 w-4 rounded border-stone-300 text-maroon-800 focus:ring-maroon-800"
      />
    </div>

    <div
      class="flex items-center justify-end gap-3 pt-3 border-t border-cream-100 dark:border-dark-border"
    >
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
        <span>Perbarui Akun</span>
      </Button>
    </div>
  </form>
</Modal>

<!-- Modal Ubah Status Massal -->
<Modal
  bind:open={showBulkStatusModal}
  title="Ubah Status Massal"
  size="md"
  onclose={closeBulkStatusModal}
>
  <form
    method="POST"
    action="?/bulkUpdateStatus"
    use:enhance={() => {
      isSubmitting = true;
      return async ({ update }) => {
        await update();
        isSubmitting = false;
        closeBulkStatusModal();
      };
    }}
    class="space-y-4"
  >
    <FormGroup label="Pilih Akun Pengguna" id="bulkStatusSearch" required hint="Bisa cari & pilih lebih dari satu — termasuk akun nonaktif untuk diaktifkan kembali">
      <SearchableMultiSelect
        options={allUserOptions}
        bind:selectedIds={bulkStatusSelectedIds}
        searchPlaceholder="Ketik untuk mencari akun..."
        emptyMessage="Belum ada akun terdaftar"
      />
      {#each bulkStatusSelectedIds as userId (userId)}
        <input type="hidden" name="userIds" value={userId} />
      {/each}
    </FormGroup>

    <FormGroup label="Status Tujuan" id="bulkTargetStatus" required>
      <Select name="status" options={statusTargetOptions} bind:value={bulkTargetStatus} required />
    </FormGroup>

    {#if bulkTargetStatus === "INACTIVE"}
      <p class="text-3xs text-amber-600 dark:text-amber-400">
        Akun yang dinonaktifkan: grupnya dikosongkan, semua sesi login aktif ditutup paksa, dan dicabut dari DPT election yang sedang berjalan (yang belum memberikan suara).
      </p>
    {/if}

    <div class="flex items-center justify-end gap-3 pt-3 border-t border-cream-100 dark:border-dark-border">
      <Button type="button" variant="secondary" size="md" disabled={isSubmitting} onclick={closeBulkStatusModal}>
        Batal
      </Button>

      <Button
        type="submit"
        variant="primary"
        size="md"
        loading={isSubmitting}
        disabled={bulkStatusSelectedIds.length === 0}
        class="gap-1.5 shadow-sm font-semibold"
      >
        <Icon name="toggle_on" size="sm" />
        <span>Perbarui {bulkStatusSelectedIds.length > 0 ? bulkStatusSelectedIds.length : ""} Akun</span>
      </Button>
    </div>
  </form>
</Modal>

<!-- Modal Ubah Grup Massal -->
<Modal
  bind:open={showBulkGroupModal}
  title="Ubah Grup Massal"
  size="md"
  onclose={closeBulkGroupModal}
>
  <form
    method="POST"
    action="?/bulkUpdateGroup"
    use:enhance={() => {
      isSubmitting = true;
      return async ({ update }) => {
        await update();
        isSubmitting = false;
        closeBulkGroupModal();
      };
    }}
    class="space-y-4"
  >
    <FormGroup label="Pilih Akun Pengguna" id="bulkGroupSearch" required hint="Hanya akun aktif yang bisa dipindah grup — bisa cari & pilih lebih dari satu">
      <SearchableMultiSelect
        options={activeUserOptions}
        bind:selectedIds={bulkGroupSelectedIds}
        searchPlaceholder="Ketik untuk mencari akun..."
        emptyMessage="Belum ada akun aktif"
      />
      {#each bulkGroupSelectedIds as userId (userId)}
        <input type="hidden" name="userIds" value={userId} />
      {/each}
    </FormGroup>

    <FormGroup label="Rombel / Unit Tujuan" id="bulkTargetGroup" required hint="Nilai ini akan menimpa grup lama seluruh akun terpilih">
      <Input id="bulkTargetGroup" name="group" placeholder="Contoh: XII MIPA 1" bind:value={bulkTargetGroup} required />
    </FormGroup>

    <div class="flex items-center justify-end gap-3 pt-3 border-t border-cream-100 dark:border-dark-border">
      <Button type="button" variant="secondary" size="md" disabled={isSubmitting} onclick={closeBulkGroupModal}>
        Batal
      </Button>

      <Button
        type="submit"
        variant="primary"
        size="md"
        loading={isSubmitting}
        disabled={bulkGroupSelectedIds.length === 0 || !bulkTargetGroup.trim()}
        class="gap-1.5 shadow-sm font-semibold"
      >
        <Icon name="groups" size="sm" />
        <span>Perbarui {bulkGroupSelectedIds.length > 0 ? bulkGroupSelectedIds.length : ""} Akun</span>
      </Button>
    </div>
  </form>
</Modal>
