import { describe, expect, it } from 'vitest'
import type { PlayRecord } from './types'
import { getDisplayStreak, getStreakForPlay } from './streak'

function makePlay(dateKey: string, points = 35): PlayRecord {
  return {
    dateKey,
    dayNumber: 1,
    setNumber: 1,
    correctCount: points === 0 ? 0 : 3,
    totalQuestions: 3,
    answerPoints: points === 0 ? 0 : 30,
    bonusPoints: points === 0 ? 0 : 5,
    streak: 1,
    multiplier: 1,
    points,
    completedAt: 1000,
  }
}

describe('streak (R8, E19, E22, E23, E34)', () => {
  it('starts at 1 on first play and increments across consecutive days', () => {
    expect(getStreakForPlay('2026-12-01', {})).toBe(1)

    const plays = {
      '2026-12-01': makePlay('2026-12-01'),
      '2026-12-02': makePlay('2026-12-02'),
    }
    expect(getStreakForPlay('2026-12-03', plays)).toBe(3)
  })

  it('E19: 0-point play still counts toward consecutive streak', () => {
    const plays = {
      '2026-12-01': makePlay('2026-12-01', 35),
      '2026-12-02': makePlay('2026-12-02', 0),
    }
    expect(getStreakForPlay('2026-12-03', plays)).toBe(3)
  })

  it('E22: missing a day resets next play to streak 1', () => {
    const plays = {
      '2026-12-01': makePlay('2026-12-01'),
      '2026-12-02': makePlay('2026-12-02'),
      // missed Dec 3
    }
    expect(getStreakForPlay('2026-12-04', plays)).toBe(1)
  })

  it('E23: displayStreak stays alive if played yesterday, drops to 0 if missed yesterday', () => {
    const plays = {
      '2026-12-01': makePlay('2026-12-01'),
      '2026-12-02': makePlay('2026-12-02'),
    }
    expect(getDisplayStreak('2026-12-02', plays)).toBe(2)
    expect(getDisplayStreak('2026-12-03', plays)).toBe(2) // still alive before playing today
    expect(getDisplayStreak('2026-12-04', plays)).toBe(0) // missed Dec 3
  })

  it('E34: backwards debug jump counts only consecutive days up to that earlier date', () => {
    const plays = {
      '2026-12-01': makePlay('2026-12-01'),
      '2026-12-05': makePlay('2026-12-05'),
    }
    // Jump back to Dec 2 (Dec 5 in the future does not inflate Dec 2's streak)
    expect(getStreakForPlay('2026-12-02', plays)).toBe(2)
  })
})
