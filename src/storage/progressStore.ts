import type { ActiveSession, PlayRecord, PlayerProgress, UnlockedTier } from '../domain/types'

export const STORAGE_KEY = 'kopi_kaki_daily_drop_v1'

export interface StorageLike {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
  removeItem(key: string): void
}

export function createEmptyProgress(): PlayerProgress {
  return {
    version: 1,
    plays: {},
    unlockedTiers: [],
    activeSession: null,
  }
}

/** Create an in-memory fallback when localStorage is blocked (E33). */
export function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>()
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value)
    },
    removeItem: (key) => {
      map.delete(key)
    },
  }
}

/** Detect usable browser localStorage safely inside try/catch (E33, E43). */
export function resolveStorage(candidate?: StorageLike): {
  storage: StorageLike
  persistent: boolean
} {
  if (candidate) {
    return { storage: candidate, persistent: true }
  }
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const probeKey = `${STORAGE_KEY}__probe`
      window.localStorage.setItem(probeKey, '1')
      window.localStorage.removeItem(probeKey)
      return { storage: window.localStorage, persistent: true }
    }
  } catch {
    // Blocked in strict private browsing / quota error (E33)
  }
  return { storage: createMemoryStorage(), persistent: false }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function isPlayRecord(value: unknown): value is PlayRecord {
  if (!isRecord(value)) return false
  return (
    typeof value.dateKey === 'string' &&
    typeof value.dayNumber === 'number' &&
    typeof value.setNumber === 'number' &&
    typeof value.correctCount === 'number' &&
    typeof value.totalQuestions === 'number' &&
    typeof value.answerPoints === 'number' &&
    typeof value.bonusPoints === 'number' &&
    typeof value.streak === 'number' &&
    typeof value.multiplier === 'number' &&
    typeof value.points === 'number' &&
    typeof value.completedAt === 'number'
  )
}

function isUnlockedTier(value: unknown): value is UnlockedTier {
  if (!isRecord(value)) return false
  return (
    typeof value.name === 'string' &&
    typeof value.minPoints === 'number' &&
    typeof value.reward === 'string' &&
    typeof value.unlockedAt === 'number'
  )
}

function isActiveSession(value: unknown): value is ActiveSession {
  if (!isRecord(value)) return false
  return (
    typeof value.dateKey === 'string' &&
    typeof value.dayNumber === 'number' &&
    typeof value.setNumber === 'number' &&
    typeof value.questionIndex === 'number' &&
    typeof value.questionStartedAt === 'number' &&
    typeof value.awaitingNext === 'boolean' &&
    Array.isArray(value.answers)
  )
}

/** E32: Safely parse stored progress. Corrupt JSON or invalid shape falls back to a clean start. */
export function loadProgress(storage: StorageLike): PlayerProgress {
  try {
    const raw = storage.getItem(STORAGE_KEY)
    if (!raw) return createEmptyProgress()
    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed) || parsed.version !== 1) {
      return createEmptyProgress()
    }

    const plays: Record<string, PlayRecord> = {}
    if (isRecord(parsed.plays)) {
      for (const [key, val] of Object.entries(parsed.plays)) {
        if (isPlayRecord(val)) {
          plays[key] = val
        }
      }
    }

    const unlockedTiers: UnlockedTier[] = Array.isArray(parsed.unlockedTiers)
      ? parsed.unlockedTiers.filter(isUnlockedTier)
      : []

    const activeSession = isActiveSession(parsed.activeSession) ? parsed.activeSession : null

    return {
      version: 1,
      plays,
      unlockedTiers,
      activeSession,
    }
  } catch {
    return createEmptyProgress()
  }
}

export function saveProgress(storage: StorageLike, progress: PlayerProgress): boolean {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(progress))
    return true
  } catch {
    return false
  }
}

export function clearProgress(storage: StorageLike): PlayerProgress {
  try {
    storage.removeItem(STORAGE_KEY)
  } catch {
    // ignore storage errors
  }
  return createEmptyProgress()
}

/**
 * E18 (Two tabs open at once):
 * Re-read latest persisted progress right before saving a completed play so a second tab
 * cannot overwrite or double-count a day that was already saved.
 */
export function recordPlaySafely(
  storage: StorageLike,
  play: PlayRecord,
  unlockedTiers: UnlockedTier[],
): { progress: PlayerProgress; recorded: boolean } {
  const latest = loadProgress(storage)
  if (latest.plays[play.dateKey]) {
    // Already recorded in another tab — clear any stale local session and keep the saved record
    const synced: PlayerProgress = {
      ...latest,
      activeSession:
        latest.activeSession?.dateKey === play.dateKey ? null : latest.activeSession,
    }
    saveProgress(storage, synced)
    return { progress: synced, recorded: false }
  }

  // Merge unlocked tiers with any unlocked in another tab (never lose a tier)
  const mergedTierMap = new Map<string, UnlockedTier>()
  for (const t of [...latest.unlockedTiers, ...unlockedTiers]) {
    if (!mergedTierMap.has(t.name)) {
      mergedTierMap.set(t.name, t)
    }
  }

  const next: PlayerProgress = {
    version: 1,
    plays: {
      ...latest.plays,
      [play.dateKey]: play,
    },
    unlockedTiers: [...mergedTierMap.values()].sort((a, b) => a.minPoints - b.minPoints),
    activeSession:
      latest.activeSession?.dateKey === play.dateKey ? null : latest.activeSession,
  }

  saveProgress(storage, next)
  return { progress: next, recorded: true }
}
