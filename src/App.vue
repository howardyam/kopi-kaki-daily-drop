<script setup lang="ts">
import rawCampaign from './config/campaign.json'
</script>

<template>
  <main class="shell">
    <header class="brand-bar">
      <h1 class="brand-name">{{ rawCampaign.campaign }}</h1>
    </header>
    <section class="card">
      <p class="status">Skeleton ready. Logic and screens come next.</p>
    </section>
  </main>
</template>

<style scoped>
.shell {
  max-width: 420px;
  margin: 0 auto;
  padding: 20px 16px 32px;
}

.brand-bar {
  margin-bottom: 16px;
}

.brand-name {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: var(--text);
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 20px;
}

.status {
  margin: 0;
  color: var(--text-muted);
}
</style>
