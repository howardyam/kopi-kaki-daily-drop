<script setup lang="ts">
import { COPY } from '../copy'

defineProps<{
  streak: number
  totalPoints: number
}>()
</script>

<template>
  <section class="stat-grid" aria-label="Your progress">
    <article class="stat-card">
      <div class="stat-value-row">
        <svg
          class="flame-icon"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M12.7 2.4c.4 2.4-.9 4.5-2.4 6-1.4 1.4-2.8 2.8-2.8 5.2a4.5 4.5 0 0 0 9 0c0-2-.9-3.6-1.9-5-.3 1-.9 1.7-1.6 2-.3-2.5-.2-5.3-.3-8.2Z"
          />
          <path
            d="M12 22c-3.9 0-7-3-7-6.9 0-3 1.8-5.1 3.5-6.9C10 6.6 11.4 5 11.5 2c0-.5.6-.8 1-.4 2.4 2 4.1 4.4 4.8 6.8.3-1 .8-1.8 1.2-2.2.3-.3.9-.1.9.4.3 2 .6 3.8.6 5.5 0 5.5-3.6 9.9-8 9.9Z"
            opacity="0.22"
          />
        </svg>
        <span class="stat-value stat-value--amber tabular">{{ COPY.units.days(streak) }}</span>
      </div>
      <span class="stat-label">{{ COPY.ready.streakLabel }}</span>
    </article>

    <article class="stat-card">
      <span class="stat-value tabular">{{ COPY.units.pts(totalPoints) }}</span>
      <span class="stat-label">{{ COPY.ready.totalLabel }}</span>
    </article>
  </section>
</template>

<style scoped>
.stat-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.stat-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stat-value-row {
  display: flex;
  align-items: center;
  gap: 4px;
}

.flame-icon {
  width: 20px;
  height: 20px;
  color: var(--amber);
  flex-shrink: 0;
}

.stat-value {
  font-size: 22px;
  font-weight: 700;
  line-height: 28px;
  letter-spacing: -0.2px;
  color: var(--text);
}

.stat-value--amber {
  color: var(--amber);
}

.stat-label {
  font-size: 15px;
  line-height: 22px;
  color: var(--text-muted);
}
</style>
