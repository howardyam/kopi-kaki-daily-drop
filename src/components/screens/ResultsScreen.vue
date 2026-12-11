<script setup lang="ts">
import { computed } from 'vue'
import { COPY } from '../../copy'
import type { PlayRecord } from '../../domain/types'
import type { TierSummary } from '../../domain/tiers'
import StatPair from '../StatPair.vue'
import TierProgressCard from '../TierProgressCard.vue'
import UnlockedRewardsCard from '../UnlockedRewardsCard.vue'

const props = defineProps<{
  play: PlayRecord
  totalPoints: number
  tierSummary: TierSummary
  nextDropMs: number | null
}>()

const basePoints = computed(() => props.play.answerPoints + props.play.bonusPoints)
const streakMult = computed(() => props.play.streakMultiplier ?? props.play.multiplier)
const weekendMult = computed(() => props.play.weekendMultiplier ?? 1)
const isWeekendPlay = computed(() => weekendMult.value > 1)
const isCapped = computed(() => Boolean(props.play.multiplierCapped))
</script>

<template>
  <div class="stack">
    <article class="card">
      <div class="score-head">
        <h1 class="heading" tabindex="-1">{{ COPY.results.heading }}</h1>
        <div class="big-score">
          <span class="big-score-val tabular">+{{ COPY.units.pts(play.points) }}</span>
          <span class="big-score-label">{{ COPY.results.earnedToday }}</span>
        </div>
      </div>

      <dl class="breakdown">
        <div class="breakdown-row">
          <dt>{{ COPY.results.correctRow(play.correctCount, play.totalQuestions) }}</dt>
          <dd class="tabular">{{ COPY.units.pts(play.answerPoints) }}</dd>
        </div>

        <div class="breakdown-row">
          <dt>{{ COPY.results.bonusRow(play.totalQuestions) }}</dt>
          <dd class="tabular" :class="{ 'val--green': play.bonusPoints > 0 }">
            {{ play.bonusPoints > 0 ? `+${play.bonusPoints} pts` : '0 pts' }}
          </dd>
        </div>

        <template v-if="isWeekendPlay">
          <div class="breakdown-row">
            <dt>{{ COPY.results.streakMultiplierLabel(play.streak) }}</dt>
            <dd class="tabular">×{{ streakMult }}</dd>
          </div>

          <div class="breakdown-row">
            <dt>{{ COPY.results.weekendRow }}</dt>
            <dd class="tabular val--amber">×{{ weekendMult }}</dd>
          </div>

          <div class="breakdown-row">
            <dt>{{ COPY.results.totalMultiplierRow(play.multiplier, isCapped) }}</dt>
            <dd class="tabular val--green">
              {{ basePoints }} → {{ COPY.units.pts(play.points) }}
            </dd>
          </div>
        </template>

        <div v-else class="breakdown-row">
          <dt>{{ COPY.results.multiplierRow(play.streak, play.multiplier) }}</dt>
          <dd class="tabular">
            <template v-if="play.multiplier > 1">
              {{ basePoints }} → {{ COPY.units.pts(play.points) }}
            </template>
            <template v-else>
              ×1 ({{ COPY.units.pts(play.points) }})
            </template>
          </dd>
        </div>
      </dl>
    </article>

    <StatPair :streak="play.streak" :total-points="totalPoints" />

    <TierProgressCard :total-points="totalPoints" :summary="tierSummary" variant="full" />

    <UnlockedRewardsCard :unlocked-tiers="tierSummary.unlockedTiers" />

    <footer class="notice-footer">
      <svg
        class="notice-icon"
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
    </footer>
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
  gap: 16px;
}

.score-head {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.heading {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  line-height: 28px;
  letter-spacing: -0.2px;
  color: var(--text);
}

.big-score {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: wrap;
}

.big-score-val {
  font-size: 32px;
  font-weight: 700;
  line-height: 38px;
  letter-spacing: -0.5px;
  color: var(--green);
}

.big-score-label {
  font-size: 15px;
  line-height: 22px;
  color: var(--text-muted);
}

.breakdown {
  margin: 0;
  padding-top: 12px;
  border-top: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.breakdown-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  font-size: 14px;
  line-height: 20px;
}

.breakdown-row dt {
  color: var(--text-muted);
  font-weight: 400;
}

.breakdown-row dd {
  margin: 0;
  color: var(--text);
  font-weight: 600;
  flex-shrink: 0;
}

.val--green {
  color: var(--green) !important;
}

.val--amber {
  color: var(--amber) !important;
}

.notice-footer {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--surface-tint);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 12px 16px;
  font-size: 15px;
  line-height: 22px;
  color: var(--text-muted);
}

.notice-icon {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}
</style>
