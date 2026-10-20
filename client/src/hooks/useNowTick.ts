import { useEffect, useState } from 'react'

/**
 * Forces a periodic re-render so live-elapsed-time displays stay fresh.
 * Paused while the tab is hidden (nobody is looking), and refreshed right away
 * when the tab becomes visible again.
 */
export function useNowTick(intervalMs = 30_000) {
  const [, setTick] = useState(0)
  useEffect(() => {
    const bump = () => setTick((tick) => tick + 1)
    let id: ReturnType<typeof setInterval> | null = null
    const start = () => {
      if (id === null) id = setInterval(bump, intervalMs)
    }
    const stop = () => {
      if (id !== null) clearInterval(id)
      id = null
    }
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        bump()
        start()
      } else {
        stop()
      }
    }

    if (document.visibilityState === 'visible') start()
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      stop()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [intervalMs])
}
