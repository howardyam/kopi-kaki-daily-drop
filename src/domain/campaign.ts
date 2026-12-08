import type { CampaignConfig, CampaignPhase, DateKey, QuestionSet } from './types'
import { FALLBACK_SET_NUMBER, QUESTION_SET_CYCLE } from './rules'
import { addDays, daysBetween, endOfMytDayMs, startOfMytDayMs } from './time'

export interface ResolvedQuestionSet {
  questionSet: QuestionSet
  requestedSet: number
  usedFallback: boolean
}

/** R2: Determine whether nowMs is before startDate, within [startDate..endDate], or after endDate in MYT. */
export function getCampaignPhase(nowMs: number, config: CampaignConfig): CampaignPhase {
  if (nowMs < startOfMytDayMs(config.startDate)) return 'before'
  if (nowMs > endOfMytDayMs(config.endDate)) return 'ended'
  return 'active'
}

/** Total inclusive campaign days (30 for 2026-12-01..2026-12-30). */
export function getTotalCampaignDays(config: CampaignConfig): number {
  return daysBetween(config.startDate, config.endDate) + 1
}

/** R4: 1-based campaign day number (Day 1 = startDate), or null if outside the campaign window. */
export function getCampaignDay(dateKey: DateKey, config: CampaignConfig): number | null {
  const offset = daysBetween(config.startDate, dateKey)
  const total = getTotalCampaignDays(config)
  if (offset < 0 || offset >= total) return null
  return offset + 1
}

/** R4: Set rotation formula ((N - 1) mod 5) + 1. */
export function getRequestedSetNumber(dayNumber: number): number {
  return ((dayNumber - 1) % QUESTION_SET_CYCLE) + 1
}

/**
 * R4 + Client Decision #1 (E8, E9, E10):
 * Resolve today's question set dynamically. If the requested set (e.g. Set 4) is absent,
 * fall back to Set 1 (or the lowest available valid set). Adding Set 4 later needs zero code changes.
 */
export function resolveQuestionSet(dayNumber: number, config: CampaignConfig): ResolvedQuestionSet {
  const requestedSet = getRequestedSetNumber(dayNumber)
  const exact = config.questionSets.find((s) => s.set === requestedSet)
  if (exact) {
    return { questionSet: exact, requestedSet, usedFallback: false }
  }

  const fallback =
    config.questionSets.find((s) => s.set === FALLBACK_SET_NUMBER) ??
    [...config.questionSets].sort((a, b) => a.set - b.set)[0]

  if (!fallback) {
    throw new Error('No valid question sets available in campaign config')
  }

  return { questionSet: fallback, requestedSet, usedFallback: true }
}

/**
 * R3 + E5: Epoch ms when the next Drop opens (midnight MYT next day).
 * Returns null on the final campaign day (2026-12-30) since the campaign ends at midnight.
 */
export function getNextDropMs(dateKey: DateKey, config: CampaignConfig): number | null {
  if (daysBetween(dateKey, config.endDate) <= 0) {
    return null
  }
  return startOfMytDayMs(addDays(dateKey, 1))
}
