import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { BellRing, CheckCheck } from 'lucide-react'
import { useState } from 'react'
import NotificationGroups from '@/features/notifications/components/NotificationGroups'
import { useNotificationActions } from '@/features/notifications/hooks/useNotificationActions'
import { buttonClass } from '@/shared/components/ui/Button'
import { Card } from '@/shared/components/ui/Card'
import PageHeader from '@/shared/components/ui/PageHeader'
import { ListSkeleton } from '@/shared/components/ui/Skeleton'
import { ErrorState } from '@/shared/components/ui/States'
import { getApiErrorMessage } from '@/shared/api/client'
import { notificationMeta } from '@/features/notifications/utils/notificationMeta'
import {
  fetchNotifications,
  fetchUnreadCount,
  NOTIFICATIONS_KEY,
  NOTIFICATIONS_UNREAD_KEY,
  NOTIFICATION_PAGE_SIZE,
} from '@/features/notifications/api/notifications'

type Tab = 'all' | 'unread'

const TABS: Array<{ id: Tab; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'unread', label: 'Unread' },
]

const NotificationsPage = () => {
  const [tab, setTab] = useState<Tab>('all')
  const [category, setCategory] = useState<string | null>(null)
  const { open, markRead, markAllRead, markingAll } = useNotificationActions()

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
  const categories = [...new Set(all.map((notification) => notificationMeta(notification.type).category))].sort()
  // A chip for a category that has since vanished must not leave the list empty.
  const activeCategory = category && categories.includes(category) ? category : null
  const items = all.filter(
    (notification) =>
      (tab === 'all' || !notification.readAt) &&
      (!activeCategory || notificationMeta(notification.type).category === activeCategory),
  )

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
              <span className="ml-1.5 rounded-full bg-primary/10 px-1.5 py-0.5 text-xs text-primary">
                {unreadCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {categories.length > 1 && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {[null, ...categories].map((name) => (
            <button
              key={name ?? 'all'}
              type="button"
              aria-pressed={activeCategory === name}
              onClick={() => setCategory(name)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                activeCategory === name
                  ? 'border-primary bg-primary text-on-primary'
                  : 'border-border-base bg-surface-container-lowest text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {name ?? 'All categories'}
            </button>
          ))}
        </div>
      )}

      <Card className="overflow-hidden p-0">
        {isLoading ? (
          <div className="p-5">
            <ListSkeleton rows={6} label="Loading notifications" />
          </div>
        ) : error ? (
          <div className="p-5">
            <ErrorState message={getApiErrorMessage(error, 'Could not load notifications.')} />
          </div>
        ) : items.length === 0 && !hasNextPage ? (
          <div className="flex flex-col items-center gap-2 px-5 py-14 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success-text">
              <BellRing size={22} strokeWidth={1.6} />
            </span>
            <p className="text-sm font-semibold text-on-surface">
              {tab === 'unread' || activeCategory ? 'Nothing here' : 'No notifications yet'}
            </p>
            <p className="text-sm text-on-surface-variant">
              {tab === 'unread'
                ? 'You’re all caught up.'
                : activeCategory
                  ? 'Try another category.'
                  : 'Updates about your work will appear here.'}
            </p>
          </div>
        ) : (
          <>
            <NotificationGroups items={items} onOpen={open} onMarkRead={markRead} />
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
