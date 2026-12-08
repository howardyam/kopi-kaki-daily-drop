import { describe, expect, it } from 'vitest'
import rawCampaign from '../config/campaign.json'
import { parseCampaignConfig } from './config'
import { getTierSummary, mergeUnlockedTiers } from './tiers'

const { config } = parseCampaignConfig(rawCampaign)

describe('tiers & rewards (R10, E24–E29)', () => {
  it('E24: 0–49 pts shows no tier yet and points needed for Kopi Kaki', () => {
    const unlocked0 = mergeUnlockedTiers(0, [], config.tiers, 1000)
    const s0 = getTierSummary(0, unlocked0, config.tiers)
    expect(s0.currentTier).toBeNull()
    expect(s0.nextTier?.name).toBe('Kopi Kaki')
    expect(s0.pointsToNext).toBe(50)
    expect(s0.progressPercent).toBe(0)
    expect(s0.allUnlocked).toBe(false)

    const unlocked49 = mergeUnlockedTiers(49, [], config.tiers, 1000)
    const s49 = getTierSummary(49, unlocked49, config.tiers)
    expect(s49.currentTier).toBeNull()
    expect(s49.pointsToNext).toBe(1)
    expect(s49.progressPercent).toBe(98)
  })

  it('E25/E26: exact thresholds 50 / 200 / 400 / 600 and 750+ all unlocked', () => {
    const cases = [
      { pts: 50, current: 'Kopi Kaki', next: 'Silver', toNext: 150, all: false },
      { pts: 200, current: 'Silver', next: 'Gold', toNext: 200, all: false },
      { pts: 400, current: 'Gold', next: 'Kopi Legend', toNext: 200, all: false },
      { pts: 600, current: 'Kopi Legend', next: null, toNext: 0, all: true },
      { pts: 750, current: 'Kopi Legend', next: null, toNext: 0, all: true },
    ] as const

    for (const c of cases) {
      const unlocked = mergeUnlockedTiers(c.pts, [], config.tiers, 1000)
      const summary = getTierSummary(c.pts, unlocked, config.tiers)
      expect(summary.currentTier?.name).toBe(c.current)
      expect(summary.nextTier?.name ?? null).toBe(c.next)
      expect(summary.pointsToNext).toBe(c.toNext)
      expect(summary.allUnlocked).toBe(c.all)
    }
  })

  it('E27: passing 2 tiers in one jump unlocks both in ascending order', () => {
    const unlocked = mergeUnlockedTiers(250, [], config.tiers, 1000)
    expect(unlocked.map((t) => t.name)).toEqual(['Kopi Kaki', 'Silver'])
  })

  it('E28: raising a tier threshold in config later never revokes an already-unlocked tier', () => {
    const previouslyUnlocked = mergeUnlockedTiers(60, [], config.tiers, 1000)
    expect(previouslyUnlocked.map((t) => t.name)).toEqual(['Kopi Kaki'])

    // Client raises Kopi Kaki from 50 -> 100 later
    const raisedTiers = config.tiers.map((t) =>
      t.name === 'Kopi Kaki' ? { ...t, minPoints: 100 } : t,
    )

    const merged = mergeUnlockedTiers(60, previouslyUnlocked, raisedTiers, 2000)
    const summary = getTierSummary(60, merged, raisedTiers)

    expect(summary.currentTier?.name).toBe('Kopi Kaki')
    expect(summary.currentTier?.reward).toBe('Free kaya toast')
    expect(summary.unlockedTiers.map((t) => t.name)).toEqual(['Kopi Kaki'])
    // Next tier skips already-unlocked Kopi Kaki and points to Silver (200)
    expect(summary.nextTier?.name).toBe('Silver')
    expect(summary.pointsToNext).toBe(140)
  })
})
