import { describe, expect, it } from 'vitest'
import { getStreakMultiplier, scoreDay } from './scoring'

describe('scoring (R7, R9, E19–E21)', () => {
  it('R9: returns exact streak multipliers (x1, x1.5 at >=3, x2 at >=7)', () => {
    expect(getStreakMultiplier(1)).toBe(1)
    expect(getStreakMultiplier(2)).toBe(1)
    expect(getStreakMultiplier(3)).toBe(1.5)
    expect(getStreakMultiplier(6)).toBe(1.5)
    expect(getStreakMultiplier(7)).toBe(2)
    expect(getStreakMultiplier(15)).toBe(2)
  })

  it('E19: 0/3 correct always earns 0 pts even on a streak', () => {
    expect(scoreDay(0, 3, 1)).toEqual({
      correctCount: 0,
      totalQuestions: 3,
      answerPoints: 0,
      bonusPoints: 0,
      basePoints: 0,
      streak: 1,
      streakMultiplier: 1,
      weekendMultiplier: 1,
      multiplier: 1,
      multiplierCapped: false,
      totalPoints: 0,
    })
    expect(scoreDay(0, 3, 7).totalPoints).toBe(0)
  })

  it('E20: 3/3 correct awards 35 / 52 / 70 at streaks 1, 3, and 7 (rounded down)', () => {
    expect(scoreDay(3, 3, 1)).toMatchObject({
      answerPoints: 30,
      bonusPoints: 5,
      basePoints: 35,
      multiplier: 1,
      totalPoints: 35,
    })
    expect(scoreDay(3, 3, 2).totalPoints).toBe(35)
    // 35 * 1.5 = 52.5 -> Math.floor = 52
    expect(scoreDay(3, 3, 3)).toMatchObject({
      basePoints: 35,
      multiplier: 1.5,
      totalPoints: 52,
    })
    expect(scoreDay(3, 3, 6).totalPoints).toBe(52)
    expect(scoreDay(3, 3, 7)).toMatchObject({
      basePoints: 35,
      multiplier: 2,
      totalPoints: 70,
    })
  })

  it('E21: partial correct answers get no perfect bonus and apply multiplier + floor', () => {
    expect(scoreDay(2, 3, 3)).toMatchObject({
      answerPoints: 20,
      bonusPoints: 0,
      multiplier: 1.5,
      totalPoints: 30,
    })
    expect(scoreDay(1, 3, 3)).toMatchObject({
      answerPoints: 10,
      bonusPoints: 0,
      multiplier: 1.5,
      totalPoints: 15,
    })
    expect(scoreDay(2, 3, 7).totalPoints).toBe(40)
  })

  it('Weekend Double Points: doubles points at streak 1–2 without hitting cap', () => {
    expect(scoreDay(3, 3, 1, true)).toMatchObject({
      basePoints: 35,
      streakMultiplier: 1,
      weekendMultiplier: 2,
      multiplier: 2,
      multiplierCapped: false,
      totalPoints: 70,
    })
    expect(scoreDay(2, 3, 2, true).totalPoints).toBe(40)
    expect(scoreDay(1, 3, 2, true).totalPoints).toBe(20)
    expect(scoreDay(0, 3, 2, true).totalPoints).toBe(0)
  })

  it('Weekend Double Points: multiplies with streak >= 3 (1.5 * 2 = x3) without cap flag', () => {
    expect(scoreDay(3, 3, 3, true)).toMatchObject({
      basePoints: 35,
      streakMultiplier: 1.5,
      weekendMultiplier: 2,
      multiplier: 3,
      multiplierCapped: false,
      totalPoints: 105,
    })
    expect(scoreDay(2, 3, 6, true).totalPoints).toBe(60)
    expect(scoreDay(1, 3, 3, true).totalPoints).toBe(30)
  })

  it('Weekend Double Points: caps combined multiplier at x3 when streak >= 7 (2 * 2 = 4 -> 3)', () => {
    expect(scoreDay(3, 3, 7, true)).toMatchObject({
      basePoints: 35,
      streakMultiplier: 2,
      weekendMultiplier: 2,
      multiplier: 3,
      multiplierCapped: true,
      totalPoints: 105,
    })
    expect(scoreDay(2, 3, 10, true).totalPoints).toBe(60)
    expect(scoreDay(1, 3, 10, true).totalPoints).toBe(30)
    expect(scoreDay(0, 3, 7, true)).toMatchObject({
      multiplier: 3,
      multiplierCapped: true,
      totalPoints: 0,
    })
  })
})
