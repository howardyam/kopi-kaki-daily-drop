<script setup lang="ts">
import { COPY } from '../copy'

defineProps<{
  campaignName: string
  dayNumber?: number | null
  totalDays?: number
}>()
</script>

<template>
  <header class="app-header">
    <div class="brand">
      <svg
        class="brand-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
        <line x1="6" y1="2" x2="6" y2="4" />
        <line x1="10" y1="2" x2="10" y2="4" />
        <line x1="14" y1="2" x2="14" y2="4" />
      </svg>
      <span class="brand-name">{{ campaignName }}</span>
    </div>
    <span v-if="dayNumber && totalDays" class="day-counter tabular">
      {{ COPY.dayCounter(dayNumber, totalDays) }}
    </span>
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 4px 0;
}

.brand {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.brand-icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  color: var(--text);
}

.brand-name {
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  color: var(--text);
}

.day-counter {
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  color: var(--text-muted);
  flex-shrink: 0;
}
</style>
