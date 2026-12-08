import { describe, expect, it } from 'vitest'
import type { PlayRecord } from '../domain/types'
import {
  STORAGE_KEY,
  clearProgress,
  createEmptyProgress,
  createMemoryStorage,
  loadProgress,
  recordPlaySafely,
  saveProgress,
} from './progressStore'

function makePlay(dateKey: string, points: number): PlayRecord {
  return {
    dateKey,
    dayNumber: 1,
    setNumber: 1,
    correctCount: 3,
    totalQuestions: 3,
    answerPoints: 30,
    bonusPoints: 5,
    streak: 1,
    multiplier: 1,
    points,
    completedAt: 1000,
  }
}

describe('progressStore (E18, E32, E33)', () => {
  it('E32: recovers cleanly from corrupt JSON or wrong schema version without crashing', () => {
    const store = createMemoryStorage()
    store.setItem(STORAGE_KEY, '{broken json')
    expect(loadProgress(store)).toEqual(createEmptyProgress())

    store.setItem(STORAGE_KEY, JSON.stringify({ version: 99, plays: 'nope' }))
    expect(loadProgress(store)).toEqual(createEmptyProgress())
  })

  it('saves, loads, and clears progress cleanly', () => {
    const store = createMemoryStorage()
    const progress = createEmptyProgress()
    progress.plays['2026-12-01'] = makePlay('2026-12-01', 35)

    expect(saveProgress(store, progress)).toBe(true)
    expect(loadProgress(store).plays['2026-12-01']?.points).toBe(35)

    clearProgress(store)
    expect(loadProgress(store)).toEqual(createEmptyProgress())
  })

  it('E18: recordPlaySafely prevents double-counting when two tabs finish the same day', () => {
    const store = createMemoryStorage()
    const first = recordPlaySafely(
      store,
      makePlay('2026-12-01', 35),
      [{ name: 'Kopi Kaki', minPoints: 50, reward: 'Free kaya toast', unlockedAt: 1000 }],
    )
    expect(first.recorded).toBe(true)
    expect(first.progress.plays['2026-12-01']?.points).toBe(35)

    // Second tab tries to save the same day with different score
    const second = recordPlaySafely(store, makePlay('2026-12-01', 10), [])
    expect(second.recorded).toBe(false)
    expect(second.progress.plays['2026-12-01']?.points).toBe(35)
    expect(second.progress.unlockedTiers).toHaveLength(1)
  })

  it('E33: handles throwing storage gracefully without throwing', () => {
    const blocked = {
      getItem: () => {
        throw new Error('SecurityError')
      },
      setItem: () => {
        throw new Error('QuotaExceededError')
      },
      removeItem: () => {
        throw new Error('SecurityError')
      },
    }

    expect(loadProgress(blocked)).toEqual(createEmptyProgress())
    expect(saveProgress(blocked, createEmptyProgress())).toBe(false)
    expect(clearProgress(blocked)).toEqual(createEmptyProgress())
  })
})
