<script lang="ts">
  import { Icon, Button, Badge } from '../atoms';

  interface Props {
    id?: string;
    name: string;
    label?: string;
    hint?: string;
    value?: string;
    aspect?: 'landscape' | 'portrait' | 'auto';
    required?: boolean;
    class?: string;
  }

  let {
    id = 'image-upload',
    name,
    label = 'Foto / Gambar',
    hint = 'Unggah berkas gambar (JPG, PNG, WebP) atau masukkan tautan URL',
    value = $bindable(''),
    aspect = 'auto',
    required = false,
    class: className = ''
  }: Props = $props();

  let activeTab = $state<'upload' | 'url'>('upload');
  let isDragging = $state(false);
  let isProcessing = $state(false);
  let fileInputEl = $state<HTMLInputElement | null>(null);
  let errorMessage = $state('');

  const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

  function compressImage(file: File): Promise<Blob> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 1200;
          let width = img.width;
          let height = img.height;

          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject(new Error('Kanvas gambar tidak didukung pada peramban ini'));
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          canvas.toBlob(
            (blob) => (blob ? resolve(blob) : reject(new Error('Gagal mengompres gambar'))),
            'image/jpeg',
            0.85
          );
        };
        img.onerror = () => reject(new Error('Gagal memproses gambar'));
        img.src = loadEvent.target?.result as string;
      };
      reader.onerror = () => reject(new Error('Gagal membaca berkas'));
      reader.readAsDataURL(file);
    });
  }

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    const file = files[0];
    if (!file.type.startsWith('image/')) {
      errorMessage = 'Format berkas harus berupa gambar (JPG, PNG, WebP)';
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      errorMessage = 'Ukuran berkas maksimal 5 MB';
      return;
    }

    errorMessage = '';
    isProcessing = true;
    try {
      const compressedBlob = await compressImage(file);
      const uploadForm = new FormData();
      uploadForm.set('file', compressedBlob, file.name);

      const response = await fetch('/api/upload', { method: 'POST', body: uploadForm });
      const body = (await response.json()) as { url?: string; error?: string };

      if (!response.ok || !body.url) {
        errorMessage = body.error || 'Gagal mengunggah berkas ke server';
        return;
      }

      value = body.url;
    } catch {
      errorMessage = 'Gagal memproses gambar. Silakan coba berkas lain.';
    } finally {
      isProcessing = false;
    }
  }

  function handleDrop(event: DragEvent) {
    event.preventDefault();
    isDragging = false;
    if (event.dataTransfer?.files) {
      handleFiles(event.dataTransfer.files);
    }
  }

  function handleDragOver(event: DragEvent) {
    event.preventDefault();
    isDragging = true;
  }

  function handleDragLeave(event: DragEvent) {
    event.preventDefault();
    isDragging = false;
  }

  function clearImage() {
    value = '';
    errorMessage = '';
    if (fileInputEl) fileInputEl.value = '';
  }
</script>

<div class="space-y-2 {className}">
  <!-- Label & Mode Toggle -->
  <div class="flex items-center justify-between">
    {#if label}
      <label for={id} class="block text-xs font-semibold text-ink dark:text-stone-200">
        {label}
        {#if required}
          <span class="text-rose-500 font-bold ml-0.5">*</span>
        {/if}
      </label>
    {/if}

    <!-- Tab Toggle: Upload File vs Tautan URL -->
    <div class="flex items-center p-0.5 rounded-lg bg-stone-100 dark:bg-dark-border border border-sand-border dark:border-dark-border-subtle">
      <button
        type="button"
        onclick={() => (activeTab = 'upload')}
        class="px-2.5 py-1 rounded-md text-3xs font-bold transition-colors cursor-pointer {activeTab === 'upload'
          ? 'bg-white dark:bg-stone-900 text-maroon-800 dark:text-maroon-400 shadow-2xs'
          : 'text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200'}"
      >
        <span class="flex items-center gap-1">
          <Icon name="upload" size="xs" />
          <span>Upload File</span>
        </span>
      </button>

      <button
        type="button"
        onclick={() => (activeTab = 'url')}
        class="px-2.5 py-1 rounded-md text-3xs font-bold transition-colors cursor-pointer {activeTab === 'url'
          ? 'bg-white dark:bg-stone-900 text-maroon-800 dark:text-maroon-400 shadow-2xs'
          : 'text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200'}"
      >
        <span class="flex items-center gap-1">
          <Icon name="link" size="xs" />
          <span>Tautan URL</span>
        </span>
      </button>
    </div>
  </div>

  <!-- Hidden Native Input to bind with SvelteKit Form Submission -->
  <input type="hidden" {name} {id} value={value || ''} />

  <!-- Hidden File Input for Picker -->
  <input
    type="file"
    accept="image/png,image/jpeg,image/webp,image/jpg"
    bind:this={fileInputEl}
    onchange={(event) => handleFiles((event.target as HTMLInputElement).files)}
    class="hidden"
  />

  <!-- Active Preview If Value Exists -->
  {#if value}
    <div class="relative rounded-2xl overflow-hidden border border-sand-border dark:border-dark-border-subtle bg-cream-50 dark:bg-surface-dark p-3 flex flex-col sm:flex-row items-center gap-4">
      <!-- Thumbnail Box -->
      <div
        class="relative overflow-hidden rounded-xl border border-sand-border dark:border-dark-border-subtle bg-stone-200 dark:bg-stone-800 shrink-0 {aspect === 'landscape'
          ? 'w-36 aspect-video'
          : aspect === 'portrait'
            ? 'w-24 aspect-3/4'
            : 'w-28 h-20'}"
      >
        <img
          src={value}
          alt="Pratinjau Foto"
          class="w-full h-full object-cover"
        />
        <div class="absolute bottom-1 right-1">
          <Badge variant="stone" size="xs">
            {value.startsWith('data:') ? 'Lokal' : 'URL'}
          </Badge>
        </div>
      </div>

      <!-- Details & Actions -->
      <div class="flex-1 min-w-0 space-y-1.5 text-center sm:text-left">
        <p class="text-xs font-semibold text-ink dark:text-stone-100 truncate">
          Gambar Siap Digunakan
        </p>
        <p class="text-3xs text-stone-500 dark:text-stone-400 truncate">
          {value.startsWith('data:') ? 'Berkas gambar dienkripsi dan dioptimalkan secara lokal' : value}
        </p>

        <div class="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
          <Button
            type="button"
            variant="secondary"
            size="xs"
            onclick={() => fileInputEl?.click()}
            class="gap-1 text-3xs font-semibold"
          >
            <Icon name="swap_horiz" size="xs" />
            <span>Ganti Gambar</span>
          </Button>

          <Button
            type="button"
            variant="secondary"
            size="xs"
            onclick={clearImage}
            class="gap-1 text-3xs text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 border-rose-200 dark:border-rose-900/50"
          >
            <Icon name="delete" size="xs" />
            <span>Hapus</span>
          </Button>
        </div>
      </div>
    </div>

  <!-- If No Value: Show Upload Box or URL Input based on Active Tab -->
  {:else if activeTab === 'upload'}
    <button
      type="button"
      aria-label="Area drag and drop upload gambar"
      ondrop={handleDrop}
      ondragover={handleDragOver}
      ondragleave={handleDragLeave}
      onclick={() => fileInputEl?.click()}
      class="w-full relative rounded-2xl border-2 border-dashed p-6 flex flex-col items-center justify-center text-center transition-all duration-150 cursor-pointer {isDragging
        ? 'border-maroon-800 dark:border-maroon-400 bg-maroon-50/60 dark:bg-maroon-950/30 scale-101'
        : 'border-sand-border dark:border-dark-border-subtle bg-cream-50/50 dark:bg-surface-dark/50 hover:bg-cream-50 dark:hover:bg-surface-dark hover:border-stone-400'}"
    >
      <div class="w-12 h-12 rounded-2xl bg-white dark:bg-stone-900 border border-sand-border dark:border-dark-border-subtle flex items-center justify-center text-maroon-800 dark:text-maroon-400 shadow-2xs mb-2.5">
        {#if isProcessing}
          <Icon name="sync" size="md" class="animate-spin" />
        {:else}
          <Icon name="cloud_upload" size="md" />
        {/if}
      </div>

      <div class="space-y-0.5">
        <span class="block text-xs font-bold text-ink dark:text-stone-100">
          {isProcessing ? 'Mengompres dan memproses gambar...' : 'Klik untuk memilih atau seret gambar ke sini'}
        </span>
        <span class="block text-3xs text-stone-500 dark:text-stone-400">
          Mendukung PNG, JPG, JPEG, atau WebP (otomatis dioptimalkan)
        </span>
      </div>
    </button>

  {:else}
    <!-- Tautan URL Langsung -->
    <div class="space-y-1.5">
      <div class="relative flex items-center">
        <Icon name="link" size="sm" class="absolute left-3 text-stone-400 pointer-events-none" />
        <input
          type="url"
          placeholder="https://images.unsplash.com/..."
          bind:value
          class="w-full rounded-xl bg-white dark:bg-stone-900 border border-sand-border dark:border-dark-border-subtle pl-9 pr-3.5 py-2 text-xs text-ink dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-maroon-800/20 focus:border-maroon-800 dark:focus:border-maroon-400"
        />
      </div>
      <p class="text-3xs text-stone-500 dark:text-stone-400">
        Masukkan link foto langsung berformat HTTPS
      </p>
    </div>
  {/if}

  {#if errorMessage}
    <p class="text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1 mt-1">
      <Icon name="error" size="xs" />
      <span>{errorMessage}</span>
    </p>
  {:else if hint && !value}
    <p class="text-3xs text-stone-500 dark:text-stone-400">
      {hint}
    </p>
  {/if}
</div>
