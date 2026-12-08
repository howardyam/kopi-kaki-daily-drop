import type { DateKey, PlayRecord } from './types'
import { addDays } from './time'

/**
 * R8 + E19 + E22 + E34:
 * Consecutive campaign days played ending on `dateKey` (including `dateKey` itself).
 * Works whether `plays[dateKey]` is already recorded or about to be recorded.
 * 0-point plays still appear in `plays`, so they count toward the streak.
 */
export function getStreakForPlay(
  dateKey: DateKey,
  plays: Readonly<Record<DateKey, PlayRecord>>,
): number {
  let streak = 1
  let cursor = addDays(dateKey, -1)
  while (plays[cursor]) {
    streak += 1
    cursor = addDays(cursor, -1)
  }
  return streak
}

/**
 * R8 + E23:
 * Streak shown on the home/ready screen on `todayKey`.
 * - If played today: today's streak.
 * - Else if played yesterday: yesterday's streak (still alive until midnight MYT).
 * - Else: 0.
 */
export function getDisplayStreak(
  todayKey: DateKey,
  plays: Readonly<Record<DateKey, PlayRecord>>,
): number {
  if (plays[todayKey]) {
    return getStreakForPlay(todayKey, plays)
  }
  const yesterday = addDays(todayKey, -1)
  if (plays[yesterday]) {
    return getStreakForPlay(yesterday, plays)
  }
  return 0
}
