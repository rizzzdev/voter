<script lang="ts">
  import { onMount } from 'svelte';
  import { Icon } from '../atoms';

  interface Props {
    targetDate?: Date | string;
    startDate?: Date | string;
    endDate?: Date | string;
    label?: string;
    class?: string;
  }

  const {
    targetDate,
    startDate,
    endDate,
    label,
    class: className = ''
  }: Props = $props();

  type TimerPhase = 'UPCOMING' | 'ONGOING' | 'ENDED';

  let phase = $state<TimerPhase>('ONGOING');
  let computedLabel = $state('');
  let timeData = $state({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  function calculateTime() {
    const now = Date.now();

    const startMs = startDate ? (typeof startDate === 'string' ? new Date(startDate).getTime() : startDate.getTime()) : null;
    const endMs = endDate
      ? (typeof endDate === 'string' ? new Date(endDate).getTime() : endDate.getTime())
      : targetDate
        ? (typeof targetDate === 'string' ? new Date(targetDate).getTime() : targetDate.getTime())
        : null;

    let diff = 0;

    if (startMs && now < startMs) {
      phase = 'UPCOMING';
      computedLabel = label || 'Dimulai Dalam';
      diff = Math.max(0, startMs - now);
    } else if (endMs && now <= endMs) {
      phase = 'ONGOING';
      computedLabel = label || 'Berakhir Dalam';
      diff = Math.max(0, endMs - now);
    } else if (endMs && now > endMs) {
      phase = 'ENDED';
      computedLabel = label || 'Berakhir Sejak';
      diff = Math.max(0, now - endMs);
    } else {
      phase = 'ONGOING';
      computedLabel = label || 'Batas Waktu';
      diff = 0;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    timeData = { days, hours, minutes, seconds };
  }

  onMount(() => {
    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  });
</script>

<div
  class="inline-flex items-center gap-2.5 rounded-xl border border-sand-border dark:border-dark-border bg-cream-50 dark:bg-stone-900 px-4 py-2 text-ink dark:text-stone-100 shadow-2xs {className}"
>
  <div
    class="flex items-center gap-1.5 text-xs font-semibold {phase === 'UPCOMING'
      ? 'text-amber-700 dark:text-amber-400'
      : phase === 'ENDED'
        ? 'text-stone-600 dark:text-stone-400'
        : 'text-maroon-800 dark:text-maroon-400'}"
  >
    <Icon
      name={phase === 'UPCOMING' ? 'schedule' : phase === 'ENDED' ? 'history' : 'timer'}
      size="sm"
    />
    <span>{computedLabel}:</span>
  </div>

  <div class="flex items-center gap-1.5 text-xs font-mono font-bold">
    {#if timeData.days > 0}
      <span class="px-1.5 py-0.5 rounded bg-white dark:bg-surface-dark border border-sand-border dark:border-dark-border-subtle">
        {timeData.days}h
      </span>
      <span>:</span>
    {/if}
    <span class="px-1.5 py-0.5 rounded bg-white dark:bg-surface-dark border border-sand-border dark:border-dark-border-subtle">
      {String(timeData.hours).padStart(2, '0')}j
    </span>
    <span>:</span>
    <span class="px-1.5 py-0.5 rounded bg-white dark:bg-surface-dark border border-sand-border dark:border-dark-border-subtle">
      {String(timeData.minutes).padStart(2, '0')}m
    </span>
    <span>:</span>
    <span
      class="px-1.5 py-0.5 rounded bg-white dark:bg-surface-dark border border-sand-border dark:border-dark-border-subtle {phase ===
      'ENDED'
        ? 'text-stone-500 dark:text-stone-400'
        : 'text-maroon-800 dark:text-maroon-400'}"
    >
      {String(timeData.seconds).padStart(2, '0')}d
    </span>

    {#if phase === 'ENDED'}
      <span class="text-3xs font-sans text-stone-500 dark:text-stone-400 font-semibold ml-0.5">
        lalu
      </span>
    {/if}
  </div>
</div>
