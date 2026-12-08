import type { DayScore } from './types'
import { PERFECT_BONUS, POINTS_PER_CORRECT, STREAK_MULTIPLIERS } from './rules'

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
 * R7 + R9: Calculate a day's points breakdown.
 * - 10 pts per correct answer + 5-pt bonus when all questions are correct (max 35 base for 3 Qs)
 * - Multiplier applied to combined base points, rounded down to whole points (Math.floor)
 * - 0 correct always earns 0 pts regardless of streak (E19)
 */
export function scoreDay(
  correctCount: number,
  totalQuestions: number,
  streak: number,
): DayScore {
  const safeCorrect = Math.max(0, Math.min(correctCount, totalQuestions))
  const answerPoints = safeCorrect * POINTS_PER_CORRECT
  const bonusPoints = totalQuestions > 0 && safeCorrect === totalQuestions ? PERFECT_BONUS : 0
  const basePoints = answerPoints + bonusPoints
  const multiplier = getStreakMultiplier(streak)
  const totalPoints = Math.floor(basePoints * multiplier)

  return {
    correctCount: safeCorrect,
    totalQuestions,
    answerPoints,
    bonusPoints,
    basePoints,
    streak,
    multiplier,
    totalPoints,
  }
}
