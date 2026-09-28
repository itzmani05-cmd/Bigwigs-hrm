import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { api } from '../lib/api'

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
 * Reports real-time activity for the current BIGWIGS WORKOS tab: a periodic
 * heartbeat so presence (online/offline) stays accurate, and a page-view /
 * page-leave pair on every route change so time-on-page can be measured.
 * Only in-app navigation is tracked — never external sites or apps.
 */
export function useActivityTracking() {
  const location = useLocation()
  const sessionIdRef = useRef<string>(getOrCreateSessionId())

  useEffect(() => {
    const sessionId = sessionIdRef.current
    const sendHeartbeat = () => {
      api
        .post('/activity/heartbeat', { sessionId, currentPath: window.location.pathname })
        .catch(() => {})
    }
    sendHeartbeat()
    const interval = setInterval(sendHeartbeat, HEARTBEAT_INTERVAL_MS)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const sessionId = sessionIdRef.current
    // Only report a leave for a view the server actually recorded. Otherwise a
    // leave can race ahead of the session's creation (React dev mode mounts,
    // unmounts and remounts immediately) and the server rejects it with 400.
    let viewRecorded = false
    api
      .post('/activity/page-view', {
        sessionId,
        url: location.pathname,
        pageName: document.title || location.pathname,
      })
      .then(() => {
        viewRecorded = true
      })
      .catch(() => {})

    return () => {
      if (viewRecorded) api.post('/activity/page-leave', { sessionId }).catch(() => {})
    }
  }, [location.pathname])
}
