<script lang="ts">
  import { page } from '$app/state';
  import { Icon, Avatar, Badge, Button } from '../atoms';
  import type { AuthPrincipal } from '$lib/modules';

  interface Props {
    role: 'ADMIN' | 'VOTER';
    user?: AuthPrincipal | null;
    class?: string;
  }

  const { role, user, class: className = '' }: Props = $props();

  const currentPath = $derived(page.url.pathname);

  const adminLinks = [
    { href: '/admin/dashboard', label: 'Dashboard Analitik', icon: 'analytics' },
    { href: '/admin/elections', label: 'Kelola Pemilihan', icon: 'ballot' },
    { href: '/admin/users', label: 'Data Pengguna & DPT', icon: 'people' },
    { href: '/admin/audit-logs', label: 'Log Audit Keamanan', icon: 'verified_user' },
    { href: '/admin/settings', label: 'Pengaturan WA Blast', icon: 'settings' },
    { href: '/voter/elections', label: 'Gunakan Hak Suara', icon: 'how_to_vote' },
    { href: '/voter/history', label: 'Tanda Partisipasi', icon: 'workspace_premium' }
  ];

  const voterLinks = [
    { href: '/voter/dashboard', label: 'Ringkasan Pemilih', icon: 'dashboard' },
    { href: '/voter/elections', label: 'Bilik Suara Aktif', icon: 'how_to_vote' },
    { href: '/voter/history', label: 'Tanda Partisipasi', icon: 'workspace_premium' }
  ];

  const links = $derived(role === 'ADMIN' ? adminLinks : voterLinks);
</script>

<aside
  class="w-64 shrink-0 border-r border-sand-border dark:border-dark-border bg-cream-50 dark:bg-stone-900 h-screen-nav max-h-[calc(100dvh-4rem)] sticky top-16 hidden md:flex flex-col justify-between p-4 overflow-hidden transition-colors {className}"
>
  <div class="flex flex-col gap-1.5 flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1">
    <div class="px-3 py-1.5 text-3xs font-bold uppercase tracking-wider text-stone-400 dark:text-stone-500 shrink-0">
      Menu {role === 'ADMIN' ? 'Panitia' : 'Pemilih'}
    </div>

    {#each links as item (item.href)}
      {@const isVoterAreaForAdmin = role === 'ADMIN' && (item.href === '/voter/elections' || item.href === '/voter/history')}
      {#if item.href === '/voter/elections' && role === 'ADMIN'}
        <div class="my-1.5 border-t border-sand-border/80 dark:border-dark-border"></div>
        <div class="px-3 py-1 text-3xs font-bold uppercase tracking-wider text-maroon-800 dark:text-maroon-400">
          Hak Suara Panitia
        </div>
      {/if}
      {@const isActive =
        currentPath === item.href ||
        (item.href !== '/admin/dashboard' &&
          item.href !== '/voter/dashboard' &&
          currentPath.startsWith(item.href))}
      <a
        href={item.href}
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

  <!-- Bottom Section: Profile Card & Clear Logout Button (No Ornaments) -->
  {#if user}
    <div class="space-y-2.5 pt-3 border-t border-sand-border dark:border-dark-border shrink-0">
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
  {/if}
</aside>
