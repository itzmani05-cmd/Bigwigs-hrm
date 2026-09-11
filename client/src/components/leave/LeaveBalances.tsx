import { useQuery } from '@tanstack/react-query'
import { api, getApiErrorMessage } from '../../lib/api'
import type { LeaveBalance } from '../../types/api'
import { EmptyState, ErrorState, Spinner } from '../ui/States'
import { LEAVE_TYPE_ICONS } from './leaveTypeIcons'

const LeaveBalances = ({ employeeId }: { employeeId: string }) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['leave-balances', employeeId],
    queryFn: async () => {
      const { data } = await api.get<LeaveBalance[]>(`/employees/${employeeId}/leave-balances`)
      return data
    },
  })

  if (isLoading) return <Spinner label="Loading balances..." />
  if (error) return <ErrorState message={getApiErrorMessage(error, 'Could not load leave balances.')} />
  if (!data || data.length === 0) return <EmptyState message="No leave balances allocated yet." />

  return (
    <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2">
      {data.map((balance) => {
        const total = Number(balance.allocatedDays) + Number(balance.carriedForwardDays)
        const pct = total > 0 ? Math.min(100, Math.round((Number(balance.remainingDays) / total) * 100)) : 0
        return (
          <div
            key={balance.id}
            className="flex h-32 flex-col justify-between rounded-xl border border-border-base bg-surface-container-lowest p-4 transition-colors hover:border-primary/30"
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
  )
}

export default LeaveBalances
