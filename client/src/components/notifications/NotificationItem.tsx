import { formatDistanceToNow } from 'date-fns'
import { Bell } from 'lucide-react'
import type { AppNotification } from '../../lib/notificationsApi'

interface NotificationItemProps {
  notification: AppNotification
  onOpen: (notification: AppNotification) => void
}

/** One row, shared by the bell dropdown and the full notifications page. */
const NotificationItem = ({ notification, onOpen }: NotificationItemProps) => {
  const unread = !notification.readAt
  return (
    <button
      type="button"
      onClick={() => onOpen(notification)}
      className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-surface-container ${
        unread ? 'bg-primary/5' : ''
      }`}
    >
      <span
        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
          unread ? 'bg-primary/10 text-primary' : 'bg-surface-container text-on-surface-variant'
        }`}
      >
        <Bell size={15} strokeWidth={1.75} />
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block text-sm text-on-surface ${unread ? 'font-semibold' : ''}`}>{notification.title}</span>
        {notification.body && (
          <span className="mt-0.5 line-clamp-2 block text-xs text-on-surface-variant">{notification.body}</span>
        )}
        <span className="mt-1 block text-xs text-on-surface-variant">
          {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
        </span>
      </span>
      {unread && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" aria-label="Unread" />}
    </button>
  )
}

export default NotificationItem
