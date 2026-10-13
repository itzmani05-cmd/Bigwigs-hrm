import { useQuery } from '@tanstack/react-query'
import { Calendar, CalendarClock } from 'lucide-react'
import { api, getApiErrorMessage } from '../../lib/api'
import type { LeaveBalance } from '../../types/api'
import { ErrorState } from '../ui/States'
import { Skeleton, SkeletonRegion } from '../ui/Skeleton'
import { LEAVE_TYPE_ICONS } from './leaveTypeIcons'

const LeaveBalances = ({ employeeId }: { employeeId: string }) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['leave-balances', employeeId],
    queryFn: async () => {
      const { data } = await api.get<LeaveBalance[]>(`/employees/${employeeId}/leave-balances`)
      return data
    },
  })

  const hasBalances = Boolean(data && data.length > 0)

  return (
    <div className="rounded-2xl border border-primary/15 bg-primary/5 p-6">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Calendar size={22} />
          </span>
          <div>
            <h3 className="text-section-heading text-on-surface">Leave Balance</h3>
            <p className="text-body text-on-surface-variant">
              {isLoading
                ? 'Loading balances...'
                : hasBalances
                  ? `${data!.length} leave type${data!.length > 1 ? 's' : ''} allocated`
                  : 'No leave balances allocated yet.'}
            </p>
          </div>
        </div>

        {!isLoading && !error && !hasBalances && (
          <div className="flex flex-1 items-center gap-5 md:justify-end">
            <CalendarClock size={72} strokeWidth={1.25} className="hidden shrink-0 text-primary/30 sm:block" />
            <p className="max-w-md text-body text-on-surface-variant">
              Your leave balances will appear here once they are assigned by your organization.
              <br />
              <span className="font-semibold text-primary">Contact your HR team for assistance.</span>
            </p>
          </div>
        )}
      </div>

      {error && (
        <div className="mt-4">
          <ErrorState message={getApiErrorMessage(error, 'Could not load leave balances.')} />
        </div>
      )}

      {isLoading && (
        <SkeletonRegion label="Loading balances" className="mt-6 grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="space-y-3 rounded-xl border border-border-base p-4">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-7 w-16" />
              <Skeleton className="h-2 w-full rounded-full" />
            </div>
          ))}
        </SkeletonRegion>
      )}

      {hasBalances && (
        <div className="mt-6 grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-4">
          {data!.map((balance) => {
            const total = Number(balance.allocatedDays) + Number(balance.carriedForwardDays)
            const remaining = Number(balance.remainingDays)
            const used = Number(balance.usedDays)
            const pending = Number(balance.pendingDays)
            const pct = (days: number) => (total > 0 ? Math.min(100, (days / total) * 100) : 0)
            const low = total > 0 && remaining / total <= 0.2
            return (
              <div
                key={balance.id}
                className="flex flex-col gap-4 rounded-xl border border-border-base bg-surface-container-lowest p-4 shadow-sm transition-colors hover:border-primary/30"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <span className="material-symbols-outlined text-[20px]">
                      {LEAVE_TYPE_ICONS[balance.leaveType.code] ?? 'event'}
                    </span>
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-body-semibold text-on-surface">{balance.leaveType.name}</p>
                    <p className="text-caption text-on-surface-variant">{balance.year}</p>
                  </div>
                </div>

                <div className="flex items-baseline gap-1.5">
                  <span className={`text-page-title ${low ? 'text-danger-text' : 'text-on-surface'}`}>{remaining}</span>
                  <span className="text-body text-on-surface-variant">of {total} days left</span>
                </div>

                <div
                  className="flex h-2 w-full overflow-hidden rounded-full bg-surface-variant"
                  role="img"
                  aria-label={`${used} used, ${pending} pending, ${remaining} remaining of ${total} days`}
                >
                  <div className="h-2 bg-primary" style={{ width: `${pct(used)}%` }} />
                  <div className="h-2 bg-warning" style={{ width: `${pct(pending)}%` }} />
                </div>

                <div className="flex items-center justify-between text-caption text-on-surface-variant">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" /> Used {used}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-warning" aria-hidden="true" /> Pending {pending}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default LeaveBalances
