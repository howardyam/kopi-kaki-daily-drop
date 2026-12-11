import { describe, expect, it } from 'vitest'
import {
  addDays,
  daysBetween,
  endOfMytDayMs,
  formatMytDateTimeInput,
  isMytWeekend,
  parseMytDateTimeInput,
  startOfMytDayMs,
  toMytDateKey,
} from './time'

describe('time (R1, E1, E2)', () => {
  it('E1/E2: flips Malaysia day exactly at 00:00:00 MYT (16:00:00 UTC) regardless of device timezone', () => {
    const justBeforeMidnightMyt = Date.parse('2026-12-01T15:59:59.999Z') // 23:59:59.999 MYT
    const exactMidnightMyt = Date.parse('2026-12-01T16:00:00.000Z') // 00:00:00.000 MYT on Dec 2

    expect(toMytDateKey(justBeforeMidnightMyt)).toBe('2026-12-01')
    expect(toMytDateKey(exactMidnightMyt)).toBe('2026-12-02')
  })

  it('computes exact startOfMytDayMs and endOfMytDayMs boundaries', () => {
    const start = startOfMytDayMs('2026-12-01')
    const end = endOfMytDayMs('2026-12-01')

    expect(start).toBe(Date.parse('2026-11-30T16:00:00.000Z'))
    expect(end).toBe(Date.parse('2026-12-01T15:59:59.999Z'))
    expect(toMytDateKey(start - 1)).toBe('2026-11-30')
    expect(toMytDateKey(start)).toBe('2026-12-01')
    expect(toMytDateKey(end)).toBe('2026-12-01')
    expect(toMytDateKey(end + 1)).toBe('2026-12-02')
  })

  it('adds days and calculates daysBetween across month boundaries', () => {
    expect(addDays('2026-11-30', 1)).toBe('2026-12-01')
    expect(addDays('2026-12-01', -1)).toBe('2026-11-30')
    expect(addDays('2026-12-30', 1)).toBe('2026-12-31')
    expect(daysBetween('2026-12-01', '2026-12-30')).toBe(29)
    expect(daysBetween('2026-12-05', '2026-12-01')).toBe(-4)
  })

  it('round-trips MYT datetime-local strings strictly without Safari Date.parse quirks (E43)', () => {
    const ms = parseMytDateTimeInput('2026-12-08T22:15')
    expect(ms).toBe(Date.parse('2026-12-08T14:15:00.000Z'))
    expect(formatMytDateTimeInput(ms!)).toBe('2026-12-08T22:15')

    expect(parseMytDateTimeInput('2026-02-31T10:00')).toBeNull()
    expect(parseMytDateTimeInput('not-a-date')).toBeNull()
  })

  it('Weekend Double Points: detects Saturday & Sunday in MYT across midnight boundaries', () => {
    const friLateMyt = Date.parse('2026-12-04T15:59:59.999Z') // Fri 23:59:59 MYT
    const satStartMyt = Date.parse('2026-12-04T16:00:00.000Z') // Sat 00:00:00 MYT
    const sunLateMyt = Date.parse('2026-12-06T15:59:59.999Z') // Sun 23:59:59 MYT
    const monStartMyt = Date.parse('2026-12-06T16:00:00.000Z') // Mon 00:00:00 MYT

    expect(isMytWeekend(toMytDateKey(friLateMyt))).toBe(false)
    expect(isMytWeekend(toMytDateKey(satStartMyt))).toBe(true)
    expect(isMytWeekend(toMytDateKey(sunLateMyt))).toBe(true)
    expect(isMytWeekend(toMytDateKey(monStartMyt))).toBe(false)

    const decWeekends = new Set([
      '2026-12-05',
      '2026-12-06',
      '2026-12-12',
      '2026-12-13',
      '2026-12-19',
      '2026-12-20',
      '2026-12-26',
      '2026-12-27',
    ])
    for (let d = 1; d <= 30; d++) {
      const key = `2026-12-${String(d).padStart(2, '0')}`
      expect(isMytWeekend(key)).toBe(decWeekends.has(key))
    }
  })
})
