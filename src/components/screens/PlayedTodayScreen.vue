<script setup lang="ts">
import { COPY } from '../../copy'
import type { PlayRecord } from '../../domain/types'
import type { TierSummary } from '../../domain/tiers'
import StatPair from '../StatPair.vue'
import TierProgressCard from '../TierProgressCard.vue'
import UnlockedRewardsCard from '../UnlockedRewardsCard.vue'

defineProps<{
  play: PlayRecord
  totalPoints: number
  streak: number
  tierSummary: TierSummary
  nextDropMs: number | null
}>()
</script>

<template>
  <div class="stack">
    <article class="card">
      <div class="title-row">
        <svg
          class="done-icon"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.3 7.7-5 5a1 1 0 0 1-1.4 0l-2.2-2.2a1 1 0 1 1 1.4-1.4l1.5 1.5 4.3-4.3a1 1 0 0 1 1.4 1.4Z"
          />
        </svg>
        <h1 class="heading" tabindex="-1">{{ COPY.playedToday.heading }}</h1>
      </div>

      <p class="score-line tabular">
        {{ COPY.playedToday.scoreSummary(play.points, play.correctCount, play.totalQuestions) }}
      </p>

      <div class="next-callout">
        <svg
          class="callout-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <polyline points="12 7 12 12 15 14" />
        </svg>
        <span>{{ nextDropMs !== null ? COPY.results.nextDrop : COPY.results.finalDay }}</span>
      </div>
    </article>

    <StatPair :streak="streak" :total-points="totalPoints" />

    <TierProgressCard :total-points="totalPoints" :summary="tierSummary" variant="full" />

    <UnlockedRewardsCard :unlocked-tiers="tierSummary.unlockedTiers" />
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.title-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.done-icon {
  width: 24px;
  height: 24px;
  margin-top: 2px;
  color: var(--green);
  flex-shrink: 0;
}

.heading {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  line-height: 28px;
  letter-spacing: -0.2px;
  color: var(--text);
}

.score-line {
  margin: 0;
  font-size: 15px;
  line-height: 22px;
  color: var(--text-muted);
}

.next-callout {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--surface-tint);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 12px 14px;
  font-size: 15px;
  line-height: 22px;
  color: var(--text-muted);
}

.callout-icon {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}
</style>
