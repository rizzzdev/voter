<script lang="ts">
  import '../app.css';
  import type { Snippet } from 'svelte';
  import { Navbar } from '$lib/components';

  interface Props {
    data: {
      user: any;
    };
    children?: Snippet;
  }

  const { data, children }: Props = $props();
</script>

<div class="min-h-screen flex flex-col bg-cream-50 dark:bg-canvas-dark text-ink dark:text-stone-100 transition-colors duration-200">
  <Navbar user={data.user} />

  <main class="flex-1 flex flex-col min-w-0">
    {#if children}
      {@render children()}
    {/if}
  </main>
</div>
