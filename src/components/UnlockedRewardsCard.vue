<script setup lang="ts">
import { COPY } from '../copy'
import type { UnlockedTier } from '../domain/types'

defineProps<{
  unlockedTiers: ReadonlyArray<UnlockedTier>
  emptyText?: string
  footnote?: string
}>()
</script>

<template>
  <section class="rewards-card" :aria-label="COPY.tiers.unlockedHeading">
    <h2 class="rewards-title">{{ COPY.tiers.unlockedHeading }}</h2>

    <ul v-if="unlockedTiers.length > 0" class="rewards-list">
      <li v-for="tier in unlockedTiers" :key="tier.name" class="reward-row">
        <div class="reward-left">
          <svg
            class="check-icon"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.3 7.7-5 5a1 1 0 0 1-1.4 0l-2.2-2.2a1 1 0 1 1 1.4-1.4l1.5 1.5 4.3-4.3a1 1 0 0 1 1.4 1.4Z"
            />
          </svg>
          <div class="reward-text">
            <span class="reward-name">{{ tier.name }}</span>
            <span class="reward-desc">{{ tier.reward }}</span>
          </div>
        </div>
        <span class="reward-badge">{{ COPY.tiers.unlockedBadge }}</span>
      </li>
    </ul>

    <p v-else class="rewards-empty">{{ emptyText ?? COPY.tiers.noRewardsYet }}</p>

    <p v-if="footnote && unlockedTiers.length > 0" class="rewards-footnote">{{ footnote }}</p>
  </section>
</template>

<style scoped>
.rewards-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.rewards-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  color: var(--text);
}

.rewards-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}

.reward-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 0;
  border-top: 1px solid var(--border);
}

.reward-row:first-child {
  border-top: 0;
  padding-top: 0;
}

.reward-row:last-child {
  padding-bottom: 0;
}

.reward-left {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  min-width: 0;
}

.check-icon {
  width: 20px;
  height: 20px;
  margin-top: 2px;
  color: var(--green);
  flex-shrink: 0;
}

.reward-text {
  display: flex;
  flex-direction: column;
}

.reward-name {
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
  color: var(--text);
}

.reward-desc {
  font-size: 15px;
  line-height: 22px;
  color: var(--text-muted);
}

.reward-badge {
  font-size: 14px;
  font-weight: 600;
  color: var(--green);
  flex-shrink: 0;
}

.rewards-empty {
  margin: 0;
  font-size: 15px;
  line-height: 22px;
  color: var(--text-muted);
}

.rewards-footnote {
  margin: 4px 0 0;
  padding-top: 12px;
  border-top: 1px solid var(--border);
  font-size: 13px;
  line-height: 18px;
  color: var(--text-muted);
}
</style>
