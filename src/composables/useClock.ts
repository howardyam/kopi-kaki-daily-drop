import { onMounted, onUnmounted, ref } from 'vue'

const TICK_MS = 200
const DEBUG_OFFSET_KEY = 'kopi_kaki_debug_offset_ms'

function detectDebugParam(): boolean {
  if (typeof window === 'undefined') return false
  try {
    return new URLSearchParams(window.location.search).get('debug') === '1'
  } catch {
    return false
  }
}

function loadSavedOffset(debugEnabled: boolean): number | null {
  if (!debugEnabled || typeof window === 'undefined') return null
  try {
    const raw = window.sessionStorage.getItem(DEBUG_OFFSET_KEY)
    if (raw === null) return null
    const parsed = Number(raw)
    return Number.isFinite(parsed) ? parsed : null
  } catch {
    return null
  }
}

function saveOffset(offset: number | null) {
  if (typeof window === 'undefined') return
  try {
    if (offset === null) {
      window.sessionStorage.removeItem(DEBUG_OFFSET_KEY)
    } else {
      window.sessionStorage.setItem(DEBUG_OFFSET_KEY, String(offset))
    }
  } catch {
    // Ignore private browsing / storage errors
  }
}

/**
 * Reactive clock with optional ?debug=1 offset (R1, R13, E7, E13, E36, E43).
 * Offset ONLY applies when URL has ?debug=1, persists across refresh in sessionStorage
 * so reload tests work under simulated time, and ticks forward naturally.
 */
export function useClock() {
  const isDebugMode = ref(detectDebugParam())
  const initialSaved = loadSavedOffset(isDebugMode.value)
  const offsetMs = ref(initialSaved ?? 0)
  const isSimulated = ref(initialSaved !== null)
  const nowMs = ref(Date.now() + (isDebugMode.value ? offsetMs.value : 0))

  function sync() {
    const activeOffset = isDebugMode.value ? offsetMs.value : 0
    nowMs.value = Date.now() + activeOffset
  }

  function setSimulatedTime(targetEpochMs: number) {
    if (!isDebugMode.value) return
    offsetMs.value = targetEpochMs - Date.now()
    isSimulated.value = true
    saveOffset(offsetMs.value)
    sync()
  }

  function useRealTime() {
    offsetMs.value = 0
    isSimulated.value = false
    saveOffset(null)
    sync()
  }

  let timerId: number | null = null

  function handleResume() {
    // E13 / E43: Immediately re-sync when returning from phone lock or background app
    sync()
  }

  onMounted(() => {
    sync()
    timerId = window.setInterval(sync, TICK_MS)
    document.addEventListener('visibilitychange', handleResume)
    window.addEventListener('pageshow', handleResume)
    window.addEventListener('focus', handleResume)
  })

  onUnmounted(() => {
    if (timerId !== null) {
      window.clearInterval(timerId)
    }
    document.removeEventListener('visibilitychange', handleResume)
    window.removeEventListener('pageshow', handleResume)
    window.removeEventListener('focus', handleResume)
  })

  return {
    isDebugMode,
    isSimulated,
    nowMs,
    setSimulatedTime,
    useRealTime,
  }
}
