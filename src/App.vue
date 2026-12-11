<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { COPY } from './copy'
import { useClock } from './composables/useClock'
import { useGame } from './composables/useGame'
import AppHeader from './components/AppHeader.vue'
import BeforeStartScreen from './components/screens/BeforeStartScreen.vue'
import ReadyScreen from './components/screens/ReadyScreen.vue'
import QuizScreen from './components/screens/QuizScreen.vue'
import ResultsScreen from './components/screens/ResultsScreen.vue'
import PlayedTodayScreen from './components/screens/PlayedTodayScreen.vue'
import EndedScreen from './components/screens/EndedScreen.vue'
import DebugPanel from './components/DebugPanel.vue'

const clock = useClock()
const game = useGame(clock.nowMs)
const mainRef = ref<HTMLElement | null>(null)
const debugCollapsed = ref(false)

// R6 / E37: Move keyboard & screen-reader focus to the new screen's heading on transition
watch(
  () => game.screen.value,
  async (nextScreen) => {
    if (nextScreen === 'quiz') return // QuizScreen manages focus per question
    await nextTick()
    const heading = mainRef.value?.querySelector<HTMLElement>('h1[tabindex="-1"]')
    heading?.focus()
  },
)
</script>

<template>
  <div
    class="app-shell"
    :class="{
      'app-shell--debug-open': clock.isDebugMode.value && !debugCollapsed,
      'app-shell--debug-min': clock.isDebugMode.value && debugCollapsed,
    }"
  >
    <div v-if="!game.storageAvailable" class="storage-banner" role="status">
      {{ COPY.storageNotice }}
    </div>

    <AppHeader
      v-if="game.screen.value !== 'quiz'"
      :campaign-name="game.config.campaign"
      :day-number="game.dayNumber.value"
      :total-days="game.totalDays"
    />

    <main ref="mainRef" class="app-main">
      <Transition name="screen-fade" mode="out-in">
        <BeforeStartScreen
          v-if="game.screen.value === 'before'"
          key="before"
          :config="game.config"
        />

        <ReadyScreen
          v-else-if="game.screen.value === 'ready'"
          key="ready"
          :streak="game.displayStreak.value"
          :total-points="game.totalPoints.value"
          :question-count="game.activeQuestionSet.value?.questions.length ?? 3"
          :seconds-per-question="game.config.secondsPerQuestion"
          :tier-summary="game.tierSummary.value"
          :is-weekend="game.isWeekendToday.value"
          @start="game.startQuiz"
        />

        <QuizScreen
          v-else-if="game.screen.value === 'quiz' && game.activeSession.value && game.activeQuestionSet.value"
          key="quiz"
          :session="game.activeSession.value"
          :question-set="game.activeQuestionSet.value"
          :seconds-per-question="game.config.secondsPerQuestion"
          :remaining-ms="game.remainingMs.value"
          @answer="game.selectOption"
          @next="game.nextQuestion"
        />

        <ResultsScreen
          v-else-if="game.screen.value === 'results' && game.todayPlay.value"
          key="results"
          :play="game.todayPlay.value"
          :total-points="game.totalPoints.value"
          :tier-summary="game.tierSummary.value"
          :next-drop-ms="game.nextDropMs.value"
        />

        <PlayedTodayScreen
          v-else-if="game.screen.value === 'played' && game.todayPlay.value"
          key="played"
          :play="game.todayPlay.value"
          :total-points="game.totalPoints.value"
          :streak="game.displayStreak.value"
          :tier-summary="game.tierSummary.value"
          :next-drop-ms="game.nextDropMs.value"
        />

        <EndedScreen
          v-else
          key="ended"
          :total-points="game.totalPoints.value"
          :tier-summary="game.tierSummary.value"
        />
      </Transition>
    </main>

    <DebugPanel
      v-if="clock.isDebugMode.value"
      v-model:collapsed="debugCollapsed"
      :now-ms="clock.nowMs.value"
      :is-simulated="clock.isSimulated.value"
      @apply-time="clock.setSimulatedTime"
      @use-real-time="clock.useRealTime"
      @reset-all="game.resetAllProgress"
    />
  </div>
</template>

<style scoped>
.app-shell {
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
  padding: 20px 16px 32px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.app-shell--debug-open {
  padding-bottom: 230px;
}

.app-shell--debug-min {
  padding-bottom: 76px;
}

.storage-banner {
  background: var(--amber-tint);
  border: 1px solid var(--amber);
  border-radius: var(--radius-md);
  padding: 10px 12px;
  font-size: 13px;
  line-height: 18px;
  color: var(--text);
}

.app-main {
  display: flex;
  flex-direction: column;
}

.screen-fade-enter-active,
.screen-fade-leave-active {
  transition: opacity var(--motion-screen) ease-out;
}

.screen-fade-enter-from,
.screen-fade-leave-to {
  opacity: 0;
}
</style>
