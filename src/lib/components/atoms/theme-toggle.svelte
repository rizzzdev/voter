<script lang="ts">
  import { onMount } from 'svelte';
  import Icon from './icon.svelte';

  interface Props {
    class?: string;
  }

  const { class: className = '' }: Props = $props();

  let isDark = $state(false);

  onMount(() => {
    isDark = document.documentElement.classList.contains('dark');
  });

  function toggleTheme() {
    isDark = !isDark;
    if (isDark) {
      document.documentElement.classList.add('dark');
      try {
        localStorage.setItem('theme', 'dark');
      } catch (_) {}
    } else {
      document.documentElement.classList.remove('dark');
      try {
        localStorage.setItem('theme', 'light');
      } catch (_) {}
    }
  }
</script>

<button
  type="button"
  onclick={toggleTheme}
  class="w-9 h-9 rounded-xl border border-sand-border dark:border-dark-border-subtle bg-cream-50 dark:bg-surface-dark text-ink dark:text-stone-100 hover:bg-cream-100 dark:hover:bg-dark-hover flex items-center justify-center transition-all cursor-pointer shrink-0 shadow-2xs {className}"
  aria-label={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
  title={isDark ? 'Mode Terang' : 'Mode Gelap'}
>
  <Icon
    name={isDark ? 'light_mode' : 'dark_mode'}
    size="sm"
    class={isDark ? 'text-amber-400' : 'text-stone-600'}
  />
</button>
