import { useQuery } from '@tanstack/react-query'
import { Bell, CheckCheck, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { getApiErrorMessage } from '../../lib/api'
import { useNotificationSound } from '../../lib/notificationSound'
import { fetchNotifications, NOTIFICATIONS_RECENT_KEY } from '../../lib/notificationsApi'
import { ListSkeleton } from '../ui/Skeleton'
import NotificationItem from './NotificationItem'
import { useNotificationActions } from './useNotificationActions'
import { useNotificationStream } from './useNotificationStream'

const RECENT_COUNT = 10

const iconButton =
  'relative flex h-8 w-8 items-center justify-center rounded-surface text-on-surface-variant transition-all hover:bg-surface-container active:scale-95'

/** Bell with a live unread badge and a dropdown of the latest notifications. */
const NotificationBell = () => {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { unread } = useNotificationStream()
  const [sound, setSound] = useNotificationSound()
  const { open: openNotification, markAllRead, markingAll } = useNotificationActions(() => setOpen(false))

  const { data: items = [], isLoading, error } = useQuery({
    queryKey: NOTIFICATIONS_RECENT_KEY,
    queryFn: () => fetchNotifications({ limit: RECENT_COUNT }),
    enabled: open,
  })

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const label = unread > 0 ? `Notifications, ${unread} unread` : 'Notifications'

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className={iconButton}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={label}
        title="Notifications"
      >
        <Bell size={18} strokeWidth={1.75} />
        {unread > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-bold leading-none text-white">
            {unread > 99 ? '99+' : unread}
          </span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Notifications"
          className="absolute right-0 top-full z-20 mt-2 w-[min(24rem,calc(100vw-2rem))] overflow-hidden rounded-surface border border-border-base bg-surface-container-lowest shadow-lg"
        >
          <div className="flex items-center justify-between border-b border-border-base px-4 py-3">
            <h2 className="text-sm font-semibold text-on-surface">Notifications</h2>
            <button
              type="button"
              onClick={() => setSound(!sound)}
              aria-pressed={sound}
              aria-label={sound ? 'Turn notification sound off' : 'Turn notification sound on'}
              title={sound ? 'Sound on' : 'Sound off'}
              className="ml-auto mr-3 flex h-7 w-7 items-center justify-center rounded-control text-on-surface-variant hover:bg-surface-container"
            >
              {sound ? <Volume2 size={15} strokeWidth={1.75} /> : <VolumeX size={15} strokeWidth={1.75} />}
            </button>
            <button
              type="button"
              onClick={markAllRead}
              disabled={unread === 0 || markingAll}
              className="flex items-center gap-1 text-xs font-semibold text-primary hover:underline disabled:cursor-not-allowed disabled:opacity-50 disabled:no-underline"
            >
              <CheckCheck size={14} strokeWidth={1.75} />
              Mark all as read
            </button>
          </div>

          <div className="max-h-[26rem] overflow-y-auto">
            {isLoading ? (
              <div className="p-4">
                <ListSkeleton rows={4} label="Loading notifications" />
              </div>
            ) : error ? (
              <p className="px-4 py-6 text-center text-sm text-danger-text">
                {getApiErrorMessage(error, 'Could not load notifications.')}
              </p>
            ) : items.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-on-surface-variant">You're all caught up.</p>
            ) : (
              <ul className="divide-y divide-border-base">
                {items.map((notification) => (
                  <li key={notification.id}>
                    <NotificationItem notification={notification} onOpen={openNotification} />
                  </li>
                ))}
              </ul>
            )}
          </div>

          <Link
            to="/notifications"
            onClick={() => setOpen(false)}
            className="block border-t border-border-base px-4 py-2.5 text-center text-sm font-semibold text-primary hover:bg-surface-container"
          >
            View all
          </Link>
        </div>
      )}
    </div>
  )
}

export default NotificationBell
