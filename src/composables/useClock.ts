import { onMounted, onUnmounted, ref } from 'vue'

const TICK_MS = 200

function detectDebugParam(): boolean {
  if (typeof window === 'undefined') return false
  try {
    return new URLSearchParams(window.location.search).get('debug') === '1'
  } catch {
    return false
  }
}

/**
 * Reactive clock with optional ?debug=1 offset (R1, R13, E7, E13, E36, E43).
 * Offset only applies when URL has ?debug=1, and time keeps ticking naturally from the simulated point.
 */
export function useClock() {
  const isDebugMode = ref(detectDebugParam())
  const offsetMs = ref(0)
  const isSimulated = ref(false)
  const nowMs = ref(Date.now())

  function sync() {
    const activeOffset = isDebugMode.value ? offsetMs.value : 0
    nowMs.value = Date.now() + activeOffset
  }

  function setSimulatedTime(targetEpochMs: number) {
    if (!isDebugMode.value) return
    offsetMs.value = targetEpochMs - Date.now()
    isSimulated.value = true
    sync()
  }

  function useRealTime() {
    offsetMs.value = 0
    isSimulated.value = false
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
