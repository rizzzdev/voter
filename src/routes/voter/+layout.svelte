<script lang="ts">
  import type { Snippet } from 'svelte';
  import { Sidebar, Footer } from '$lib/components';

  interface Props {
    data: {
      user: any;
    };
    children?: Snippet;
  }

  const { data, children }: Props = $props();
</script>

<div class="flex-1 flex flex-col md:flex-row w-full min-h-screen-nav">
  <!-- Desktop Sidebar: Full-height, sticky to viewport bottom, separate from content footer -->
  <Sidebar role={data.user?.role === 'ADMIN' ? 'ADMIN' : 'VOTER'} user={data.user} />

  <!-- Content Container with Footer placed strictly underneath content -->
  <div class="flex-1 flex flex-col min-w-0 bg-cream-50 dark:bg-canvas-dark transition-colors">
    <div class="flex-1">
      {#if children}
        {@render children()}
      {/if}
    </div>
    <Footer />
  </div>
</div>
