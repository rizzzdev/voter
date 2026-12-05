<script lang="ts">
  import type { PageServerData, ActionData } from './$types';
  import { Button, Input, Modal, FormGroup, Badge, Icon, AlertBanner, PageHeader, ConfirmModal } from '$lib/components';
  import { enhance } from '$app/forms';
  import { goto } from '$app/navigation';

  interface Props {
    data: PageServerData;
    form?: ActionData;
  }

  const { data, form }: Props = $props();

  let isSubmitting = $state(false);

  // --- Kategori: create/edit/delete ---
  let showCreateCategoryModal = $state(false);
  let newCategoryName = $state('');

  let showEditCategoryModal = $state(false);
  let editCategoryId = $state('');
  let editCategoryName = $state('');

  function openEditCategory(category: { id: string; name: string }) {
    editCategoryId = category.id;
    editCategoryName = category.name;
    showEditCategoryModal = true;
  }

  let showDeleteCategoryConfirm = $state(false);
  let categoryToDelete = $state<{ id: string; name: string } | null>(null);
  let deleteCategoryFormEl = $state<HTMLFormElement | null>(null);

  function promptDeleteCategory(category: { id: string; name: string }) {
    categoryToDelete = category;
    showDeleteCategoryConfirm = true;
  }

  function executeDeleteCategory() {
    deleteCategoryFormEl?.requestSubmit();
    showDeleteCategoryConfirm = false;
  }

  function selectCategory(categoryId: string) {
    goto(`?category=${categoryId}`, { keepFocus: true });
  }

  // --- Pertanyaan: create/edit/delete/unmark ---
  let showCreateQuestionModal = $state(false);
  let newQuestionText = $state('');

  let showEditQuestionModal = $state(false);
  let editQuestionId = $state('');
  let editQuestionText = $state('');

  function openEditQuestion(question: { id: string; text: string }) {
    editQuestionId = question.id;
    editQuestionText = question.text;
    showEditQuestionModal = true;
  }

  let showDeleteQuestionConfirm = $state(false);
  let questionToDelete = $state<{ id: string; text: string } | null>(null);
  let deleteQuestionFormEl = $state<HTMLFormElement | null>(null);

  function promptDeleteQuestion(question: { id: string; text: string }) {
    questionToDelete = question;
    showDeleteQuestionConfirm = true;
  }

  function executeDeleteQuestion() {
    deleteQuestionFormEl?.requestSubmit();
    showDeleteQuestionConfirm = false;
  }

  const selectedCategory = $derived(data.categories.find((c) => c.id === data.selectedCategoryId));
</script>

<svelte:head>
  <title>Bank Pertanyaan Debat: {data.election.title} — Voter</title>
</svelte:head>

<div class="p-6 sm:p-8 space-y-6">
  <PageHeader
    title="Bank Pertanyaan Debat"
    subtitle={data.election.title}
    backHref="/admin/elections"
    backLabel="Kembali ke Manajemen Pemilihan"
  >
    {#snippet actions()}
      <a
        href="/admin/elections/{data.election.id}/debate"
        class="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-cream-50 dark:hover:bg-dark-border transition-colors"
      >
        <Icon name="timer" size="sm" />
        <span>Ruang Kontrol Debat</span>
      </a>
    {/snippet}
  </PageHeader>

  {#if form?.error}
    <AlertBanner type="error" title="Gagal" message={form.error} />
  {/if}

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <!-- Panel Kategori -->
    <div class="lg:col-span-1 rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 shadow-2xs">
      <div class="flex items-center justify-between p-4 border-b border-cream-100 dark:border-dark-border">
        <h3 class="text-sm font-bold text-ink dark:text-stone-100">Kategori</h3>
        <Button variant="secondary" size="sm" onclick={() => (showCreateCategoryModal = true)} class="gap-1">
          <Icon name="add" size="sm" />
          <span>Tambah</span>
        </Button>
      </div>

      {#if data.categories.length === 0}
        <p class="text-xs text-stone-400 text-center py-8 px-4">Belum ada kategori pertanyaan. Tambahkan kategori terlebih dahulu.</p>
      {:else}
        <ul class="divide-y divide-cream-100 dark:divide-dark-border">
          {#each data.categories as category (category.id)}
            <li>
              <button
                type="button"
                onclick={() => selectCategory(category.id)}
                class="w-full text-left px-4 py-3 flex items-center justify-between gap-2 transition-colors cursor-pointer {category.id === data.selectedCategoryId
                  ? 'bg-cream-50 dark:bg-dark-border'
                  : 'hover:bg-cream-50/60 dark:hover:bg-dark-border/60'}"
              >
                <div class="min-w-0">
                  <p class="text-xs font-semibold text-ink dark:text-stone-100 truncate">{category.name}</p>
                  <p class="text-3xs text-stone-500 dark:text-stone-400 mt-0.5">
                    {category.remainingQuestions} tersisa dari {category.totalQuestions} pertanyaan
                  </p>
                </div>
                <div class="flex items-center gap-1 shrink-0">
                  {#if category.totalQuestions > 0 && category.remainingQuestions === 0}
                    <Badge variant="maroon" size="xs">Habis</Badge>
                  {/if}
                  <span
                    role="button"
                    tabindex="0"
                    onclick={(e) => { e.stopPropagation(); openEditCategory(category); }}
                    onkeydown={(e) => { if (e.key === 'Enter') { e.stopPropagation(); openEditCategory(category); } }}
                    class="h-7 w-7 rounded-lg flex items-center justify-center text-stone-400 hover:text-maroon-800 dark:hover:text-maroon-400 hover:bg-white dark:hover:bg-surface-dark cursor-pointer"
                    title="Edit kategori"
                  >
                    <Icon name="edit" size="xs" />
                  </span>
                  <span
                    role="button"
                    tabindex="0"
                    onclick={(e) => { e.stopPropagation(); promptDeleteCategory(category); }}
                    onkeydown={(e) => { if (e.key === 'Enter') { e.stopPropagation(); promptDeleteCategory(category); } }}
                    class="h-7 w-7 rounded-lg flex items-center justify-center text-stone-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-white dark:hover:bg-surface-dark cursor-pointer"
                    title="Hapus kategori"
                  >
                    <Icon name="delete" size="xs" />
                  </span>
                </div>
              </button>
            </li>
          {/each}
        </ul>
      {/if}
    </div>

    <!-- Panel Pertanyaan -->
    <div class="lg:col-span-2 rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 shadow-2xs">
      <div class="flex items-center justify-between p-4 border-b border-cream-100 dark:border-dark-border">
        <h3 class="text-sm font-bold text-ink dark:text-stone-100">
          Pertanyaan{#if selectedCategory}: {selectedCategory.name}{/if}
        </h3>
        {#if selectedCategory}
          <Button variant="secondary" size="sm" onclick={() => (showCreateQuestionModal = true)} class="gap-1">
            <Icon name="add" size="sm" />
            <span>Tambah</span>
          </Button>
        {/if}
      </div>

      {#if !selectedCategory}
        <p class="text-xs text-stone-400 text-center py-8 px-4">Pilih atau buat kategori terlebih dahulu untuk mengelola pertanyaannya.</p>
      {:else if data.questions.length === 0}
        <p class="text-xs text-stone-400 text-center py-8 px-4">Belum ada pertanyaan pada kategori ini.</p>
      {:else}
        <ul class="divide-y divide-cream-100 dark:divide-dark-border">
          {#each data.questions as question (question.id)}
            <li class="px-4 py-3 flex items-start justify-between gap-3">
              <div class="min-w-0 flex-1">
                <p class="text-xs text-ink dark:text-stone-100">{question.text}</p>
                {#if question.isUsed}
                  <Badge variant="stone" size="xs" class="mt-1.5">Sudah dipakai</Badge>
                {/if}
              </div>
              <div class="flex items-center gap-1 shrink-0">
                {#if question.isUsed}
                  <form method="POST" action="?/unmarkQuestion" use:enhance class="inline">
                    <input type="hidden" name="id" value={question.id} />
                    <button
                      type="submit"
                      class="h-7 w-7 rounded-lg flex items-center justify-center text-stone-400 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-cream-50 dark:hover:bg-dark-border cursor-pointer"
                      title="Batalkan status pemakaian"
                    >
                      <Icon name="restart_alt" size="xs" />
                    </button>
                  </form>
                {/if}
                <button
                  type="button"
                  onclick={() => openEditQuestion(question)}
                  class="h-7 w-7 rounded-lg flex items-center justify-center text-stone-400 hover:text-maroon-800 dark:hover:text-maroon-400 hover:bg-cream-50 dark:hover:bg-dark-border cursor-pointer"
                  title="Edit pertanyaan"
                >
                  <Icon name="edit" size="xs" />
                </button>
                <button
                  type="button"
                  onclick={() => promptDeleteQuestion(question)}
                  class="h-7 w-7 rounded-lg flex items-center justify-center text-stone-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-cream-50 dark:hover:bg-dark-border cursor-pointer"
                  title="Hapus pertanyaan"
                >
                  <Icon name="delete" size="xs" />
                </button>
              </div>
            </li>
          {/each}
        </ul>
      {/if}
    </div>
  </div>
</div>

<!-- Modal Tambah Kategori -->
<Modal bind:open={showCreateCategoryModal} title="Tambah Kategori Pertanyaan" size="sm" onclose={() => (showCreateCategoryModal = false)}>
  <form
    method="POST"
    action="?/createCategory"
    use:enhance={() => {
      isSubmitting = true;
      return async ({ update }) => {
        await update();
        isSubmitting = false;
        showCreateCategoryModal = false;
        newCategoryName = '';
      };
    }}
    class="space-y-4"
  >
    <FormGroup label="Nama Kategori" id="name" required>
      <Input id="name" name="name" placeholder="Contoh: Pendidikan & Kurikulum" bind:value={newCategoryName} required />
    </FormGroup>

    <div class="flex items-center justify-end gap-3 pt-3 border-t border-cream-100 dark:border-dark-border">
      <Button type="button" variant="secondary" size="md" disabled={isSubmitting} onclick={() => (showCreateCategoryModal = false)}>
        Batal
      </Button>
      <Button type="submit" variant="primary" size="md" loading={isSubmitting} class="gap-1.5 font-semibold">
        <Icon name="check" size="sm" />
        <span>Simpan</span>
      </Button>
    </div>
  </form>
</Modal>

<!-- Modal Edit Kategori -->
<Modal bind:open={showEditCategoryModal} title="Edit Kategori Pertanyaan" size="sm" onclose={() => (showEditCategoryModal = false)}>
  <form
    method="POST"
    action="?/updateCategory"
    use:enhance={() => {
      isSubmitting = true;
      return async ({ update }) => {
        await update();
        isSubmitting = false;
        showEditCategoryModal = false;
      };
    }}
    class="space-y-4"
  >
    <input type="hidden" name="id" value={editCategoryId} />
    <FormGroup label="Nama Kategori" id="edit-name" required>
      <Input id="edit-name" name="name" bind:value={editCategoryName} required />
    </FormGroup>

    <div class="flex items-center justify-end gap-3 pt-3 border-t border-cream-100 dark:border-dark-border">
      <Button type="button" variant="secondary" size="md" disabled={isSubmitting} onclick={() => (showEditCategoryModal = false)}>
        Batal
      </Button>
      <Button type="submit" variant="primary" size="md" loading={isSubmitting} class="gap-1.5 font-semibold">
        <Icon name="check" size="sm" />
        <span>Perbarui</span>
      </Button>
    </div>
  </form>
</Modal>

<!-- Modal Tambah Pertanyaan -->
<Modal bind:open={showCreateQuestionModal} title="Tambah Pertanyaan" size="md" onclose={() => (showCreateQuestionModal = false)}>
  <form
    method="POST"
    action="?/createQuestion"
    use:enhance={() => {
      isSubmitting = true;
      return async ({ update }) => {
        await update();
        isSubmitting = false;
        showCreateQuestionModal = false;
        newQuestionText = '';
      };
    }}
    class="space-y-4"
  >
    <input type="hidden" name="categoryId" value={data.selectedCategoryId} />
    <FormGroup label="Pertanyaan" id="text" required>
      <textarea
        id="text"
        name="text"
        rows="4"
        placeholder="Tuliskan pertanyaan debat..."
        bind:value={newQuestionText}
        required
        class="w-full rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark p-3 text-xs text-ink dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-maroon-800/20 focus:border-maroon-800"
      ></textarea>
    </FormGroup>

    <div class="flex items-center justify-end gap-3 pt-3 border-t border-cream-100 dark:border-dark-border">
      <Button type="button" variant="secondary" size="md" disabled={isSubmitting} onclick={() => (showCreateQuestionModal = false)}>
        Batal
      </Button>
      <Button type="submit" variant="primary" size="md" loading={isSubmitting} class="gap-1.5 font-semibold">
        <Icon name="check" size="sm" />
        <span>Simpan</span>
      </Button>
    </div>
  </form>
</Modal>

<!-- Modal Edit Pertanyaan -->
<Modal bind:open={showEditQuestionModal} title="Edit Pertanyaan" size="md" onclose={() => (showEditQuestionModal = false)}>
  <form
    method="POST"
    action="?/updateQuestion"
    use:enhance={() => {
      isSubmitting = true;
      return async ({ update }) => {
        await update();
        isSubmitting = false;
        showEditQuestionModal = false;
      };
    }}
    class="space-y-4"
  >
    <input type="hidden" name="id" value={editQuestionId} />
    <FormGroup label="Pertanyaan" id="edit-text" required>
      <textarea
        id="edit-text"
        name="text"
        rows="4"
        bind:value={editQuestionText}
        required
        class="w-full rounded-lg border border-sand-border dark:border-dark-border bg-white dark:bg-surface-dark p-3 text-xs text-ink dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-maroon-800/20 focus:border-maroon-800"
      ></textarea>
    </FormGroup>

    <div class="flex items-center justify-end gap-3 pt-3 border-t border-cream-100 dark:border-dark-border">
      <Button type="button" variant="secondary" size="md" disabled={isSubmitting} onclick={() => (showEditQuestionModal = false)}>
        Batal
      </Button>
      <Button type="submit" variant="primary" size="md" loading={isSubmitting} class="gap-1.5 font-semibold">
        <Icon name="check" size="sm" />
        <span>Perbarui</span>
      </Button>
    </div>
  </form>
</Modal>

<!-- Hidden forms untuk delete via ConfirmModal -->
<form
  method="POST"
  action="?/deleteCategory"
  bind:this={deleteCategoryFormEl}
  use:enhance={() => {
    isSubmitting = true;
    return async ({ update }) => {
      await update();
      isSubmitting = false;
      categoryToDelete = null;
    };
  }}
  class="hidden"
>
  {#if categoryToDelete}
    <input type="hidden" name="id" value={categoryToDelete.id} />
  {/if}
</form>

<form
  method="POST"
  action="?/deleteQuestion"
  bind:this={deleteQuestionFormEl}
  use:enhance={() => {
    isSubmitting = true;
    return async ({ update }) => {
      await update();
      isSubmitting = false;
      questionToDelete = null;
    };
  }}
  class="hidden"
>
  {#if questionToDelete}
    <input type="hidden" name="id" value={questionToDelete.id} />
  {/if}
</form>

<ConfirmModal
  bind:open={showDeleteCategoryConfirm}
  title="Hapus Kategori"
  message="Apakah Anda yakin ingin menghapus kategori &quot;{categoryToDelete?.name}&quot;? Seluruh pertanyaan di dalamnya akan ikut terhapus."
  confirmLabel="Hapus Kategori"
  variant="danger"
  icon="delete_forever"
  loading={isSubmitting}
  onconfirm={executeDeleteCategory}
/>

<ConfirmModal
  bind:open={showDeleteQuestionConfirm}
  title="Hapus Pertanyaan"
  message="Apakah Anda yakin ingin menghapus pertanyaan ini?"
  confirmLabel="Hapus Pertanyaan"
  variant="danger"
  icon="delete_forever"
  loading={isSubmitting}
  onconfirm={executeDeleteQuestion}
/>
