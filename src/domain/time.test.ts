import { describe, expect, it } from 'vitest'
import {
  addDays,
  daysBetween,
  endOfMytDayMs,
  formatMytDateTimeInput,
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
})
