<script lang="ts">
  import { page } from '$app/state';
  import { Button, Icon, Badge, Avatar, ThemeToggle } from '../atoms';
  import type { AuthPrincipal } from '$lib/modules';

  interface Props {
    user?: AuthPrincipal | null;
  }

  const { user }: Props = $props();

  let isMobileDrawerOpen = $state(false);

  const currentPath = $derived(page.url.pathname);

  // Halaman bilik suara token (kios publik, sekali pakai) tidak butuh menu navigasi mobile
  // sama sekali, dan halaman login token tidak perlu tombol "Masuk Akun" desktop (itu untuk
  // login username/password, bukan alur token).
  const hideMobileMenu = $derived(currentPath === '/voter/vote' || currentPath === '/auth/token');
  const hideDesktopLogin = $derived(currentPath === '/auth/token');

  const adminLinks = [
    { href: '/', label: 'Beranda Publik', icon: 'home' },
    { href: '/admin/dashboard', label: 'Dashboard Analitik', icon: 'analytics' },
    { href: '/admin/elections', label: 'Kelola Pemilihan', icon: 'ballot' },
    { href: '/admin/users', label: 'Data Pengguna & DPT', icon: 'people' },
    { href: '/admin/audit-logs', label: 'Log Audit Keamanan', icon: 'verified_user' },
    { href: '/admin/settings', label: 'Pengaturan WA Blast', icon: 'settings' },
    { href: '/voter/elections', label: 'Gunakan Hak Suara', icon: 'how_to_vote' },
    { href: '/voter/history', label: 'Tanda Partisipasi', icon: 'workspace_premium' }
  ];

  const voterLinks = [
    { href: '/', label: 'Beranda Publik', icon: 'home' },
    { href: '/voter/dashboard', label: 'Ringkasan Pemilih', icon: 'dashboard' },
    { href: '/voter/elections', label: 'Bilik Suara Aktif', icon: 'how_to_vote' },
    { href: '/voter/history', label: 'Tanda Partisipasi', icon: 'workspace_premium' }
  ];

  const guestLinks = [
    { href: '/', label: 'Beranda Publik', icon: 'home' },
    { href: '/auth/login', label: 'Masuk Akun', icon: 'login' }
  ];

  const navLinks = $derived(
    user?.role === 'ADMIN' ? adminLinks : user?.role === 'VOTER' ? voterLinks : guestLinks
  );

  function closeMobileDrawer() {
    isMobileDrawerOpen = false;
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && isMobileDrawerOpen) {
      closeMobileDrawer();
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<header class="sticky top-0 z-30 w-full border-b border-sand-border dark:border-dark-border bg-white/95 dark:bg-stone-900/95 backdrop-blur-xs transition-colors">
  <div class="w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
    <!-- Brand Title (Role badge positioned neatly below Voter brand text) -->
    <div class="flex items-center gap-3">
      <a href="/" class="flex items-center gap-2.5 text-maroon-800 dark:text-maroon-400 hover:opacity-90 transition-opacity">
        <div class="w-10 h-10 rounded-xl bg-maroon-800 dark:bg-maroon-700 text-white flex items-center justify-center shadow-2xs shrink-0">
          <Icon name="how_to_vote" size="md" />
        </div>
        <div class="flex flex-col items-start justify-center">
          <span class="font-black text-lg tracking-tight text-ink dark:text-stone-100 leading-none">Voter</span>
          {#if user}
            <div class="-mt-1">
              <Badge variant={user.role === 'ADMIN' ? 'maroon' : 'stone'} size="xs" dot class="!py-0">
                {user.role === 'ADMIN' ? 'Panitia' : 'Pemilih'}
              </Badge>
            </div>
          {/if}
        </div>
      </a>
    </div>

    <!-- Desktop Right Controls (ThemeToggle & Guest Login Only — User profile removed) -->
    <div class="hidden md:flex items-center gap-3">
      <ThemeToggle />

      {#if !user && !hideDesktopLogin}
        <a href="/auth/login">
          <Button variant="primary" size="sm" class="gap-1.5 shadow-2xs font-semibold">
            <Icon name="login" size="xs" />
            <span>Masuk Akun</span>
          </Button>
        </a>
      {/if}
    </div>

    <!-- Mobile Right Controls (ThemeToggle on the LEFT of Hamburger) -->
    <div class="flex md:hidden items-center gap-2">
      <ThemeToggle />

      {#if !hideMobileMenu}
        <button
          type="button"
          onclick={() => (isMobileDrawerOpen = !isMobileDrawerOpen)}
          class="w-9 h-9 rounded-xl border border-sand-border dark:border-dark-border-subtle bg-cream-50 dark:bg-surface-dark text-ink dark:text-stone-100 hover:bg-cream-100 dark:hover:bg-dark-hover flex items-center justify-center transition-all cursor-pointer shrink-0 shadow-2xs"
          aria-label="Buka Menu Mobile"
          aria-expanded={isMobileDrawerOpen}
        >
          <Icon name={isMobileDrawerOpen ? 'close' : 'menu'} size="md" />
        </button>
      {/if}
    </div>
  </div>
</header>

<!-- Mobile Full Sidebar Drawer (Appears from the LEFT) -->
{#if isMobileDrawerOpen && !hideMobileMenu}
  <!-- Dimmed Backdrop Overlay -->
  <div
    class="md:hidden fixed inset-0 bg-stone-900/60 backdrop-blur-xs z-50 transition-opacity animate-in fade-in duration-200"
    onclick={closeMobileDrawer}
    role="button"
    tabindex="0"
    onkeydown={(event) => event.key === 'Enter' && closeMobileDrawer()}
    aria-label="Tutup menu navigasi"
  ></div>

  <!-- Full mobile sidebar drawer sliding in from the left, layout matched to desktop sidebar -->
  <aside
    class="md:hidden fixed top-0 left-0 bottom-0 w-full sm:w-80 max-h-[100dvh] bg-cream-50 dark:bg-stone-900 border-r border-sand-border dark:border-dark-border z-50 shadow-2xl flex flex-col justify-between p-4 animate-in slide-in-from-left duration-200 overflow-hidden"
  >
    <!-- Drawer Header with Logo and Close Button (shrink-0) -->
    <div class="flex items-center justify-between pb-3 mb-1 border-b border-sand-border dark:border-dark-border shrink-0">
      <div class="flex items-center gap-2.5">
        <div class="w-9 h-9 rounded-xl bg-maroon-800 dark:bg-maroon-700 text-white flex items-center justify-center shadow-2xs shrink-0">
          <Icon name="how_to_vote" size="sm" />
        </div>
        <div class="flex flex-col items-start justify-center">
          <span class="font-black text-base text-ink dark:text-stone-100 leading-none">Voter</span>
          {#if user}
            <div class="-mt-1">
              <Badge variant={user.role === 'ADMIN' ? 'maroon' : 'stone'} size="xs" dot class="!py-0">
                {user.role === 'ADMIN' ? 'Panitia' : 'Pemilih'}
              </Badge>
            </div>
          {/if}
        </div>
      </div>

      <button
        type="button"
        onclick={closeMobileDrawer}
        class="w-8 h-8 rounded-xl text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-white dark:hover:bg-surface-dark flex items-center justify-center transition-colors cursor-pointer shrink-0"
        aria-label="Tutup menu"
      >
        <Icon name="close" size="sm" />
      </button>
    </div>

    <!-- Scrollable Navigation Section (flex-1 min-h-0 overflow-y-auto overscroll-contain) -->
    <div class="flex flex-col gap-1.5 flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1 py-1">
      <!-- Category Label Matching Desktop Sidebar -->
      <div class="px-3 py-1 text-3xs font-bold uppercase tracking-wider text-stone-400 dark:text-stone-500 shrink-0">
        Menu {user?.role === 'ADMIN' ? 'Panitia' : user?.role === 'VOTER' ? 'Pemilih' : 'Publik'}
      </div>

      <!-- Navigation Links Matching Desktop Sidebar -->
      {#each navLinks as item (item.href)}
        {@const isVoterAreaForAdmin = user?.role === 'ADMIN' && (item.href === '/voter/elections' || item.href === '/voter/history')}
        {#if item.href === '/voter/elections' && user?.role === 'ADMIN'}
          <div class="my-1.5 border-t border-sand-border/80 dark:border-dark-border"></div>
          <div class="px-3 py-1 text-3xs font-bold uppercase tracking-wider text-maroon-800 dark:text-maroon-400">
            Hak Suara Panitia
          </div>
        {/if}
        {@const isActive =
          currentPath === item.href ||
          (item.href !== '/' &&
            item.href !== '/admin/dashboard' &&
            item.href !== '/voter/dashboard' &&
            currentPath.startsWith(item.href))}
        <a
          href={item.href}
          onclick={closeMobileDrawer}
          class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all duration-150 {isActive
            ? 'bg-maroon-800 dark:bg-maroon-700 text-white shadow-2xs font-semibold'
            : isVoterAreaForAdmin
              ? 'text-maroon-800 dark:text-maroon-400 bg-maroon-50/70 dark:bg-maroon-950/40 hover:bg-maroon-50 dark:hover:bg-maroon-950/70 border border-maroon-200/70 dark:border-maroon-900/60 font-semibold'
              : 'text-ink dark:text-stone-200 hover:bg-cream-100 dark:hover:bg-surface-dark text-stone-700'}"
        >
          <Icon
            name={item.icon}
            size="sm"
            class={isActive ? 'text-white' : isVoterAreaForAdmin ? 'text-maroon-800 dark:text-maroon-400' : 'text-stone-500 dark:text-stone-400'}
          />
          <span>{item.label}</span>
        </a>
      {/each}
    </div>

    <!-- Bottom Section: Profile Card & Clear Logout Button (Matching Desktop Sidebar Exactly) -->
    {#if user}
      <div class="space-y-2.5 pt-3 mt-auto border-t border-sand-border dark:border-dark-border">
        <div class="p-3 rounded-2xl bg-white dark:bg-surface-dark border border-sand-border dark:border-dark-border-subtle flex items-center gap-2.5 shadow-2xs">
          <Avatar name={user.fullName} size="sm" />
          <div class="flex flex-col min-w-0 flex-1">
            <span class="text-xs font-bold text-ink dark:text-stone-100 truncate leading-tight">{user.fullName}</span>
            <span class="text-3xs text-stone-500 dark:text-stone-400 truncate">{user.group || 'Tanpa Rombel'}</span>
          </div>
        </div>

        <!-- Clear Logout Button with Text and Icon -->
        <form method="POST" action="/auth/logout" class="w-full">
          <Button
            type="submit"
            variant="secondary"
            size="sm"
            class="w-full flex items-center justify-center gap-2 font-semibold text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/50 border border-rose-200 dark:border-rose-900/50 rounded-xl py-2 transition-colors cursor-pointer"
          >
            <Icon name="logout" size="xs" />
            <span>Keluar Akun</span>
          </Button>
        </form>
      </div>
    {:else}
      <div class="p-4 rounded-2xl bg-white dark:bg-surface-dark border border-sand-border dark:border-dark-border-subtle space-y-2.5 text-center shadow-2xs mt-auto">
        <p class="text-xs font-semibold text-ink dark:text-stone-200">Belum masuk akun</p>
        <a href="/auth/login" onclick={closeMobileDrawer} class="block">
          <Button variant="primary" size="sm" class="w-full gap-2 shadow-2xs font-semibold">
            <Icon name="login" size="xs" />
            <span>Masuk Sekarang</span>
          </Button>
        </a>
      </div>
    {/if}
  </aside>
{/if}
