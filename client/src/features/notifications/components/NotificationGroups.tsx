import { groupByDay } from '@/features/notifications/utils/notificationMeta'
import type { AppNotification } from '@/features/notifications/api/notifications'
import NotificationItem from './NotificationItem'

/** Notifications under Today / Yesterday / This week / Earlier headings. */
const NotificationGroups = ({
  items,
  onOpen,
  onMarkRead,
  compact = false,
}: {
  items: AppNotification[]
  onOpen: (notification: AppNotification) => void
  onMarkRead?: (notification: AppNotification) => void
  compact?: boolean
}) => (
  <div>
    {groupByDay(items).map((group) => (
      <section key={group.label} aria-label={group.label}>
        <h3
          className={`sticky top-0 z-[1] border-y border-border-soft bg-surface-container-low/95 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted backdrop-blur first:border-t-0 ${
            compact ? 'px-4 py-1.5' : 'px-5 py-2'
          }`}
        >
          {group.label}
        </h3>
        <ul className="divide-y divide-border-soft">
          {group.items.map((notification) => (
            <li key={notification.id}>
              <NotificationItem notification={notification} onOpen={onOpen} onMarkRead={onMarkRead} compact={compact} />
            </li>
          ))}
        </ul>
      </section>
    ))}
  </div>
)

export default NotificationGroups
