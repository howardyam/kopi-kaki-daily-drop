<script setup lang="ts">
import { computed } from 'vue'
import { COPY } from '../../copy'
import type { CampaignConfig } from '../../domain/types'
import { startOfMytDayMs } from '../../domain/time'

const props = defineProps<{
  config: CampaignConfig
}>()

// Format start date dynamically from config.startDate in Malaysia Time (R1, R2)
const formattedStartDate = computed(() => {
  const ms = startOfMytDayMs(props.config.startDate)
  const datePart = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kuala_Lumpur',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(ms))
  return `${COPY.beforeStart.opensPrefix} ${datePart}, 12:00 AM MYT`
})
</script>

<template>
  <div class="stack">
    <article class="card">
      <h1 class="heading" tabindex="-1">{{ COPY.beforeStart.heading }}</h1>
      <div class="callout tabular">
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
        <span>{{ formattedStartDate }}</span>
      </div>
      <p class="desc">{{ COPY.beforeStart.description }}</p>
    </article>

    <section class="card" :aria-label="COPY.beforeStart.rewardsHeading">
      <h2 class="section-title">{{ COPY.beforeStart.rewardsHeading }}</h2>
      <ul class="tier-list">
        <li v-for="tier in config.tiers" :key="tier.name" class="tier-row">
          <div class="tier-info">
            <span class="tier-name">{{ tier.name }}</span>
            <span class="tier-reward">{{ tier.reward }}</span>
          </div>
          <span class="tier-pts tabular">{{ COPY.units.pts(tier.minPoints) }}</span>
        </li>
      </ul>
    </section>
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

.heading {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  line-height: 30px;
  letter-spacing: -0.25px;
  color: var(--text);
}

.callout {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--surface-tint);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 12px 14px;
  font-size: 15px;
  font-weight: 600;
  color: var(--text);
}

.callout-icon {
  width: 18px;
  height: 18px;
  color: var(--text-muted);
  flex-shrink: 0;
}

.desc {
  margin: 0;
  font-size: 15px;
  line-height: 22px;
  color: var(--text-muted);
}

.section-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  color: var(--text);
}

.tier-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.tier-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 0;
  border-top: 1px solid var(--border);
}

.tier-row:first-child {
  border-top: 0;
  padding-top: 0;
}

.tier-row:last-child {
  padding-bottom: 0;
}

.tier-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.tier-name {
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
  color: var(--text);
}

.tier-reward {
  font-size: 15px;
  line-height: 22px;
  color: var(--text-muted);
}

.tier-pts {
  font-size: 14px;
  font-weight: 600;
  color: var(--text);
  flex-shrink: 0;
}
</style>
