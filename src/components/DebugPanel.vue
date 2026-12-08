<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { COPY } from '../copy'
import {
  formatMytDateTimeInput,
  formatMytReadout,
  parseMytDateTimeInput,
} from '../domain/time'

const props = defineProps<{
  nowMs: number
  isSimulated: boolean
  collapsed: boolean
}>()

const emit = defineEmits<{
  applyTime: [epochMs: number]
  useRealTime: []
  resetAll: []
  'update:collapsed': [value: boolean]
}>()

const inputValue = ref(formatMytDateTimeInput(props.nowMs))
const errorMsg = ref('')

const activeReadout = computed(() => formatMytReadout(props.nowMs))

// Keep input synced when switching back to real time or on initial open
watch(
  () => props.isSimulated,
  (sim) => {
    if (!sim) {
      inputValue.value = formatMytDateTimeInput(props.nowMs)
      errorMsg.value = ''
    }
  },
)

function handleApply() {
  const parsed = parseMytDateTimeInput(inputValue.value)
  if (parsed === null) {
    errorMsg.value = 'Enter a valid Malaysia date & time.'
    return
  }
  errorMsg.value = ''
  emit('applyTime', parsed)
}

function handleRealTime() {
  errorMsg.value = ''
  emit('useRealTime')
  inputValue.value = formatMytDateTimeInput(Date.now())
}
</script>

<template>
  <aside class="debug-dock" aria-label="Developer debug panel">
    <div class="debug-inner">
      <div class="debug-header">
        <span class="debug-title">{{ COPY.debug.title }}</span>
        <button
          type="button"
          class="toggle-btn"
          :aria-expanded="!collapsed"
          @click="emit('update:collapsed', !collapsed)"
        >
          {{ collapsed ? COPY.debug.show : COPY.debug.hide }}
        </button>
      </div>

      <template v-if="!collapsed">
        <p class="debug-readout tabular">
          {{ COPY.debug.activeLabel }} {{ activeReadout }}
          <span v-if="isSimulated" class="sim-tag">(simulated)</span>
        </p>

        <form class="debug-form" @submit.prevent="handleApply">
          <label class="sr-only" for="debug-myt-input">{{ COPY.debug.inputLabel }}</label>
          <input
            id="debug-myt-input"
            v-model="inputValue"
            type="datetime-local"
            class="debug-input tabular"
          />

          <p v-if="errorMsg" class="debug-error" role="alert">{{ errorMsg }}</p>

          <div class="debug-actions">
            <button type="submit" class="btn btn--apply">
              {{ COPY.debug.apply }}
            </button>
            <button type="button" class="btn btn--ghost" @click="handleRealTime">
              {{ COPY.debug.realTime }}
            </button>
            <button type="button" class="btn btn--danger" @click="emit('resetAll')">
              {{ COPY.debug.resetAll }}
            </button>
          </div>
        </form>
      </template>
    </div>
  </aside>
</template>

<style scoped>
.debug-dock {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 30;
  display: flex;
  justify-content: center;
  padding-bottom: env(safe-area-inset-bottom);
  background: var(--debug-bg);
}

.debug-inner {
  width: 100%;
  max-width: 400px;
  background: var(--debug-bg);
  color: var(--debug-text);
  padding: 12px 16px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.debug-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.debug-title {
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  color: var(--debug-text);
}

.toggle-btn {
  min-height: 32px;
  padding: 4px 10px;
  background: transparent;
  color: var(--debug-text);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.debug-readout {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 18px;
  color: var(--debug-text);
}

.sim-tag {
  color: var(--debug-danger);
}

.debug-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.debug-input {
  width: 100%;
  min-height: 44px;
  padding: 8px 12px;
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  font-size: 16px; /* >=16px prevents iOS Safari auto-zoom (E43) */
}

.debug-error {
  margin: 0;
  font-size: 13px;
  color: var(--debug-danger);
}

.debug-actions {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.btn {
  min-height: 44px;
  padding: 8px 6px;
  border-radius: var(--radius-md);
  font-size: 14px;
  font-weight: 600;
  line-height: 18px;
  cursor: pointer;
  transition: opacity var(--motion-fast) ease-out;
}

.btn--apply {
  background: var(--debug-text);
  color: var(--debug-bg);
  border: 1px solid var(--debug-text);
}

.btn--ghost {
  background: transparent;
  color: var(--debug-text);
  border: 1px solid var(--border-strong);
}

.btn--danger {
  background: transparent;
  color: var(--debug-danger);
  border: 1px solid var(--debug-danger);
}

@media (hover: hover) {
  .btn:hover,
  .toggle-btn:hover {
    opacity: 0.88;
  }
}
</style>
