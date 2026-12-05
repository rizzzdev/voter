<script lang="ts">
  interface Props {
    src?: string | null;
    alt?: string;
    name?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    class?: string;
  }

  const { src, alt = '', name = '', size = 'md', class: className = '' }: Props = $props();

  let hasError = $state(false);

  const initials = $derived(
    name
      ? name
          .split(' ')
          .map((namePart) => namePart[0])
          .slice(0, 2)
          .join('')
          .toUpperCase()
      : '?'
  );

  const sizeClasses = {
    sm: 'w-7 h-7 text-3xs',
    md: 'w-10 h-10 text-xs',
    lg: 'w-14 h-14 text-base font-semibold',
    xl: 'w-20 h-20 text-xl font-bold'
  };
</script>

<div
  class="relative inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 border border-sand-border bg-cream-50 text-maroon-800 font-medium select-none {sizeClasses[size]} {className}"
>
  {#if src && !hasError}
    <img
      {src}
      {alt}
      class="w-full h-full object-cover"
      onerror={() => (hasError = true)}
    />
  {:else}
    <span>{initials}</span>
  {/if}
</div>
