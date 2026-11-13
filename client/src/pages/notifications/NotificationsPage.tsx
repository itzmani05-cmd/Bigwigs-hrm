import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { CheckCheck } from 'lucide-react'
import { useState } from 'react'
import NotificationItem from '../../components/notifications/NotificationItem'
import { useNotificationActions } from '../../components/notifications/useNotificationActions'
import { buttonClass } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import PageHeader from '../../components/ui/PageHeader'
import { ListSkeleton } from '../../components/ui/Skeleton'
import { EmptyState, ErrorState } from '../../components/ui/States'
import { getApiErrorMessage } from '../../lib/api'
import {
  fetchNotifications,
  fetchUnreadCount,
  NOTIFICATIONS_KEY,
  NOTIFICATIONS_UNREAD_KEY,
  NOTIFICATION_PAGE_SIZE,
} from '../../lib/notificationsApi'

type Tab = 'all' | 'unread'

const TABS: Array<{ id: Tab; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'unread', label: 'Unread' },
]

const NotificationsPage = () => {
  const [tab, setTab] = useState<Tab>('all')
  const { open, markAllRead, markingAll } = useNotificationActions()

  const { data: unreadCount = 0 } = useQuery({ queryKey: NOTIFICATIONS_UNREAD_KEY, queryFn: fetchUnreadCount })

  const { data, isLoading, error, hasNextPage, fetchNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: [...NOTIFICATIONS_KEY, 'page'],
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam }) => fetchNotifications({ limit: NOTIFICATION_PAGE_SIZE, before: pageParam }),
    // The API pages by "older than this timestamp"; a short page means we've reached the end.
    getNextPageParam: (lastPage) =>
      lastPage.length === NOTIFICATION_PAGE_SIZE ? lastPage[lastPage.length - 1].createdAt : undefined,
  })

  const all = data?.pages.flat() ?? []
  const items = tab === 'unread' ? all.filter((notification) => !notification.readAt) : all

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications"
        subtitle="Updates about your requests, approvals, payroll and more."
        actions={
          <button
            type="button"
            onClick={markAllRead}
            disabled={unreadCount === 0 || markingAll}
            className={buttonClass('secondary')}
          >
            <CheckCheck size={16} strokeWidth={1.75} />
            Mark all as read
          </button>
        }
      />

      <div role="tablist" aria-label="Filter notifications" className="flex gap-1 border-b border-border-base">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`-mb-px border-b-2 px-4 py-2 text-sm font-semibold transition-colors ${
              tab === id
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {label}
            {id === 'unread' && unreadCount > 0 && (
              <span className="ml-1.5 rounded-full bg-primary/10 px-1.5 py-0.5 text-xs text-primary">{unreadCount}</span>
            )}
          </button>
        ))}
      </div>

      <Card className="p-0">
        {isLoading ? (
          <div className="p-5">
            <ListSkeleton rows={6} label="Loading notifications" />
          </div>
        ) : error ? (
          <div className="p-5">
            <ErrorState message={getApiErrorMessage(error, 'Could not load notifications.')} />
          </div>
        ) : items.length === 0 && !hasNextPage ? (
          <div className="p-5">
            <EmptyState
              message={tab === 'unread' ? 'No unread notifications.' : 'No notifications yet.'}
              hint={tab === 'unread' ? "You're all caught up." : undefined}
            />
          </div>
        ) : (
          <>
            <ul className="divide-y divide-border-base">
              {items.map((notification) => (
                <li key={notification.id}>
                  <NotificationItem notification={notification} onOpen={open} />
                </li>
              ))}
            </ul>
            {hasNextPage && (
              <div className="border-t border-border-base p-3 text-center">
                <button
                  type="button"
                  onClick={() => fetchNextPage()}
                  disabled={isFetchingNextPage}
                  className={buttonClass('secondary', 'sm')}
                >
                  {isFetchingNextPage ? 'Loading...' : 'Load more'}
                </button>
              </div>
            )}
          </>
        )}
      </Card>
    </div>
  )
}

export default NotificationsPage
