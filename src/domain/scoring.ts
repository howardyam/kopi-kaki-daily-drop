import type { DayScore } from './types'
import {
  MAX_TOTAL_MULTIPLIER,
  PERFECT_BONUS,
  POINTS_PER_CORRECT,
  STREAK_MULTIPLIERS,
  WEEKEND_MULTIPLIER,
} from './rules'

/** R9: Streak multiplier — x2 at streak >= 7, x1.5 at streak >= 3, otherwise x1. */
export function getStreakMultiplier(streak: number): number {
  for (const step of STREAK_MULTIPLIERS) {
    if (streak >= step.minStreak) {
      return step.multiplier
    }
  }
  return 1
}

/**
 * R7 + R9 + Weekend Double Points: Calculate a day's points breakdown.
 * - 10 pts per correct answer + 5-pt bonus when all questions are correct (max 35 base for 3 Qs)
 * - Weekend bonus (x2 on Sat/Sun MYT) multiplies with streak multiplier, capped at x3
 * - Multiplier applied to combined base points, rounded down to whole points (Math.floor)
 * - 0 correct always earns 0 pts regardless of streak or weekend (E19)
 */
export function scoreDay(
  correctCount: number,
  totalQuestions: number,
  streak: number,
  isWeekend = false,
): DayScore {
  const safeCorrect = Math.max(0, Math.min(correctCount, totalQuestions))
  const answerPoints = safeCorrect * POINTS_PER_CORRECT
  const bonusPoints = totalQuestions > 0 && safeCorrect === totalQuestions ? PERFECT_BONUS : 0
  const basePoints = answerPoints + bonusPoints
  const streakMultiplier = getStreakMultiplier(streak)
  const weekendMultiplier = isWeekend ? WEEKEND_MULTIPLIER : 1
  const rawMultiplier = streakMultiplier * weekendMultiplier
  const multiplierCapped = rawMultiplier > MAX_TOTAL_MULTIPLIER
  const multiplier = Math.min(MAX_TOTAL_MULTIPLIER, rawMultiplier)
  const totalPoints = Math.floor(basePoints * multiplier)

  return {
    correctCount: safeCorrect,
    totalQuestions,
    answerPoints,
    bonusPoints,
    basePoints,
    streak,
    streakMultiplier,
    weekendMultiplier,
    multiplier,
    multiplierCapped,
    totalPoints,
  }
}
