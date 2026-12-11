import { computed, onMounted, onUnmounted, ref, watch, type Ref } from 'vue'
import rawCampaign from '../config/campaign.json'
import { parseCampaignConfig } from '../domain/config'
import {
  getCampaignDay,
  getCampaignPhase,
  getNextDropMs,
  getTotalCampaignDays,
  resolveQuestionSet,
} from '../domain/campaign'
import { isMytWeekend, toMytDateKey } from '../domain/time'
import { scoreDay } from '../domain/scoring'
import { getDisplayStreak, getStreakForPlay } from '../domain/streak'
import { getTierSummary, getTotalPoints, mergeUnlockedTiers } from '../domain/tiers'
import {
  advanceQuestion,
  answerQuestion,
  createSession,
  expireQuestionIfTimedOut,
  finalizeAbandonedSession,
  getRemainingMs,
} from '../domain/session'
import type { PlayRecord, PlayerProgress, QuestionAnswer } from '../domain/types'
import {
  STORAGE_KEY,
  clearProgress,
  loadProgress,
  recordPlaySafely,
  resolveStorage,
  saveProgress,
} from '../storage/progressStore'

export type ScreenName = 'before' | 'ready' | 'quiz' | 'results' | 'played' | 'ended'

export function useGame(nowMs: Ref<number>) {
  const { config, issues: configIssues } = parseCampaignConfig(rawCampaign)
  const { storage, persistent: storageAvailable } = resolveStorage()

  const progress = ref<PlayerProgress>(loadProgress(storage))
  const justFinishedDateKey = ref<string | null>(null)

  const todayKey = computed(() => toMytDateKey(nowMs.value))
  const isWeekendToday = computed(() => isMytWeekend(todayKey.value))
  const phase = computed(() => getCampaignPhase(nowMs.value, config))
  const totalDays = getTotalCampaignDays(config)
  const dayNumber = computed(() => getCampaignDay(todayKey.value, config))

  const resolvedSet = computed(() => {
    if (dayNumber.value === null) return null
    return resolveQuestionSet(dayNumber.value, config)
  })

  const todayPlay = computed<PlayRecord | null>(() => progress.value.plays[todayKey.value] ?? null)
  const totalPoints = computed(() => getTotalPoints(progress.value.plays))
  const displayStreak = computed(() => getDisplayStreak(todayKey.value, progress.value.plays))
  const tierSummary = computed(() =>
    getTierSummary(totalPoints.value, progress.value.unlockedTiers, config.tiers),
  )
  const nextDropMs = computed(() => getNextDropMs(todayKey.value, config))

  const activeSession = computed(() => {
    const s = progress.value.activeSession
    if (!s || s.dateKey !== todayKey.value) return null
    return s
  })

  const activeQuestionSet = computed(() => {
    const session = activeSession.value
    if (!session) return resolvedSet.value?.questionSet ?? null
    return (
      config.questionSets.find((q) => q.set === session.setNumber) ??
      resolvedSet.value?.questionSet ??
      null
    )
  })

  const remainingMs = computed(() => {
    if (!activeSession.value) return config.secondsPerQuestion * 1000
    if (activeSession.value.awaitingNext) {
      // Freeze displayed bar once answered or timed out
      return lastFrozenRemainingMs.value
    }
    return getRemainingMs(activeSession.value, config.secondsPerQuestion, nowMs.value)
  })

  const lastFrozenRemainingMs = ref(config.secondsPerQuestion * 1000)

  const screen = computed<ScreenName>(() => {
    if (phase.value === 'before') return 'before'
    if (phase.value === 'ended') return 'ended'
    if (todayPlay.value) {
      return justFinishedDateKey.value === todayKey.value ? 'results' : 'played'
    }
    if (activeSession.value) return 'quiz'
    return 'ready'
  })

  function persist(next: PlayerProgress) {
    progress.value = next
    saveProgress(storage, next)
  }

  function completeSession(
    dateKey: string,
    sessionDayNumber: number,
    setNumber: number,
    answers: QuestionAnswer[],
    completedAt: number,
    markJustFinished: boolean,
  ) {
    const correctCount = answers.filter((a) => a.isCorrect).length
    const streak = getStreakForPlay(dateKey, progress.value.plays)
    const breakdown = scoreDay(correctCount, answers.length, streak, isMytWeekend(dateKey))

    const play: PlayRecord = {
      dateKey,
      dayNumber: sessionDayNumber,
      setNumber,
      correctCount: breakdown.correctCount,
      totalQuestions: breakdown.totalQuestions,
      answerPoints: breakdown.answerPoints,
      bonusPoints: breakdown.bonusPoints,
      streak: breakdown.streak,
      streakMultiplier: breakdown.streakMultiplier,
      weekendMultiplier: breakdown.weekendMultiplier,
      multiplier: breakdown.multiplier,
      multiplierCapped: breakdown.multiplierCapped,
      points: breakdown.totalPoints,
      completedAt,
    }

    const projectedPlays = { ...progress.value.plays, [dateKey]: play }
    const nextTotal = getTotalPoints(projectedPlays)
    const unlockedTiers = mergeUnlockedTiers(
      nextTotal,
      progress.value.unlockedTiers,
      config.tiers,
      completedAt,
    )

    const { progress: saved } = recordPlaySafely(storage, play, unlockedTiers)
    progress.value = saved
    if (markJustFinished) {
      justFinishedDateKey.value = dateKey
    }
  }

  // Reconcile abandoned sessions from an earlier day (E14) and same-day timeouts (E11, E12, E42)
  function reconcileSession() {
    const session = progress.value.activeSession
    if (!session) return

    // E14: Session belongs to a different calendar day
    if (session.dateKey !== todayKey.value) {
      const originalSet = config.questionSets.find((s) => s.set === session.setNumber)
      const qCount = originalSet?.questions.length ?? 3
      const finalized = finalizeAbandonedSession(session, qCount)
      completeSession(
        session.dateKey,
        session.dayNumber,
        session.setNumber,
        finalized,
        nowMs.value,
        false,
      )
      return
    }

    // E11 / E12 / E42: Current question expired while open or away
    if (!session.awaitingNext) {
      const checked = expireQuestionIfTimedOut(session, config.secondsPerQuestion, nowMs.value)
      if (checked !== session) {
        lastFrozenRemainingMs.value = 0
        persist({
          ...progress.value,
          activeSession: checked,
        })
      }
    }
  }

  watch(nowMs, () => {
    reconcileSession()
  }, { immediate: true })

  watch(todayKey, (newDay, oldDay) => {
    if (newDay !== oldDay) {
      justFinishedDateKey.value = null
      reconcileSession()
    }
  })

  function startQuiz() {
    if (phase.value !== 'active' || todayPlay.value || dayNumber.value === null || !resolvedSet.value) {
      return
    }
    const session = createSession(
      todayKey.value,
      dayNumber.value,
      resolvedSet.value.questionSet.set,
      nowMs.value,
    )
    lastFrozenRemainingMs.value = config.secondsPerQuestion * 1000
    persist({
      ...progress.value,
      activeSession: session,
    })
  }

  function selectOption(optionIndex: number) {
    const session = activeSession.value
    const qSet = activeQuestionSet.value
    if (!session || !qSet || session.awaitingNext) return

    const rem = getRemainingMs(session, config.secondsPerQuestion, nowMs.value)
    lastFrozenRemainingMs.value = rem

    const updated = answerQuestion(session, qSet, optionIndex, config.secondsPerQuestion, nowMs.value)
    persist({
      ...progress.value,
      activeSession: updated,
    })
  }

  function nextQuestion() {
    const session = activeSession.value
    const qSet = activeQuestionSet.value
    if (!session || !qSet || !session.awaitingNext) return

    const { session: nextSession, completedAnswers } = advanceQuestion(
      session,
      qSet.questions.length,
      nowMs.value,
    )

    if (completedAnswers) {
      completeSession(
        session.dateKey,
        session.dayNumber,
        session.setNumber,
        completedAnswers,
        nowMs.value,
        true,
      )
      return
    }

    lastFrozenRemainingMs.value = config.secondsPerQuestion * 1000
    persist({
      ...progress.value,
      activeSession: nextSession,
    })
  }

  function resetAllProgress() {
    justFinishedDateKey.value = null
    lastFrozenRemainingMs.value = config.secondsPerQuestion * 1000
    progress.value = clearProgress(storage)
  }

  // E18: Sync when another tab updates localStorage
  function handleStorageEvent(event: StorageEvent) {
    if (event.key === STORAGE_KEY || event.key === null) {
      progress.value = loadProgress(storage)
    }
  }

  onMounted(() => {
    window.addEventListener('storage', handleStorageEvent)
  })

  onUnmounted(() => {
    window.removeEventListener('storage', handleStorageEvent)
  })

  return {
    config,
    configIssues,
    storageAvailable,
    screen,
    todayKey,
    isWeekendToday,
    dayNumber,
    totalDays,
    todayPlay,
    totalPoints,
    displayStreak,
    tierSummary,
    nextDropMs,
    activeSession,
    activeQuestionSet,
    remainingMs,
    startQuiz,
    selectOption,
    nextQuestion,
    resetAllProgress,
  }
}
