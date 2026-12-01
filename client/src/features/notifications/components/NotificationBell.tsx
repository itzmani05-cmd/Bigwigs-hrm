import { useQuery } from '@tanstack/react-query'
import { Bell, BellRing, CheckCheck, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { getApiErrorMessage } from '@/shared/api/client'
import { useNotificationSound } from '@/features/notifications/utils/notificationSound'
import { fetchNotifications, NOTIFICATIONS_RECENT_KEY } from '@/features/notifications/api/notifications'
import { ListSkeleton } from '@/shared/components/ui/Skeleton'
import NotificationGroups from './NotificationGroups'
import { useNotificationActions } from '@/features/notifications/hooks/useNotificationActions'
import { useNotificationStream } from '@/features/notifications/hooks/useNotificationStream'

const RECENT_COUNT = 10

const iconButton =
  'app-icon-btn relative flex h-10 w-10 items-center justify-center rounded-full border border-border-base bg-header text-on-surface transition-colors hover:bg-page active:scale-95 focus-visible:border-sidebar-accent focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-sidebar-active'

const FILTERS = [
  { label: 'All', unreadOnly: false },
  { label: 'Unread', unreadOnly: true },
] as const

/** Bell with a live unread badge and a dropdown of the latest notifications. */
const NotificationBell = () => {
  const [open, setOpen] = useState(false)
  const [unreadOnly, setUnreadOnly] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { unread } = useNotificationStream()
  const [sound, setSound] = useNotificationSound()
  const { open: openNotification, markRead, markAllRead, markingAll } = useNotificationActions(() => setOpen(false))

  const {
    data: items = [],
    isLoading,
    error,
  } = useQuery({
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

  const shown = unreadOnly ? items.filter((notification) => !notification.readAt) : items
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
        <Bell size={18} strokeWidth={1.8} />
        {unread > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger-dot px-1 text-[10px] font-semibold tabular-nums shadow-[0_0_0_2px_var(--color-header)] leading-none text-on-accent">
            {unread > 99 ? '99+' : unread}
          </span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Notifications"
          className="ui-dropdown menu-pop absolute right-0 top-full z-20 mt-2 w-[min(25rem,calc(100vw-2rem))] overflow-hidden rounded-surface border border-border-base bg-surface-container-lowest shadow-lg"
        >
          <div className="flex items-center gap-2 px-4 pb-2 pt-3">
            <h2 className="text-[15px] font-semibold tracking-tight text-on-surface">Notifications</h2>
            {unread > 0 && (
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-primary">
                {unread} new
              </span>
            )}
            <button
              type="button"
              onClick={() => setSound(!sound)}
              aria-pressed={sound}
              aria-label={sound ? 'Turn notification sound off' : 'Turn notification sound on'}
              title={sound ? 'Sound on' : 'Sound off'}
              className="ml-auto flex h-8 w-8 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container"
            >
              {sound ? <Volume2 size={15} strokeWidth={1.75} /> : <VolumeX size={15} strokeWidth={1.75} />}
            </button>
            <button
              type="button"
              onClick={markAllRead}
              disabled={unread === 0 || markingAll}
              aria-label="Mark all as read"
              title="Mark all as read"
              className="flex h-8 w-8 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container disabled:cursor-not-allowed disabled:opacity-40"
            >
              <CheckCheck size={16} strokeWidth={1.75} />
            </button>
          </div>

          <div role="tablist" aria-label="Filter" className="flex gap-1 border-b border-border-base px-4">
            {FILTERS.map((filter) => (
              <button
                key={filter.label}
                type="button"
                role="tab"
                aria-selected={unreadOnly === filter.unreadOnly}
                onClick={() => setUnreadOnly(filter.unreadOnly)}
                className={`-mb-px border-b-2 px-3 py-2 text-[13px] font-semibold transition-colors ${
                  unreadOnly === filter.unreadOnly
                    ? 'border-primary text-primary'
                    : 'border-transparent text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {filter.label}
              </button>
            ))}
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
            ) : shown.length === 0 ? (
              <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-success/10 text-success-text">
                  <BellRing size={20} strokeWidth={1.6} />
                </span>
                <p className="text-sm font-semibold text-on-surface">You&rsquo;re all caught up</p>
                <p className="text-xs text-on-surface-variant">
                  {unreadOnly ? 'No unread notifications.' : 'New updates will show up here.'}
                </p>
              </div>
            ) : (
              <NotificationGroups items={shown} onOpen={openNotification} onMarkRead={markRead} compact />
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
