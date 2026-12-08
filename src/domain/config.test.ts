import { describe, expect, it } from 'vitest'
import rawCampaign from '../config/campaign.json'
import { parseCampaignConfig, sortTiers } from './config'

describe('config validator (E29, E30, E31)', () => {
  it('E31: shipped campaign.json parses with zero issues', () => {
    const { config, issues } = parseCampaignConfig(rawCampaign)
    expect(issues).toEqual([])
    expect(config.startDate).toBe('2026-12-01')
    expect(config.endDate).toBe('2026-12-30')
    expect(config.questionSets.map((s) => s.set)).toEqual([1, 2, 3, 5])
  })

  it('E29: sorts tiers ascending by minPoints even when unsorted in JSON', () => {
    // Shipped JSON intentionally has Gold (400) before Silver (200)
    expect(rawCampaign.tiers.map((t) => t.name)).toEqual([
      'Kopi Kaki',
      'Gold',
      'Silver',
      'Kopi Legend',
    ])
    const { config } = parseCampaignConfig(rawCampaign)
    expect(config.tiers.map((t) => [t.name, t.minPoints])).toEqual([
      ['Kopi Kaki', 50],
      ['Silver', 200],
      ['Gold', 400],
      ['Kopi Legend', 600],
    ])
  })

  it('E30: drops sets with out-of-range correctIndex or fewer than 2 options and records an issue', () => {
    const bad = {
      ...rawCampaign,
      questionSets: [
        rawCampaign.questionSets[0],
        {
          set: 3,
          questions: [
            { text: 'Flat white?', options: ['Italy', 'AU/NZ', 'France'], correctIndex: 3 },
          ],
        },
        {
          set: 4,
          questions: [{ text: 'Only one option?', options: ['Yes'], correctIndex: 0 }],
        },
      ],
    }

    const { config, issues } = parseCampaignConfig(bad)
    expect(config.questionSets.map((s) => s.set)).toEqual([1])
    expect(issues.length).toBe(2)
    expect(issues.every((i) => i.level === 'error')).toBe(true)
  })

  it('warns on duplicate tier thresholds without mutating input array', () => {
    const input = [
      { name: 'B', minPoints: 400, reward: 'Mug' },
      { name: 'A', minPoints: 400, reward: 'Coffee' },
    ]
    const sorted = sortTiers(input)
    expect(sorted).not.toBe(input)

    const { issues } = parseCampaignConfig({ ...rawCampaign, tiers: input })
    expect(issues.some((i) => i.level === 'warning' && i.message.includes('Duplicate'))).toBe(true)
  })
})
