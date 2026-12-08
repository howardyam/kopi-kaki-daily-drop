<script setup lang="ts">
import { COPY } from '../../copy'
import type { TierSummary } from '../../domain/tiers'
import UnlockedRewardsCard from '../UnlockedRewardsCard.vue'

defineProps<{
  totalPoints: number
  tierSummary: TierSummary
}>()
</script>

<template>
  <div class="stack">
    <article class="card">
      <div class="head-copy">
        <h1 class="heading" tabindex="-1">{{ COPY.ended.heading }}</h1>
        <p class="subtitle">{{ COPY.ended.subtitle }}</p>
      </div>

      <div class="final-band">
        <div class="final-stat">
          <span class="final-val tabular">{{ COPY.units.pts(totalPoints) }}</span>
          <span class="final-label">{{ COPY.ended.finalPoints }}</span>
        </div>
        <div class="final-stat">
          <span class="final-val">
            {{ tierSummary.currentTier ? tierSummary.currentTier.name : COPY.tiers.noTierYet }}
          </span>
          <span class="final-label">{{ COPY.ended.finalTier }}</span>
        </div>
      </div>
    </article>

    <UnlockedRewardsCard
      :unlocked-tiers="tierSummary.unlockedTiers"
      :empty-text="COPY.ended.noRewards"
      :footnote="COPY.ended.counterHint"
    />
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

.head-copy {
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

.subtitle {
  margin: 0;
  font-size: 15px;
  line-height: 22px;
  color: var(--text-muted);
}

.final-band {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  background: var(--surface-tint);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 14px 16px;
}

.final-stat {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.final-val {
  font-size: 20px;
  font-weight: 700;
  line-height: 26px;
  color: var(--text);
}

.final-label {
  font-size: 14px;
  line-height: 20px;
  color: var(--text-muted);
}
</style>
