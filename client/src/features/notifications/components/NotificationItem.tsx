import { format, formatDistanceToNowStrict } from 'date-fns'
import { Check } from 'lucide-react'
import { notificationMeta, TONE_TILE } from '@/features/notifications/utils/notificationMeta'
import type { AppNotification } from '@/features/notifications/api/notifications'

interface NotificationItemProps {
  notification: AppNotification
  onOpen: (notification: AppNotification) => void
  /** Adds a hover "mark as read" button for unread rows. */
  onMarkRead?: (notification: AppNotification) => void
  /** Smaller icon and tighter padding for the bell dropdown. */
  compact?: boolean
}

/** "5m", "3h", "2d" style age: short enough to sit on the right of the row. */
const shortAge = (iso: string) =>
  formatDistanceToNowStrict(new Date(iso))
    .replace(/ seconds?/, 's')
    .replace(/ minutes?/, 'm')
    .replace(/ hours?/, 'h')
    .replace(/ days?/, 'd')
    .replace(/ months?/, 'mo')
    .replace(/ years?/, 'y')

/** One row, shared by the bell dropdown and the full notifications page. */
const NotificationItem = ({ notification, onOpen, onMarkRead, compact = false }: NotificationItemProps) => {
  const unread = !notification.readAt
  const { icon: Icon, tone, category } = notificationMeta(notification.type)
  const created = new Date(notification.createdAt)

  return (
    <div className={`group relative ${unread ? 'ui-unread bg-primary/[0.04]' : ''}`}>
      {unread && <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[3px] bg-primary" />}
      <button
        type="button"
        onClick={() => onOpen(notification)}
        className={`flex w-full items-start gap-3 text-left transition-colors hover:bg-surface-container-low focus-visible:bg-surface-container-low focus-visible:outline-none ${
          compact ? 'px-4 py-3' : 'px-5 py-4'
        }`}
      >
        <span
          className={`flex shrink-0 items-center justify-center rounded-xl ${TONE_TILE[tone]} ${compact ? 'h-9 w-9' : 'h-10 w-10'}`}
        >
          <Icon size={compact ? 16 : 18} strokeWidth={1.8} />
        </span>
        <span className="min-w-0 flex-1 pr-8">
          <span className="flex items-center gap-2">
            <span className={`line-clamp-2 text-sm text-on-surface ${unread ? 'font-semibold' : 'font-medium'}`}>
              {notification.title}
            </span>
          </span>
          {notification.body && (
            <span
              className={`mt-0.5 block text-[13px] leading-snug text-on-surface-variant ${compact ? 'line-clamp-2' : 'line-clamp-3'}`}
            >
              {notification.body}
            </span>
          )}
          <span className="mt-1.5 flex items-center gap-1.5 text-xs text-ink-muted">
            <span className="font-semibold uppercase tracking-[0.06em]">{category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={notification.createdAt} title={format(created, 'EEE d MMM yyyy, h:mm a')}>
              {shortAge(notification.createdAt)} ago
            </time>
            {unread && <span className="sr-only"> (unread)</span>}
          </span>
        </span>
      </button>

      {unread && (
        <span className="pointer-events-none absolute right-4 top-4 flex items-center">
          <span
            className="ui-unread-dot h-2 w-2 rounded-full bg-primary transition-opacity group-hover:opacity-0 group-focus-within:opacity-0"
            aria-hidden="true"
          />
        </span>
      )}
      {unread && onMarkRead && (
        <button
          type="button"
          onClick={() => onMarkRead(notification)}
          aria-label={`Mark "${notification.title}" as read`}
          title="Mark as read"
          className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-border-base bg-surface-container-lowest text-on-surface-variant opacity-0 shadow-sm transition hover:bg-primary hover:text-on-primary focus-visible:opacity-100 group-hover:opacity-100"
        >
          <Check size={14} strokeWidth={2.2} />
        </button>
      )}
    </div>
  )
}

export default NotificationItem
