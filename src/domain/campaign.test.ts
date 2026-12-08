import { describe, expect, it } from 'vitest'
import rawCampaign from '../config/campaign.json'
import { parseCampaignConfig } from './config'
import {
  getCampaignDay,
  getCampaignPhase,
  getNextDropMs,
  getRequestedSetNumber,
  getTotalCampaignDays,
  resolveQuestionSet,
} from './campaign'
import { parseMytDateTimeInput, startOfMytDayMs } from './time'

const { config } = parseCampaignConfig(rawCampaign)

describe('campaign window & question set resolution (R2, R3, R4, E3–E10)', () => {
  it('E3–E6: enforces inclusive MYT boundaries (1 Dec 00:00 to 30 Dec 23:59:59)', () => {
    const nov30Late = parseMytDateTimeInput('2026-11-30T23:59:59')!
    const dec1Start = parseMytDateTimeInput('2026-12-01T00:00:00')!
    const dec30Late = parseMytDateTimeInput('2026-12-30T23:59:59')!
    const dec31Start = parseMytDateTimeInput('2026-12-31T00:00:00')!

    expect(getCampaignPhase(nov30Late, config)).toBe('before')
    expect(getCampaignPhase(dec1Start, config)).toBe('active')
    expect(getCampaignPhase(dec30Late, config)).toBe('active')
    expect(getCampaignPhase(dec31Start, config)).toBe('ended')
  })

  it('computes total campaign days (30) and 1-based day numbers', () => {
    expect(getTotalCampaignDays(config)).toBe(30)
    expect(getCampaignDay('2026-11-30', config)).toBeNull()
    expect(getCampaignDay('2026-12-01', config)).toBe(1)
    expect(getCampaignDay('2026-12-08', config)).toBe(8)
    expect(getCampaignDay('2026-12-30', config)).toBe(30)
    expect(getCampaignDay('2026-12-31', config)).toBeNull()
  })

  it('R4 / E8 / E9: rotates sets in cycle of 5 and falls back to Set 1 when Set 4 is missing', () => {
    // Days 1..5 -> requested 1,2,3,4,5 -> resolved 1,2,3,1,5
    expect(resolveQuestionSet(1, config)).toMatchObject({ requestedSet: 1, usedFallback: false })
    expect(resolveQuestionSet(1, config).questionSet.set).toBe(1)

    expect(resolveQuestionSet(2, config).questionSet.set).toBe(2)
    expect(resolveQuestionSet(3, config).questionSet.set).toBe(3)

    // Days 4, 9, 14, 19, 24, 29 all request Set 4 -> fall back to Set 1
    for (const day of [4, 9, 14, 19, 24, 29]) {
      const resolved = resolveQuestionSet(day, config)
      expect(getRequestedSetNumber(day)).toBe(4)
      expect(resolved.requestedSet).toBe(4)
      expect(resolved.usedFallback).toBe(true)
      expect(resolved.questionSet.set).toBe(1)
    }

    // Day 30 -> Set 5
    const day30 = resolveQuestionSet(30, config)
    expect(day30.requestedSet).toBe(5)
    expect(day30.usedFallback).toBe(false)
    expect(day30.questionSet.set).toBe(5)
  })

  it('E10: uses Set 4 automatically with zero code changes once added to config', () => {
    const withSet4 = {
      ...config,
      questionSets: [
        ...config.questionSets,
        {
          set: 4,
          questions: [{ text: 'Client Q?', options: ['A', 'B'], correctIndex: 0 }],
        },
      ],
    }

    const day4 = resolveQuestionSet(4, withSet4)
    expect(day4.usedFallback).toBe(false)
    expect(day4.questionSet.set).toBe(4)
  })

  it('R3 / E5: next Drop opens midnight MYT next day, and is null on final day (30 Dec)', () => {
    expect(getNextDropMs('2026-12-01', config)).toBe(startOfMytDayMs('2026-12-02'))
    expect(getNextDropMs('2026-12-29', config)).toBe(startOfMytDayMs('2026-12-30'))
    expect(getNextDropMs('2026-12-30', config)).toBeNull()
  })
})
