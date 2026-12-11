import type { DateKey } from './types'

// R1: Malaysia Time (Asia/Kuala_Lumpur) is fixed at UTC+8 (no DST).
// Using pure UTC arithmetic avoids device timezone drift and iOS Safari date-parsing quirks (E1, E2, E43).
export const MYT_OFFSET_MS = 8 * 60 * 60 * 1000
const MS_PER_DAY = 24 * 60 * 60 * 1000
const DATE_KEY_RE = /^(\d{4})-(\d{2})-(\d{2})$/
const DATETIME_INPUT_RE = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/

function pad2(n: number): string {
  return String(n).padStart(2, '0')
}

export function isValidDateKey(value: string): value is DateKey {
  const match = DATE_KEY_RE.exec(value)
  if (!match) return false
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const d = new Date(Date.UTC(year, month - 1, day))
  return (
    d.getUTCFullYear() === year &&
    d.getUTCMonth() === month - 1 &&
    d.getUTCDate() === day
  )
}

function parseDateKeyParts(dateKey: DateKey): { year: number; month: number; day: number } {
  if (!isValidDateKey(dateKey)) {
    throw new Error(`Invalid date key: "${dateKey}"`)
  }
  const [y, m, d] = dateKey.split('-').map(Number)
  return { year: y, month: m, day: d }
}

/** R1: Convert an epoch timestamp (ms) into the calendar date in Malaysia Time (UTC+8). */
export function toMytDateKey(epochMs: number): DateKey {
  const shifted = new Date(epochMs + MYT_OFFSET_MS)
  const y = shifted.getUTCFullYear()
  const m = pad2(shifted.getUTCMonth() + 1)
  const d = pad2(shifted.getUTCDate())
  return `${y}-${m}-${d}`
}

/** R1: Epoch ms for 00:00:00.000 MYT on the given calendar date. */
export function startOfMytDayMs(dateKey: DateKey): number {
  const { year, month, day } = parseDateKeyParts(dateKey)
  return Date.UTC(year, month - 1, day, 0, 0, 0, 0) - MYT_OFFSET_MS
}

/** R1: Epoch ms for 23:59:59.999 MYT on the given calendar date. */
export function endOfMytDayMs(dateKey: DateKey): number {
  return startOfMytDayMs(dateKey) + MS_PER_DAY - 1
}

/** Add (or subtract) calendar days to a YYYY-MM-DD date key. */
export function addDays(dateKey: DateKey, days: number): DateKey {
  const { year, month, day } = parseDateKeyParts(dateKey)
  const next = new Date(Date.UTC(year, month - 1, day + days))
  return `${next.getUTCFullYear()}-${pad2(next.getUTCMonth() + 1)}-${pad2(next.getUTCDate())}`
}

/** Whole calendar days from startKey to endKey (0 if same day, 1 if endKey is next day). */
export function daysBetween(startKey: DateKey, endKey: DateKey): number {
  return Math.round((startOfMytDayMs(endKey) - startOfMytDayMs(startKey)) / MS_PER_DAY)
}

/** Change request: true on Saturday (6) or Sunday (0) in Malaysia Time (UTC+8). */
export function isMytWeekend(dateKey: DateKey): boolean {
  const { year, month, day } = parseDateKeyParts(dateKey)
  const dow = new Date(Date.UTC(year, month - 1, day)).getUTCDay()
  return dow === 0 || dow === 6
}

/** Format epoch ms as YYYY-MM-DDTHH:mm in Malaysia Time for <input type="datetime-local"> (R13). */
export function formatMytDateTimeInput(epochMs: number): string {
  const shifted = new Date(epochMs + MYT_OFFSET_MS)
  const y = shifted.getUTCFullYear()
  const m = pad2(shifted.getUTCMonth() + 1)
  const d = pad2(shifted.getUTCDate())
  const hh = pad2(shifted.getUTCHours())
  const mm = pad2(shifted.getUTCMinutes())
  return `${y}-${m}-${d}T${hh}:${mm}`
}

/** Format epoch ms as readable "YYYY-MM-DD HH:mm MYT" for debug display (R13). */
export function formatMytReadout(epochMs: number): string {
  return `${formatMytDateTimeInput(epochMs).replace('T', ' ')} MYT`
}

/** Parse "YYYY-MM-DDTHH:mm" (or with :ss) strictly as Malaysia Time (UTC+8). Returns null if invalid. */
export function parseMytDateTimeInput(value: string): number | null {
  const match = DATETIME_INPUT_RE.exec(value.trim())
  if (!match) return null
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const hour = Number(match[4])
  const minute = Number(match[5])
  const second = match[6] ? Number(match[6]) : 0

  if (hour > 23 || minute > 59 || second > 59) return null
  const datePart = `${match[1]}-${match[2]}-${match[3]}`
  if (!isValidDateKey(datePart)) return null

  return Date.UTC(year, month - 1, day, hour, minute, second, 0) - MYT_OFFSET_MS
}
