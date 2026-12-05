<script lang="ts">
  interface Props {
    class?: string;
  }

  const { class: className = '' }: Props = $props();
</script>

<footer class="border-t border-sand-border dark:border-dark-border bg-white dark:bg-stone-900 py-6 px-4 sm:px-6 lg:px-8 text-xs text-stone-500 dark:text-stone-400 mt-auto transition-colors {className}">
  <div class="w-full flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
    <div>
      <p class="font-bold text-ink dark:text-stone-200">Voter — Sistem E-Voting & Bilik Suara Digital</p>
      <p class="text-2xs text-stone-400 dark:text-stone-500 mt-0.5">Platform pemilihan digital yang aman, transparan, dan terverifikasi.</p>
    </div>
    <div class="text-2xs text-stone-400 dark:text-stone-500">
      &copy; {new Date().getFullYear()} Voter. Hak Cipta Dilindungi.
    </div>
  </div>
</footer>
