import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { X } from 'lucide-react'
import { useState } from 'react'
import UserActivityDetail, { PresenceBadge } from '../../components/activity/UserActivityDetail'
import RequirePermission from '../../components/layout/RequirePermission'
import Avatar from '../../components/ui/Avatar'
import { Card } from '../../components/ui/Card'
import PageHeader from '../../components/ui/PageHeader'
import TableFooter from '../../components/ui/TableFooter'
import { TableSkeleton } from '../../components/ui/Skeleton'
import { EmptyState, ErrorState } from '../../components/ui/States'
import { fetchPresenceList, type PresenceRow } from '../../lib/activityApi'
import { getApiErrorMessage } from '../../lib/api'

const PAGE_SIZE = 25

const displayName = (row: PresenceRow) => row.user.fullName || row.user.email

const ActivityContent = () => {
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<PresenceRow | null>(null)

  const { data, isLoading, error } = useQuery({
    queryKey: ['presence', page],
    queryFn: () => fetchPresenceList(page, PAGE_SIZE),
    placeholderData: keepPreviousData,
    // Presence changes as people come and go; keep the list reasonably fresh.
    refetchInterval: 60_000,
  })

  const items = data?.items ?? []
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const online = items.filter((row) => row.status === 'ONLINE').length

  return (
    <div className="space-y-6">
      <PageHeader
        title="Activity"
        subtitle="Who is online now, and each person's recent pages and sessions in the app."
        actions={data && <span className="text-sm font-semibold text-on-surface-variant">{online} online on this page</span>}
      />

      <Card className="p-0">
        {isLoading ? (
          <TableSkeleton rows={8} label="Loading activity" />
        ) : error ? (
          <div className="p-5">
            <ErrorState message={getApiErrorMessage(error, 'Could not load activity.')} />
          </div>
        ) : items.length === 0 ? (
          <div className="p-5">
            <EmptyState message="No one has signed in yet." />
          </div>
        ) : (
          <>
            <ul className="divide-y divide-border-base">
              {items.map((row) => (
                <li key={row.userId}>
                  <button
                    type="button"
                    onClick={() => setSelected(row)}
                    className="flex w-full items-center justify-between gap-3 px-5 py-3 text-left hover:bg-surface-container-low"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <Avatar name={displayName(row)} size="sm" />
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-on-surface">{displayName(row)}</span>
                        <span className="block truncate text-xs text-on-surface-variant">{row.user.email}</span>
                      </span>
                    </span>
                    <span className="flex shrink-0 flex-col items-end gap-0.5">
                      <PresenceBadge status={row.status} lastActiveAt={row.lastActiveAt} />
                      {row.currentPath && <span className="text-xs text-on-surface-variant">{row.currentPath}</span>}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <TableFooter
              total={total}
              rangeStart={(page - 1) * PAGE_SIZE + 1}
              rangeEnd={Math.min(page * PAGE_SIZE, total)}
              noun="people"
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </>
        )}
      </Card>

      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={`${displayName(selected)} activity`}>
          <div className="absolute inset-0 bg-scrim/50" onClick={() => setSelected(null)} aria-hidden="true" />
          <div className="relative h-full w-full max-w-lg overflow-y-auto bg-surface p-4 shadow-xl">
            <div className="mb-4 flex items-start justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-on-surface">{displayName(selected)}</h2>
                <p className="text-sm text-on-surface-variant">{selected.user.email}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 text-on-surface-variant hover:bg-surface-container-low"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <UserActivityDetail userId={selected.userId} />
          </div>
        </div>
      )}
    </div>
  )
}

const ActivityPage = () => (
  <RequirePermission permission="activity:read-all">
    <ActivityContent />
  </RequirePermission>
)

export default ActivityPage
