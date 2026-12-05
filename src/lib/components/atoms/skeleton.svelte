<script lang="ts">
  interface Props {
    class?: string;
    width?: string;
    height?: string;
    rounded?: 'sm' | 'md' | 'lg' | 'full';
  }

  const { class: className = '', width = 'w-full', height = 'h-4', rounded = 'md' }: Props = $props();

  const roundedClasses = {
    sm: 'rounded',
    md: 'rounded-lg',
    lg: 'rounded-xl',
    full: 'rounded-full'
  };
</script>

<div
  class="animate-pulse bg-cream-200 {width} {height} {roundedClasses[rounded]} {className}"
  aria-hidden="true"
></div>
