import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { formatDistanceToNow } from 'date-fns'
import { useState } from 'react'
import { getApiErrorMessage } from '../../lib/api'
import { fetchUserActivity, fetchUserSessions, formatDuration, type PresenceStatus } from '../../lib/activityApi'
import { formatDateTime } from '../../lib/format'
import { Card, CardHeader } from '../ui/Card'
import { ListSkeleton } from '../ui/Skeleton'
import { EmptyState, ErrorState } from '../ui/States'

export const PresenceBadge = ({ status, lastActiveAt }: { status: PresenceStatus; lastActiveAt: string | null }) => (
  <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
    <span className={`h-2 w-2 rounded-full ${status === 'ONLINE' ? 'bg-success' : 'bg-outline'}`} aria-hidden="true" />
    <span className={status === 'ONLINE' ? 'text-success-text' : 'text-on-surface-variant'}>
      {status === 'ONLINE'
        ? 'Online'
        : lastActiveAt
          ? `Last seen ${formatDistanceToNow(new Date(lastActiveAt), { addSuffix: true })}`
          : 'No activity recorded yet'}
    </span>
  </span>
)

const SESSIONS_PAGE_SIZE = 10

/**
 * Presence, recent pages and sign-in sessions for one user. Omit `userId` to
 * show the signed-in user's own activity.
 */
const UserActivityDetail = ({ userId, selfUserId }: { userId?: string; selfUserId?: string }) => {
  const [page, setPage] = useState(1)
  const sessionsUserId = userId ?? selfUserId

  const activity = useQuery({
    queryKey: ['activity', 'user', userId ?? 'me'],
    queryFn: () => fetchUserActivity(userId),
  })
  const sessions = useQuery({
    queryKey: ['activity', 'sessions', sessionsUserId, page],
    queryFn: () => fetchUserSessions(sessionsUserId!, page, SESSIONS_PAGE_SIZE),
    enabled: Boolean(sessionsUserId),
    placeholderData: keepPreviousData,
  })

  const totalPages = Math.max(1, Math.ceil((sessions.data?.total ?? 0) / SESSIONS_PAGE_SIZE))

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader title="Recent pages" subtitle="The last 20 pages opened in the app." />
        {activity.isLoading ? (
          <ListSkeleton rows={4} avatar={false} label="Loading activity" />
        ) : activity.error || !activity.data ? (
          <ErrorState message={getApiErrorMessage(activity.error, 'Could not load activity.')} />
        ) : (
          <>
            <div className="mb-3">
              <PresenceBadge status={activity.data.status} lastActiveAt={activity.data.lastActiveAt} />
              {activity.data.currentPath && (
                <span className="ml-2 text-xs text-on-surface-variant">on {activity.data.currentPath}</span>
              )}
            </div>
            {activity.data.recentPageVisits.length === 0 ? (
              <EmptyState message="No page visits recorded yet." />
            ) : (
              <ul className="divide-y divide-border-base">
                {activity.data.recentPageVisits.map((visit) => (
                  <li key={visit.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-on-surface">{visit.pageName || visit.url}</p>
                      <p className="truncate text-xs text-on-surface-variant">
                        {visit.url} · {formatDateTime(visit.visitedAt)}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs text-on-surface-variant">
                      {visit.durationSeconds != null ? formatDuration(visit.durationSeconds) : visit.leftAt ? '' : 'Open'}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </Card>

      {sessionsUserId && (
        <Card>
          <CardHeader title="Sessions" subtitle="Each browser tab session, newest first." />
          {sessions.isLoading ? (
            <ListSkeleton rows={3} avatar={false} label="Loading sessions" />
          ) : sessions.error || !sessions.data ? (
            <ErrorState message={getApiErrorMessage(sessions.error, 'Could not load sessions.')} />
          ) : sessions.data.items.length === 0 ? (
            <EmptyState message="No sessions recorded yet." />
          ) : (
            <>
              <ul className="divide-y divide-border-base">
                {sessions.data.items.map((session) => {
                  const end = session.endedAt ?? session.lastActiveAt
                  const seconds = (new Date(end).getTime() - new Date(session.startedAt).getTime()) / 1000
                  return (
                    <li key={session.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                      <div className="min-w-0">
                        <p className="font-semibold text-on-surface">{formatDateTime(session.startedAt)}</p>
                        <p className="text-xs text-on-surface-variant">
                          Last active {formatDateTime(session.lastActiveAt)}
                          {session.currentPath ? ` · ${session.currentPath}` : ''}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs text-on-surface-variant">{formatDuration(seconds)}</span>
                    </li>
                  )
                })}
              </ul>
              {totalPages > 1 && (
                <div className="mt-3 flex items-center justify-end gap-2 text-xs">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((value) => value - 1)}
                    className="rounded-lg border border-border-base px-3 py-1.5 font-semibold disabled:opacity-50"
                  >
                    Newer
                  </button>
                  <span className="text-on-surface-variant">
                    {page} / {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage((value) => value + 1)}
                    className="rounded-lg border border-border-base px-3 py-1.5 font-semibold disabled:opacity-50"
                  >
                    Older
                  </button>
                </div>
              )}
            </>
          )}
        </Card>
      )}
    </div>
  )
}

export default UserActivityDetail
