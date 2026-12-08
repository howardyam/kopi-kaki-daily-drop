<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { COPY } from '../../copy'
import { POINTS_PER_CORRECT } from '../../domain/rules'
import type { ActiveSession, QuestionSet } from '../../domain/types'

const props = defineProps<{
  session: ActiveSession
  questionSet: QuestionSet
  secondsPerQuestion: number
  remainingMs: number
}>()

const emit = defineEmits<{
  answer: [optionIndex: number]
  next: []
}>()

const questionHeadingRef = ref<HTMLHeadingElement | null>(null)
const optionRefs = ref<HTMLButtonElement[]>([])
const nextBtnRef = ref<HTMLButtonElement | null>(null)
const announcement = ref('')

function setOptionRef(el: unknown, index: number) {
  if (el instanceof HTMLButtonElement) {
    optionRefs.value[index] = el
  }
}

function focusOption(index: number) {
  const count = currentQuestion.value?.options.length ?? 0
  if (count === 0) return
  const wrapped = ((index % count) + count) % count
  optionRefs.value[wrapped]?.focus()
}

// R6 / E37: Arrow keys cycle smoothly inside the answer options (never leaving the app)
function onHeadingKeydown(event: KeyboardEvent) {
  if (props.session.awaitingNext) return
  const count = currentQuestion.value?.options.length ?? 0
  if (count === 0) return
  if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
    event.preventDefault()
    focusOption(0)
  } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
    event.preventDefault()
    focusOption(count - 1)
  }
}

function onOptionKeydown(event: KeyboardEvent, index: number) {
  if (props.session.awaitingNext) return
  const count = currentQuestion.value?.options.length ?? 0
  if (count === 0) return
  switch (event.key) {
    case 'ArrowDown':
    case 'ArrowRight':
      event.preventDefault()
      focusOption(index + 1)
      break
    case 'ArrowUp':
    case 'ArrowLeft':
      event.preventDefault()
      focusOption(index - 1)
      break
    case 'Home':
      event.preventDefault()
      focusOption(0)
      break
    case 'End':
      event.preventDefault()
      focusOption(count - 1)
      break
  }
}

const totalQuestions = computed(() => props.questionSet.questions.length)
const currentQuestion = computed(() => props.questionSet.questions[props.session.questionIndex])
const currentAnswer = computed(
  () => props.session.answers.find((a) => a.questionIndex === props.session.questionIndex) ?? null,
)
const isLastQuestion = computed(() => props.session.questionIndex + 1 >= totalQuestions.value)

const displayedRemainingMs = computed(() => {
  if (currentAnswer.value?.timedOut) return 0
  return props.remainingMs
})

const secondsLeft = computed(() => Math.ceil(displayedRemainingMs.value / 1000))

const timerPercent = computed(() => {
  const totalMs = props.secondsPerQuestion * 1000
  if (totalMs <= 0) return 0
  return Math.max(0, Math.min(100, (displayedRemainingMs.value / totalMs) * 100))
})

const timerState = computed<'normal' | 'warn' | 'urgent'>(() => {
  if (secondsLeft.value <= 5) return 'urgent'
  if (secondsLeft.value <= 10) return 'warn'
  return 'normal'
})

const correctOptionText = computed(() => {
  const q = currentQuestion.value
  return q ? q.options[q.correctIndex] ?? '' : ''
})

const feedbackText = computed(() => {
  const ans = currentAnswer.value
  if (!ans) return ''
  if (ans.timedOut) return COPY.quiz.timeoutFeedback(correctOptionText.value)
  if (ans.isCorrect) return COPY.quiz.correctFeedback(POINTS_PER_CORRECT)
  return COPY.quiz.wrongFeedback(correctOptionText.value)
})

function optionState(index: number): 'idle' | 'correct' | 'wrong' | 'muted' {
  const ans = currentAnswer.value
  const q = currentQuestion.value
  if (!ans || !q) return 'idle'
  if (index === q.correctIndex) return 'correct'
  if (ans.selectedIndex === index) return 'wrong'
  return 'muted'
}

// E38: Announce ONLY key timer checkpoints (10s, 5s, 0s) politely — never every second
let announced10 = false
let announced5 = false

onMounted(() => {
  if (props.session.awaitingNext) {
    nextBtnRef.value?.focus()
  } else {
    questionHeadingRef.value?.focus()
  }
})

watch(
  () => props.session.questionIndex,
  async () => {
    optionRefs.value = []
    announced10 = false
    announced5 = false
    announcement.value = ''
    await nextTick()
    questionHeadingRef.value?.focus()
  },
)

watch(secondsLeft, (sec) => {
  if (props.session.awaitingNext) return
  if (sec <= 10 && sec > 5 && !announced10) {
    announced10 = true
    announcement.value = COPY.quiz.timerWarning(10)
  } else if (sec <= 5 && sec > 0 && !announced5) {
    announced5 = true
    announcement.value = COPY.quiz.timerWarning(5)
  }
})

watch(
  () => props.session.awaitingNext,
  async (waiting) => {
    if (waiting && currentAnswer.value) {
      announcement.value = feedbackText.value
      await nextTick()
      nextBtnRef.value?.focus()
    }
  },
)
</script>

<template>
  <section v-if="currentQuestion" class="quiz-wrap" aria-label="Daily Drop question">
    <!-- Screen reader polite announcements (E38): 10s, 5s, and answer/timeout feedback -->
    <div class="sr-only" role="status" aria-live="polite" aria-atomic="true">
      {{ announcement }}
    </div>

    <div class="timer-block">
      <div class="timer-row">
        <span class="progress-label">
          {{ COPY.quiz.questionProgress(session.questionIndex + 1, totalQuestions) }}
        </span>
        <!-- Visual countdown hidden from screen readers so it does not spam every second (E38) -->
        <span
          class="timer-readout tabular"
          :class="{
            'timer-readout--muted': session.awaitingNext,
            'timer-readout--warn': !session.awaitingNext && timerState === 'warn',
            'timer-readout--urgent': !session.awaitingNext && timerState === 'urgent',
          }"
          aria-hidden="true"
        >
          {{ COPY.quiz.secondsLeft(secondsLeft) }}
        </span>
      </div>

      <div class="timer-track" aria-hidden="true">
        <div
          class="timer-fill"
          :class="{
            'timer-fill--warn': timerState === 'warn',
            'timer-fill--urgent': timerState === 'urgent',
            'timer-fill--paused': session.awaitingNext,
          }"
          :style="{ width: `${timerPercent}%` }"
        />
      </div>
    </div>

    <h1
      ref="questionHeadingRef"
      class="question-heading"
      tabindex="-1"
      @keydown="onHeadingKeydown"
    >
      {{ currentQuestion.text }}
    </h1>

    <div class="options-list" role="group" aria-label="Answer options. Use arrow keys or Tab to move, Enter to select.">
      <button
        v-for="(option, index) in currentQuestion.options"
        :key="index"
        :ref="(el) => setOptionRef(el, index)"
        type="button"
        class="option-btn"
        :class="`option-btn--${optionState(index)}`"
        :disabled="session.awaitingNext"
        :aria-pressed="currentAnswer?.selectedIndex === index"
        @click="emit('answer', index)"
        @keydown="onOptionKeydown($event, index)"
      >
        <span class="option-text">{{ option }}</span>

        <svg
          v-if="optionState(index) === 'correct'"
          class="option-icon option-icon--correct"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.3 7.7-5 5a1 1 0 0 1-1.4 0l-2.2-2.2a1 1 0 1 1 1.4-1.4l1.5 1.5 4.3-4.3a1 1 0 0 1 1.4 1.4Z"
          />
        </svg>

        <svg
          v-else-if="optionState(index) === 'wrong'"
          class="option-icon option-icon--wrong"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm3.5 12.1a1 1 0 1 1-1.4 1.4L12 13.4l-2.1 2.1a1 1 0 1 1-1.4-1.4l2.1-2.1-2.1-2.1a1 1 0 0 1 1.4-1.4L12 10.6l2.1-2.1a1 1 0 0 1 1.4 1.4L13.4 12l2.1 2.1Z"
          />
        </svg>

        <span v-if="optionState(index) === 'correct'" class="sr-only"> (Correct answer)</span>
        <span v-else-if="optionState(index) === 'wrong'" class="sr-only"> (Your wrong answer)</span>
      </button>
    </div>

    <div
      v-if="session.awaitingNext && currentAnswer"
      class="feedback-banner"
      :class="currentAnswer.isCorrect ? 'feedback-banner--correct' : 'feedback-banner--wrong'"
    >
      <svg
        v-if="currentAnswer.isCorrect"
        class="feedback-icon"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.3 7.7-5 5a1 1 0 0 1-1.4 0l-2.2-2.2a1 1 0 1 1 1.4-1.4l1.5 1.5 4.3-4.3a1 1 0 0 1 1.4 1.4Z"
        />
      </svg>
      <svg
        v-else
        class="feedback-icon"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 14a1 1 0 1 1-2 0v-1a1 1 0 1 1 2 0v1Zm0-4a1 1 0 1 1-2 0V8a1 1 0 1 1 2 0v4Z"
        />
      </svg>
      <span class="feedback-text">{{ feedbackText }}</span>
    </div>

    <div v-if="session.awaitingNext" class="next-wrap">
      <button ref="nextBtnRef" type="button" class="primary-btn" @click="emit('next')">
        {{ isLastQuestion ? COPY.quiz.seeResults : COPY.quiz.nextQuestion }}
      </button>
    </div>
  </section>
</template>

<style scoped>
.quiz-wrap {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.timer-block {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.timer-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.progress-label {
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  color: var(--text-muted);
}

.timer-readout {
  font-size: 16px;
  font-weight: 700;
  line-height: 22px;
  color: var(--text);
}

.timer-readout--warn {
  color: var(--amber);
}

.timer-readout--urgent {
  color: var(--red);
}

.timer-readout--muted {
  color: var(--text-muted);
}

.timer-track {
  width: 100%;
  height: 6px;
  background: var(--surface-track);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.timer-fill {
  height: 100%;
  background: var(--green);
  border-radius: var(--radius-full);
  transition: width 200ms linear, background-color var(--motion-fast) ease-out;
}

.timer-fill--warn {
  background: var(--amber);
}

.timer-fill--urgent {
  background: var(--red);
}

.timer-fill--paused {
  opacity: 0.55;
}

.question-heading {
  margin: 4px 0 0;
  font-size: 22px;
  font-weight: 700;
  line-height: 28px;
  letter-spacing: -0.2px;
  color: var(--text);
  overflow-wrap: break-word;
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.option-btn {
  width: 100%;
  min-height: 56px;
  padding: 14px 16px;
  background: var(--surface);
  border: 1.5px solid var(--border-strong);
  border-radius: var(--radius-lg);
  color: var(--text);
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  text-align: left;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  transition:
    border-color var(--motion-fast) ease-out,
    background-color var(--motion-fast) ease-out,
    opacity var(--motion-fast) ease-out;
}

@media (hover: hover) {
  .option-btn--idle:hover {
    border-color: var(--primary);
    background: var(--surface-tint);
  }
}

.option-btn:disabled {
  cursor: default;
}

.option-btn--correct {
  border-width: 2px;
  border-color: var(--green);
  background: var(--green-tint);
  font-weight: 600;
}

.option-btn--wrong {
  border-width: 2px;
  border-color: var(--red);
  background: var(--red-tint);
}

.option-btn--muted {
  opacity: 0.55;
  border-color: var(--border);
}

.option-text {
  overflow-wrap: anywhere;
}

.option-icon {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
}

.option-icon--correct {
  color: var(--green);
}

.option-icon--wrong {
  color: var(--red);
}

.feedback-banner {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  border-radius: var(--radius-md);
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
}

.feedback-banner--correct {
  background: var(--green-tint);
  border: 1px solid var(--green);
  color: var(--green);
}

.feedback-banner--wrong {
  background: var(--red-tint);
  border: 1px solid var(--red);
  color: var(--red);
}

.feedback-icon {
  width: 20px;
  height: 20px;
  margin-top: 1px;
  flex-shrink: 0;
}

.feedback-text {
  overflow-wrap: break-word;
}

.next-wrap {
  margin-top: 4px;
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
