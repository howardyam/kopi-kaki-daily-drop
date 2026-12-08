<script setup lang="ts">
import { COPY } from '../copy'
import type { TierSummary } from '../domain/tiers'

defineProps<{
  totalPoints: number
  summary: TierSummary
  variant?: 'ready' | 'full'
}>()
</script>

<template>
  <section class="tier-card" aria-label="Reward tier progress">
    <template v-if="summary.allUnlocked">
      <div class="tier-head">
        <h2 class="tier-title">
          {{ COPY.tiers.currentTierPrefix }} {{ summary.currentTier?.name }}
        </h2>
        <p class="tier-sub tier-sub--done">{{ COPY.tiers.allUnlocked }}</p>
      </div>
      <div class="bar-wrap">
        <div
          class="bar-track"
          role="progressbar"
          :aria-valuenow="100"
          :aria-valuemin="0"
          :aria-valuemax="100"
          :aria-label="COPY.tiers.allUnlocked"
        >
          <div class="bar-fill" style="width: 100%" />
        </div>
        <div class="bar-caption tabular">
          {{ COPY.units.pts(totalPoints) }}
        </div>
      </div>
    </template>

    <template v-else-if="variant === 'ready' && summary.nextTier">
      <div class="tier-head">
        <div class="tier-row">
          <h2 class="tier-title">
            {{ COPY.tiers.nextRewardPrefix }} {{ summary.nextTier.name }}
          </h2>
          <span class="tier-remaining tabular">
            {{ COPY.tiers.pointsToGo(summary.pointsToNext) }}
          </span>
        </div>
        <p class="tier-sub">{{ summary.nextTier.reward }}</p>
      </div>

      <div class="bar-wrap">
        <div
          class="bar-track"
          role="progressbar"
          :aria-valuenow="totalPoints"
          :aria-valuemin="0"
          :aria-valuemax="summary.nextTier.minPoints"
          :aria-label="`${totalPoints} of ${summary.nextTier.minPoints} points toward ${summary.nextTier.name}`"
        >
          <div class="bar-fill" :style="{ width: `${summary.progressPercent}%` }" />
        </div>
        <div class="bar-caption tabular">
          {{ totalPoints }} / {{ summary.nextTier.minPoints }} pts
        </div>
      </div>
    </template>

    <template v-else-if="summary.nextTier">
      <div class="tier-head">
        <h2 class="tier-title">
          {{ COPY.tiers.currentTierPrefix }}
          {{ summary.currentTier ? summary.currentTier.name : COPY.tiers.noTierYet }}
        </h2>
        <p class="tier-sub tabular">
          {{
            COPY.tiers.pointsToTier(
              summary.pointsToNext,
              summary.nextTier.name,
              summary.nextTier.reward,
            )
          }}
        </p>
      </div>

      <div class="bar-wrap">
        <div
          class="bar-track"
          role="progressbar"
          :aria-valuenow="totalPoints"
          :aria-valuemin="0"
          :aria-valuemax="summary.nextTier.minPoints"
          :aria-label="`${totalPoints} of ${summary.nextTier.minPoints} points toward ${summary.nextTier.name}`"
        >
          <div class="bar-fill" :style="{ width: `${summary.progressPercent}%` }" />
        </div>
        <div class="bar-caption tabular">
          {{ totalPoints }} / {{ summary.nextTier.minPoints }} pts
        </div>
      </div>
    </template>
  </section>
</template>

<style scoped>
.tier-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tier-head {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.tier-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.tier-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  color: var(--text);
}

.tier-remaining {
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  color: var(--text-muted);
  flex-shrink: 0;
}

.tier-sub {
  margin: 0;
  font-size: 15px;
  line-height: 22px;
  color: var(--text-muted);
}

.tier-sub--done {
  color: var(--green);
  font-weight: 600;
}

.bar-wrap {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.bar-track {
  width: 100%;
  height: 8px;
  background: var(--surface-track);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  background: var(--green);
  border-radius: var(--radius-full);
  transition: width var(--motion-bar) ease-out;
}

.bar-caption {
  text-align: right;
  font-size: 13px;
  line-height: 18px;
  color: var(--text-muted);
}
</style>
