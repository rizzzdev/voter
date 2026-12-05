<script lang="ts">
  import type { ActionData } from './$types';
  import { Button, Input, Icon, FormGroup, AlertBanner, Select } from '$lib/components';
  import type { SelectOption } from '$lib/components';
  import { enhance } from '$app/forms';

  interface Props {
    form?: ActionData;
  }

  const { form }: Props = $props();

  let isSubmitting = $state(false);
  let secretKeyInput = $state('');
  let secretVerified = $state(false);
  // Nilai secret yang TERBUKTI benar (ditangkap persis saat form verifySecret sukses submit) —
  // dipakai lagi di hidden field form registrasi. Terpisah dari secretKeyInput supaya tidak
  // ikut ke-reset kalau browser mereset field password setelah submit sukses.
  let verifiedSecretKey = $state('');

  let username = $state('');
  let fullName = $state('');
  let userType = $state('STUDENT');
  let group = $state('');
  let password = $state('');

  const userTypeOptions: SelectOption[] = [
    { value: 'STUDENT', label: 'Murid' },
    { value: 'TEACHER', label: 'Guru / Pendidik' },
    { value: 'STAFF', label: 'Staf / Tata Usaha' },
    { value: 'OTHER', label: 'Lainnya / Komite' }
  ];
</script>

<svelte:head>
  <title>Registrasi Akun — Voter</title>
</svelte:head>

<div class="min-h-screen-auth flex flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
  <div class="w-full max-w-md space-y-6">
    {#if !secretVerified}
      <!-- Gerbang: secret key -->
      <div class="text-center space-y-2">
        <div class="w-12 h-12 rounded-2xl bg-maroon-800 text-white flex items-center justify-center mx-auto shadow-sm">
          <Icon name="key" size="lg" />
        </div>
        <h2 class="text-2xl font-bold text-ink dark:text-stone-100 tracking-tight">Verifikasi Akses</h2>
        <p class="text-xs text-stone-500 dark:text-stone-400">
          Masukkan secret key untuk membuka form registrasi akun.
        </p>
      </div>

      {#if form?.error}
        <AlertBanner type="error" title="Akses Ditolak" message={form.error} />
      {/if}

      <div class="rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-6 sm:p-8 shadow-sm">
        <form
          method="POST"
          action="?/verifySecret"
          use:enhance={() => {
            isSubmitting = true;
            // Tangkap nilai yang BENAR-BENAR disubmit sekarang, sebelum reset/side-effect apa
            // pun sempat mengosongkan secretKeyInput.
            const submittedSecretKey = secretKeyInput;
            return async ({ update, result }) => {
              // reset:false — field ini masih dibutuhkan (dikirim ulang lewat hidden input)
              // di form registrasi berikutnya; reset default akan mengosongkan DOM-nya.
              await update({ reset: false });
              if (result.type === 'success') {
                verifiedSecretKey = submittedSecretKey;
                secretVerified = true;
              }
              isSubmitting = false;
            };
          }}
          class="space-y-4"
        >
          <FormGroup label="Secret Key" id="secretKey" required>
            <Input
              id="secretKey"
              name="secretKey"
              type="password"
              placeholder="••••••••••••"
              bind:value={secretKeyInput}
              leadingIcon="key"
              required
            />
          </FormGroup>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={isSubmitting}
            class="w-full gap-2 mt-2 shadow-sm font-semibold"
          >
            <Icon name="lock_open" size="sm" />
            <span>Buka Form Registrasi</span>
          </Button>
        </form>
      </div>
    {:else}
      <!-- Form registrasi — identik dengan form Tambah Pengguna di /admin/users -->
      <div class="text-center space-y-2">
        <div class="w-12 h-12 rounded-2xl bg-maroon-800 text-white flex items-center justify-center mx-auto shadow-sm">
          <Icon name="person_add" size="lg" />
        </div>
        <h2 class="text-2xl font-bold text-ink dark:text-stone-100 tracking-tight">Registrasi Akun Baru</h2>
        <p class="text-xs text-stone-500 dark:text-stone-400">Lengkapi data akun di bawah ini.</p>
      </div>

      {#if form?.error}
        <AlertBanner type="error" title="Gagal Registrasi" message={form.error} />
      {/if}

      {#if form?.success}
        <AlertBanner type="success" title="Registrasi Berhasil" message={form.message || 'Akun berhasil dibuat.'} />
      {/if}

      <div class="rounded-2xl border border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 p-6 sm:p-8 shadow-sm">
        <form
          method="POST"
          action="?/createUser"
          use:enhance={() => {
            isSubmitting = true;
            return async ({ update }) => {
              await update();
              isSubmitting = false;
            };
          }}
          class="space-y-4"
        >
          <input type="hidden" name="secretKey" value={verifiedSecretKey} />

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormGroup label="Username" id="username" required>
              <Input id="username" name="username" placeholder="murid.nama" bind:value={username} required />
            </FormGroup>

            <FormGroup label="Nama Lengkap" id="fullName" required>
              <Input id="fullName" name="fullName" placeholder="Nama murid/guru" bind:value={fullName} required />
            </FormGroup>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormGroup label="Kategori Pengguna" id="userType" required>
              <Select name="userType" options={userTypeOptions} bind:value={userType} required />
            </FormGroup>

            <FormGroup label="Rombel / Unit" id="group" required hint="Kelas atau Ruang">
              <Input id="group" name="group" placeholder="Contoh: XII MIPA 1" bind:value={group} required />
            </FormGroup>
          </div>

          <!-- Tidak ada pemilihan peran akun di sini — akun hasil registrasi mandiri SELALU
               'VOTER', dipaksa di server (lihat +page.server.ts). Akun ADMIN hanya dibuat lewat
               /admin/users oleh admin yang sudah login. -->

          <FormGroup label="Password" id="password" required>
            <Input id="password" name="password" type="text" bind:value={password} required />
          </FormGroup>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={isSubmitting}
            class="w-full gap-2 mt-2 shadow-sm font-semibold"
          >
            <Icon name="check" size="sm" />
            <span>Buat Akun</span>
          </Button>
        </form>
      </div>
    {/if}
  </div>
</div>
