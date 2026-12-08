import { describe, expect, it } from 'vitest'
import rawCampaign from '../config/campaign.json'
import { parseCampaignConfig } from './config'
import {
  advanceQuestion,
  answerQuestion,
  createSession,
  expireQuestionIfTimedOut,
  finalizeAbandonedSession,
  getRemainingMs,
} from './session'

const { config } = parseCampaignConfig(rawCampaign)
const set1 = config.questionSets[0]

describe('quiz session & timer (R5, E11–E16, E42)', () => {
  it('E12/E13: computes remaining time from questionStartedAt (refresh & sleep safe)', () => {
    const start = 100_000
    const session = createSession('2026-12-01', 1, 1, start)

    expect(getRemainingMs(session, 20, start)).toBe(20_000)
    expect(getRemainingMs(session, 20, start + 6_500)).toBe(13_500)
    expect(getRemainingMs(session, 20, start + 25_000)).toBe(0)
  })

  it('E15: double tap on an answer counts only once', () => {
    const start = 100_000
    const s0 = createSession('2026-12-01', 1, 1, start)
    const s1 = answerQuestion(s0, set1, 1, 20, start + 3_000) // Q1 correct (Brazil)
    const s2 = answerQuestion(s1, set1, 0, 20, start + 3_050) // second tap ignored

    expect(s1.answers).toHaveLength(1)
    expect(s1.answers[0]).toMatchObject({ selectedIndex: 1, isCorrect: true, timedOut: false })
    expect(s2).toEqual(s1)
  })

  it('E16: first-lock tie-break accepts tap at remainingMs > 0 and times out at <= 0', () => {
    const start = 100_000
    const s0 = createSession('2026-12-01', 1, 1, start)

    const justInTime = answerQuestion(s0, set1, 1, 20, start + 19_999)
    expect(justInTime.answers[0]).toMatchObject({ isCorrect: true, timedOut: false })

    const exactExpiry = answerQuestion(s0, set1, 1, 20, start + 20_000)
    expect(exactExpiry.answers[0]).toMatchObject({
      selectedIndex: null,
      isCorrect: false,
      timedOut: true,
    })
  })

  it('E11/E42: returning after 20s+ times out ONLY current question and waits for Next', () => {
    const start = 100_000
    const s0 = createSession('2026-12-01', 1, 1, start)
    // Player comes back 5 minutes later
    const expired = expireQuestionIfTimedOut(s0, 20, start + 300_000)

    expect(expired.questionIndex).toBe(0)
    expect(expired.awaitingNext).toBe(true)
    expect(expired.answers).toHaveLength(1)
    expect(expired.answers[0]).toMatchObject({ timedOut: true, isCorrect: false })

    // Next question timer starts fresh when player taps Next (does NOT wipe out Q2/Q3)
    const nextTapTime = start + 305_000
    const { session: q2, completedAnswers } = advanceQuestion(expired, 3, nextTapTime)
    expect(completedAnswers).toBeNull()
    expect(q2?.questionIndex).toBe(1)
    expect(q2?.awaitingNext).toBe(false)
    expect(getRemainingMs(q2!, 20, nextTapTime)).toBe(20_000)
  })

  it('completes session after advancing past the final question', () => {
    let s = createSession('2026-12-01', 1, 1, 1000)
    s = answerQuestion(s, set1, 1, 20, 2000)
    s = advanceQuestion(s, 3, 3000).session!
    s = answerQuestion(s, set1, 0, 20, 4000)
    s = advanceQuestion(s, 3, 5000).session!
    s = answerQuestion(s, set1, 0, 20, 6000)

    const done = advanceQuestion(s, 3, 7000)
    expect(done.session).toBeNull()
    expect(done.completedAnswers).toHaveLength(3)
    expect(done.completedAnswers?.every((a) => a.isCorrect)).toBe(true)
  })

  it('E14: finalizeAbandonedSession keeps answered questions and marks remaining as timed out', () => {
    let s = createSession('2026-12-01', 1, 1, 1000)
    s = answerQuestion(s, set1, 1, 20, 2000) // Q1 correct, then left until next day

    const finalized = finalizeAbandonedSession(s, 3)
    expect(finalized).toHaveLength(3)
    expect(finalized[0]).toMatchObject({ questionIndex: 0, isCorrect: true, timedOut: false })
    expect(finalized[1]).toMatchObject({ questionIndex: 1, isCorrect: false, timedOut: true })
    expect(finalized[2]).toMatchObject({ questionIndex: 2, isCorrect: false, timedOut: true })
  })
})
