<script setup lang="ts">
import { COPY } from '../../copy'
import type { TierSummary } from '../../domain/tiers'
import StatPair from '../StatPair.vue'
import TierProgressCard from '../TierProgressCard.vue'

defineProps<{
  streak: number
  totalPoints: number
  questionCount: number
  secondsPerQuestion: number
  tierSummary: TierSummary
  isWeekend?: boolean
}>()

const emit = defineEmits<{
  start: []
}>()
</script>

<template>
  <div class="stack">
    <StatPair :streak="streak" :total-points="totalPoints" />

    <article class="hero-card">
      <div class="hero-copy">
        <h1 class="heading" tabindex="-1">{{ COPY.ready.heading }}</h1>
        <p class="meta tabular">
          {{ COPY.ready.meta(questionCount, secondsPerQuestion) }}
        </p>
        <p v-if="isWeekend" class="weekend-banner">
          {{ COPY.ready.weekendBanner }}
        </p>
      </div>

      <button type="button" class="primary-btn" @click="emit('start')">
        {{ COPY.ready.cta }}
      </button>
    </article>

    <TierProgressCard :total-points="totalPoints" :summary="tierSummary" variant="ready" />
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.hero-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.hero-copy {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.heading {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  line-height: 30px;
  letter-spacing: -0.25px;
  color: var(--text);
}

.meta {
  margin: 0;
  font-size: 15px;
  line-height: 22px;
  color: var(--text-muted);
}

.weekend-banner {
  margin: 8px 0 0;
  padding: 8px 12px;
  background: var(--amber-tint);
  border: 1px solid var(--amber);
  border-radius: var(--radius-md);
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  color: var(--amber);
}

.primary-btn {
  width: 100%;
  min-height: 52px;
  padding: 12px 20px;
  border: 0;
  border-radius: var(--radius-md);
  background: var(--primary);
  color: var(--on-primary);
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
  cursor: pointer;
  transition: opacity var(--motion-fast) ease-out;
}

@media (hover: hover) {
  .primary-btn:hover {
    opacity: 0.92;
  }
}

.primary-btn:active {
  opacity: 0.82;
}
</style>
