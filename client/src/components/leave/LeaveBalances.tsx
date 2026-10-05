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
            const pct = total > 0 ? Math.min(100, Math.round((Number(balance.remainingDays) / total) * 100)) : 0
            return (
              <div
                key={balance.id}
                className="flex h-32 flex-col justify-between rounded-xl border border-border-base bg-surface p-4 transition-colors hover:border-primary/30"
              >
                <div className="flex items-center justify-between">
                  <span className="text-body-semibold text-on-surface">{balance.leaveType.name}</span>
                  <span className="material-symbols-outlined text-[18px] text-primary">
                    {LEAVE_TYPE_ICONS[balance.leaveType.code] ?? 'event'}
                  </span>
                </div>
                <div>
                  <div className="text-section-heading text-on-surface">
                    {Number(balance.remainingDays)}
                    <span className="text-body ml-1 text-on-surface-variant">days</span>
                  </div>
                  <div className="mt-2 h-1 w-full rounded-full bg-surface-variant">
                    <div className="h-1 rounded-full bg-primary" style={{ width: `${pct}%` }} />
                  </div>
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
