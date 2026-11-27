import { todayKeyInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import { useQuery } from '@tanstack/react-query'
import { format } from 'date-fns'
import { Link } from 'react-router-dom'
import { useAuth } from '@/shared/context/AuthContext'
import { api, getApiErrorMessage } from '@/shared/api/client'
import type { Holiday, LeaveBalance } from '@/shared/types/api'
import { ErrorState } from '@/shared/components/ui/States'
import { StatStripSkeleton } from '@/shared/components/ui/StatStrip'
import CountUp from '@/shared/components/anim/CountUp'
import { GrowRing } from '@/shared/components/anim/GrowBar'

const RING_COLORS = [
  'var(--accent)',
  'var(--success-dot)',
  'var(--warning-dot)',
  'var(--danger-dot)',
  'var(--info-dot)',
]
const RING_SIZE = 76
const RING_STROKE = 6

/** A donut showing how much of the allowance is left, with the number of days left in the middle. It draws itself in. */
const Ring = ({ remaining, total, color }: { remaining: number; total: number; color: string }) => {
  const fraction = total > 0 ? Math.max(0, Math.min(1, remaining / total)) : 0
  return (
    <GrowRing size={RING_SIZE} stroke={RING_STROKE} fraction={fraction} color={color} trackColor="var(--stat-divider)">
      <span className="absolute text-xl font-medium tabular-nums text-on-surface">
        <CountUp value={remaining} />
      </span>
    </GrowRing>
  )
}

const num = (value: number | string) => Number(value)

/** This year's leave balances as rings, plus the next company holiday. */
const LeaveBalances = ({ employeeId }: { employeeId: string }) => {
  const { hasPermission } = useAuth()
  const canHolidays = hasPermission('holidays:read')

  const { data, isLoading, error } = useQuery({
    queryKey: ['leave-balances', employeeId],
    queryFn: async () => (await api.get<LeaveBalance[]>(`/employees/${employeeId}/leave-balances`)).data,
  })
  const holidays = useQuery({
    queryKey: ['holidays'],
    queryFn: async () => (await api.get<Holiday[]>('/holidays')).data,
    enabled: canHolidays,
  })

  if (isLoading) return <StatStripSkeleton count={4} />
  if (error) return <ErrorState message={getApiErrorMessage(error, 'Could not load leave balances.')} />

  const year = new Date().getFullYear()
  const all = data ?? []
  // Show this year's balances; fall back to everything if none are for the current year.
  const balances = all.some((balance) => balance.year === year) ? all.filter((balance) => balance.year === year) : all
  const today = todayKeyInCompanyZone()
  const next = (holidays.data ?? [])
    .filter((holiday) => holiday.isActive && holiday.holidayDate.slice(0, 10) >= today)
    .sort((a, b) => a.holidayDate.localeCompare(b.holidayDate))[0]

  if (balances.length === 0 && !next) {
    return (
      <div className="rounded-[20px] border border-border-soft bg-surface-container-lowest p-5 text-sm text-on-surface-variant">
        Your leave balances will appear here once they are assigned by your organisation.{' '}
        <span className="font-semibold text-sidebar-accent">Contact your HR team for assistance.</span>
      </div>
    )
  }

  const columns = Math.min(balances.length + (next ? 1 : 0), 6)

  return (
    <section aria-label="Leave balances" className="stat-strip">
      <div
        className="stat-strip-grid"
        style={{ '--cols': columns, '--cols-md': Math.min(columns, 3) } as React.CSSProperties}
      >
        {balances.slice(0, next ? 5 : 6).map((balance, index) => {
          const total = num(balance.allocatedDays) + num(balance.carriedForwardDays)
          const remaining = num(balance.remainingDays)
          return (
            <div key={balance.id} className="stat-tile !flex-row !items-center !gap-4">
              <Ring remaining={remaining} total={total} color={RING_COLORS[index % RING_COLORS.length]} />
              <div className="min-w-0">
                <p className="stat-label">{balance.leaveType.name} leave</p>
                <p className="mt-1 truncate text-lg font-semibold leading-tight text-on-surface">
                  {remaining} of {total} days left
                </p>
                <p className="stat-note mt-1">
                  {num(balance.usedDays)} used · {num(balance.pendingDays)} pending
                </p>
              </div>
            </div>
          )
        })}
        {next && (
          <div className="stat-tile !flex-row !items-center !gap-4">
            <span className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-[14px] bg-sidebar-active text-sidebar-accent">
              <span className="text-[10px] font-semibold uppercase leading-none tracking-wide">
                {format(new Date(next.holidayDate), 'MMM')}
              </span>
              <span className="mt-0.5 text-xl font-semibold leading-none">
                {format(new Date(next.holidayDate), 'd')}
              </span>
            </span>
            <div className="min-w-0">
              <p className="stat-label">Next holiday</p>
              <p className="mt-1 truncate text-lg font-semibold leading-tight text-on-surface">
                {next.name} · {format(new Date(next.holidayDate), 'EEEE')}
              </p>
              <Link
                to="/calendar"
                className="mt-1 inline-block text-[13px] font-semibold text-sidebar-accent hover:underline"
              >
                All holidays →
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default LeaveBalances
