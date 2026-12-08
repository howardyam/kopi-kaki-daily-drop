import { describe, expect, it } from 'vitest'
import campaign from './campaign.json'

describe('campaign.json smoke check', () => {
  it('loads confirmed client campaign config', () => {
    expect(campaign.campaign).toBe('Kopi Kaki Daily Drop')
    expect(campaign.timezone).toBe('Asia/Kuala_Lumpur')
    expect(campaign.startDate).toBe('2026-12-01')
    expect(campaign.endDate).toBe('2026-12-30')
    expect(campaign.secondsPerQuestion).toBe(20)
    // Confirmed client fixes: Set 4 absent, Flat White correctIndex = 1, Kopi Legend = 600
    expect(campaign.questionSets.map((s) => s.set)).toEqual([1, 2, 3, 5])
    const set3 = campaign.questionSets.find((s) => s.set === 3)
    expect(set3?.questions[2]?.correctIndex).toBe(1)
    const legend = campaign.tiers.find((t) => t.name === 'Kopi Legend')
    expect(legend?.minPoints).toBe(600)
  })
})
