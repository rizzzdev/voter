<script lang="ts">
  interface Props {
    name: string;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    class?: string;
  }

  const { name, size = 'md', class: className = '' }: Props = $props();

  const sizeClasses = {
    xs: 'text-sm',
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl'
  };
</script>

<span class="material-symbols select-none {sizeClasses[size]} {className}" aria-hidden="true">
  {name}
</span>
