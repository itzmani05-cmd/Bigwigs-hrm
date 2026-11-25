import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { playNotificationSound } from '@/features/notifications/utils/notificationSound'
import {
  fetchUnreadCount,
  markNotificationRead,
  notificationStreamUrl,
  NOTIFICATIONS_KEY,
  NOTIFICATIONS_UNREAD_KEY,
  type AppNotification,
} from '@/features/notifications/api/notifications'

const RECONNECT_DELAY_MS = 5_000
// Safety net if the live stream is blocked (some proxies buffer SSE).
const POLL_INTERVAL_MS = 60_000
const TOAST_DURATION_MS = 6_000

/** Chat mentions are the one kind we hide while the chat they came from is on screen. */
const CHAT_TYPE = 'CHAT_MENTION'

/** True when the notification points at the page (and chat tab) the person is already reading. */
export const isViewingLink = (link: string | null, location: { pathname: string; search: string }) => {
  if (!link?.startsWith('/')) return false
  const target = new URL(link, window.location.origin)
  if (target.pathname !== location.pathname) return false
  const wanted = target.searchParams.get('tab')
  return !wanted || wanted === new URLSearchParams(location.search).get('tab')
}

/**
 * Keeps the unread count fresh and announces new notifications: a live stream
 * pushes them as they happen (toast + optional sound), with a slow poll as a
 * fallback. Mount once (the bell in the top bar).
 */
export const useNotificationStream = () => {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const location = useLocation()

  // The stream stays open across navigation, so it reads the latest of these from refs.
  const locationRef = useRef(location)
  const navigateRef = useRef(navigate)
  useEffect(() => {
    locationRef.current = location
    navigateRef.current = navigate
  })

  const { data: unread = 0 } = useQuery({
    queryKey: NOTIFICATIONS_UNREAD_KEY,
    queryFn: fetchUnreadCount,
    refetchInterval: POLL_INTERVAL_MS,
    refetchOnWindowFocus: true,
  })

  useEffect(() => {
    if (typeof EventSource === 'undefined') return
    let source: EventSource | null = null
    let retry: ReturnType<typeof setTimeout> | null = null
    let disposed = false
    let dropped = false

    const refresh = () => queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_KEY })

    const announce = (notification: AppNotification) => {
      const watching =
        notification.type === CHAT_TYPE &&
        document.visibilityState === 'visible' &&
        isViewingLink(notification.link, locationRef.current)
      if (watching) {
        // They can already see it, so don't leave it counted as unread.
        markNotificationRead(notification.id).then(refresh, refresh)
        return
      }

      const link = notification.link
      toast(notification.title, {
        id: notification.id,
        description: notification.body ?? undefined,
        duration: TOAST_DURATION_MS,
        action: link?.startsWith('/')
          ? {
              label: 'View',
              onClick: () => {
                markNotificationRead(notification.id).then(refresh, refresh)
                navigateRef.current(link)
              },
            }
          : undefined,
      })
      playNotificationSound()
      refresh()
    }

    const connect = () => {
      source = new EventSource(notificationStreamUrl(), { withCredentials: true })

      source.onopen = () => {
        // Anything sent while the stream was down is picked up here.
        if (dropped) {
          dropped = false
          refresh()
        }
      }

      source.onerror = () => {
        dropped = true
        if (source?.readyState === EventSource.CLOSED && !disposed) {
          source.close()
          retry = setTimeout(connect, RECONNECT_DELAY_MS)
        }
      }

      source.addEventListener('notification', (event) => {
        try {
          announce(JSON.parse((event as MessageEvent<string>).data) as AppNotification)
        } catch {
          refresh()
        }
      })
    }

    connect()

    return () => {
      disposed = true
      if (retry) clearTimeout(retry)
      source?.close()
    }
  }, [queryClient])

  return { unread }
}
