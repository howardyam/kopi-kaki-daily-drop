import type { PlayRecord, RewardTier, UnlockedTier } from './types'
import { sortTiers } from './config'

export interface TierSummary {
  currentTier: UnlockedTier | null
  nextTier: RewardTier | null
  pointsToNext: number
  progressPercent: number
  allUnlocked: boolean
  unlockedTiers: UnlockedTier[]
}

/** Sum all recorded daily points. */
export function getTotalPoints(plays: Readonly<Record<string, PlayRecord>>): number {
  return Object.values(plays).reduce((sum, play) => sum + play.points, 0)
}

/**
 * R10 + E27 + E28:
 * Merge previously unlocked tiers with any newly reached tiers from config.
 * - Previously unlocked tiers are NEVER removed, even if config thresholds rise later (E28).
 * - Passing multiple tiers in one play unlocks all of them (E27).
 * - Always returned sorted ascending by minPoints (E29).
 */
export function mergeUnlockedTiers(
  totalPoints: number,
  existingUnlocked: ReadonlyArray<UnlockedTier>,
  configTiers: ReadonlyArray<RewardTier>,
  nowMs: number,
): UnlockedTier[] {
  const byName = new Map<string, UnlockedTier>()
  for (const tier of existingUnlocked) {
    byName.set(tier.name, tier)
  }

  for (const tier of sortTiers(configTiers)) {
    if (totalPoints >= tier.minPoints && !byName.has(tier.name)) {
      byName.set(tier.name, {
        name: tier.name,
        minPoints: tier.minPoints,
        reward: tier.reward,
        unlockedAt: nowMs,
      })
    }
  }

  return [...byName.values()].sort((a, b) => a.minPoints - b.minPoints)
}

/**
 * R10 + E24 + E25 + E26:
 * Compute current tier, next tier, points remaining, and progress bar percentage.
 */
export function getTierSummary(
  totalPoints: number,
  unlockedTiers: ReadonlyArray<UnlockedTier>,
  configTiers: ReadonlyArray<RewardTier>,
): TierSummary {
  const sortedUnlocked = [...unlockedTiers].sort((a, b) => a.minPoints - b.minPoints)
  const unlockedNames = new Set(sortedUnlocked.map((t) => t.name))
  const sortedConfig = sortTiers(configTiers)

  const currentTier =
    sortedUnlocked.length > 0 ? sortedUnlocked[sortedUnlocked.length - 1] : null

  const nextTier =
    sortedConfig.find((t) => !unlockedNames.has(t.name) && t.minPoints > totalPoints) ?? null

  const allUnlocked = nextTier === null && sortedConfig.length > 0
  const pointsToNext = nextTier ? Math.max(0, nextTier.minPoints - totalPoints) : 0
  const progressPercent = nextTier
    ? Math.max(0, Math.min(100, Math.floor((totalPoints / nextTier.minPoints) * 100)))
    : 100

  return {
    currentTier,
    nextTier,
    pointsToNext,
    progressPercent,
    allUnlocked,
    unlockedTiers: sortedUnlocked,
  }
}
