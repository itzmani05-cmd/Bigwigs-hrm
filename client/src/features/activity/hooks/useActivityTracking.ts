import { useEffect, useRef } from 'react'
import { api } from '@/shared/api/client'

// Matches the recommended 30-60s window from the server's activity module —
// frequent enough for presence to feel live, not so frequent it floods the API.
const HEARTBEAT_INTERVAL_MS = 45_000
const SESSION_STORAGE_KEY = 'bigwigs-activity-session-id'

function getOrCreateSessionId(): string {
  let id = sessionStorage.getItem(SESSION_STORAGE_KEY)
  if (!id) {
    id = crypto.randomUUID()
    sessionStorage.setItem(SESSION_STORAGE_KEY, id)
  }
  return id
}

/**
 * Reports a periodic heartbeat for the current BIGWIGS WORKOS tab so presence
 * (online/offline) stays accurate, paused while the tab is hidden. Page visits
 * are deliberately not tracked.
 */
export function useActivityTracking() {
  const sessionIdRef = useRef<string>(getOrCreateSessionId())

  useEffect(() => {
    const sessionId = sessionIdRef.current
    const sendHeartbeat = () => {
      api
        .post('/activity/heartbeat', { sessionId, currentPath: window.location.pathname })
        .catch(() => {})
    }
    let interval: ReturnType<typeof setInterval> | undefined
    const start = () => {
      if (interval) return
      sendHeartbeat()
      interval = setInterval(sendHeartbeat, HEARTBEAT_INTERVAL_MS)
    }
    const stop = () => {
      if (interval) clearInterval(interval)
      interval = undefined
    }
    // A hidden tab isn't being used, so it reports nothing and presence ages
    // out to offline; coming back sends one heartbeat straight away.
    const onVisibility = () => (document.visibilityState === 'visible' ? start() : stop())

    if (document.visibilityState === 'visible') start()
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      stop()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])
}
