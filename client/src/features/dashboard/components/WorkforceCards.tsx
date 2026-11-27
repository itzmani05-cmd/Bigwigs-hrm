import { useQuery } from '@tanstack/react-query'
import { ChevronRight, UserPlus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/shared/context/AuthContext'
import { api } from '@/shared/api/client'
import { fetchTeamAttendance, todayKeyInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import { formatDate } from '@/shared/utils/format'
import { usePendingApprovals } from '@/features/leave/api/pendingApprovals'
import { useWeekAttendance } from '@/features/attendance/utils/weekAttendance'
import type { Employee, PaginatedResult } from '@/shared/types/api'
import Avatar from '@/shared/components/ui/Avatar'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import { ListSkeleton, Skeleton, SkeletonRegion } from '@/shared/components/ui/Skeleton'
import StatStrip, { type StatItem } from '@/shared/components/ui/StatStrip'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { GrowBar } from '@/shared/components/anim/GrowBar'

const personName = (person: { firstName: string; lastName: string | null; displayName?: string | null }) =>
  person.displayName || [person.firstName, person.lastName].filter(Boolean).join(' ')

const ViewAll = ({ to, label = 'View all' }: { to: string; label?: string }) => (
  <Link to={to} className="flex shrink-0 items-center gap-0.5 text-sm font-semibold text-primary hover:underline">
    {label}
    <ChevronRight size={14} />
  </Link>
)

/** Whole active directory — shared by the headcount, new-joiner and anniversary cards (one request, cached). */
export const useActiveEmployees = (enabled: boolean) =>
  useQuery({
    queryKey: ['employees', 'directory', 'active'],
    queryFn: async () =>
      (
        await api.get<PaginatedResult<Employee>>('/employees', {
          params: { limit: 500, employmentStatus: 'ACTIVE' },
        })
      ).data.items,
    enabled,
    // The directory barely moves within a session.
    staleTime: 5 * 60 * 1000,
  })

/** Today's attendance records, shared by the tiles and the attendance card (one cached request). */
export const useTodayAttendance = (enabled: boolean) => {
  const todayKey = todayKeyInCompanyZone()
  return useQuery({
    queryKey: ['attendance', 'dashboard-today', todayKey],
    queryFn: () => fetchTeamAttendance({ range: { fromDate: todayKey, toDate: todayKey }, page: 1, limit: 500 }),
    enabled,
  })
}

const STATUS_ROWS = [
  { key: 'PRESENT', label: 'Present', dot: 'bg-success' },
  { key: 'LATE', label: 'Late', dot: 'bg-warning' },
  { key: 'EARLY_CHECKOUT', label: 'Early checkout', dot: 'bg-info' },
  { key: 'ABSENT', label: 'Absent', dot: 'bg-danger' },
] as const

/** Headline numbers for admins and HR; each tile links to the list behind it. */
export const AdminStatTiles = () => {
  const { hasPermission } = useAuth()
  const allowed = hasPermission('attendance:read-all') && hasPermission('employees:read')
  const attendance = useTodayAttendance(allowed)
  const employees = useActiveEmployees(allowed)
  const pending = usePendingApprovals()
  const week = useWeekAttendance(allowed)

  if (!allowed) return null

  const loading = attendance.isLoading || employees.isLoading
  const records = attendance.data?.items ?? []
  const total = employees.data?.length ?? 0
  const checkedIn = records.filter((record) => record.checkInAt).length
  const late = records.filter((record) => record.status === 'LATE').length
  const absent = records.filter((record) => record.status === 'ABSENT').length
  const pendingCount = pending.data?.length ?? 0

  // Change against yesterday, from the week series the chart below already loads.
  const yesterday = week.days[week.days.length - 2]
  const delta = (today: number, before: number | undefined, risingIsBad: boolean): StatItem['chip'] => {
    if (before === undefined || week.isLoading || today === before) return undefined
    const diff = today - before
    return { text: `${diff > 0 ? '+' : '−'}${Math.abs(diff)}`, tone: diff > 0 === risingIsBad ? 'bad' : 'good' }
  }

  const items: StatItem[] = [
    { label: 'Active employees', value: total, href: '/employees', note: total ? undefined : 'No active employees' },
    {
      label: 'Checked in',
      value: checkedIn,
      chip: total ? { text: `${Math.round((checkedIn / total) * 100)}%`, tone: 'neutral' } : undefined,
      note: total ? `of ${total} active` : undefined,
      href: '/attendance/team',
    },
    {
      label: 'Late today',
      value: late,
      chip: delta(late, yesterday?.late, true),
      note: late === 0 ? 'No late check-ins' : 'vs yesterday',
      href: '/attendance/team?status=LATE',
    },
    {
      label: 'Absent today',
      value: absent,
      chip: delta(absent, yesterday?.absent, true),
      note: absent === 0 ? 'No one absent' : 'vs yesterday',
      href: '/attendance/team?status=ABSENT',
    },
  ]
  if (pending.enabled) {
    items.push({
      label: 'Pending approvals',
      value: pendingCount,
      chip: pendingCount ? { text: 'Review', tone: 'highlight' } : undefined,
      note: pendingCount ? 'Leave requests to review' : 'All caught up',
      href: '/leave/approvals',
      loading: pending.isLoading,
    })
  }

  return <StatStrip items={items} loading={loading} />
}

/** Today's check-in picture for the whole company (Super Admin / Admin / HR). */
export const TodayAttendanceSummaryCard = () => {
  const { hasPermission } = useAuth()
  const allowed = hasPermission('attendance:read-all') && hasPermission('employees:read')
  const attendance = useTodayAttendance(allowed)
  const employees = useActiveEmployees(allowed)

  if (!allowed) return null

  const records = attendance.data?.items ?? []
  const statusCounts = new Map<string, number>()
  for (const record of records) statusCounts.set(record.status, (statusCounts.get(record.status) ?? 0) + 1)
  const activeCount = employees.data?.length ?? 0
  const checkedIn = records.filter((record) => record.checkInAt).length
  const notCheckedIn = Math.max(0, activeCount - checkedIn)
  const checkedInPercent = activeCount ? Math.round((checkedIn / activeCount) * 100) : 0

  return (
    <Card>
      <CardHeader
        title="Today's Attendance"
        subtitle={`${checkedIn} of ${activeCount} active employees checked in`}
        action={<ViewAll to="/attendance/team" label="Team attendance" />}
      />
      {attendance.isLoading || employees.isLoading ? (
        <SkeletonRegion label="Loading today's attendance" className="block">
          <Skeleton className="h-2 w-full rounded-full" />
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {Array.from({ length: 5 }, (_, index) => (
              <Skeleton key={index} className="h-[58px] rounded-control" />
            ))}
          </div>
        </SkeletonRegion>
      ) : attendance.error ? (
        <ErrorState message="Could not load today's attendance." />
      ) : (
        <>
          <div className="flex items-end justify-between gap-3">
            <p className="text-3xl font-bold leading-none tabular-nums text-on-surface">
              {checkedIn}
              <span className="text-lg font-semibold text-on-surface-variant"> / {activeCount}</span>
            </p>
            <p className="text-sm font-semibold text-on-surface-variant">{checkedInPercent}% checked in</p>
          </div>

          {/* One bar split by status; the grey remainder is people still to arrive. */}
          <div
            className="mt-3 flex h-2.5 w-full overflow-hidden rounded-full bg-surface-container-high"
            role="img"
            aria-label={`${checkedIn} of ${activeCount} checked in`}
          >
            {STATUS_ROWS.map((row, index) => {
              const count = statusCounts.get(row.key) ?? 0
              return count && activeCount ? (
                <GrowBar
                  key={row.key}
                  className={row.dot}
                  style={{ width: `${(count / activeCount) * 100}%` }}
                  title={`${row.label}: ${count}`}
                  delay={index * 0.1}
                />
              ) : null
            })}
          </div>

          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {STATUS_ROWS.map((row) => {
              const count = statusCounts.get(row.key) ?? 0
              return (
                <li key={row.key}>
                  <Link
                    to={`/attendance/team?status=${row.key}`}
                    className="block h-full rounded-control border border-transparent bg-surface-container-low px-3 py-2.5 transition hover:bg-surface-container"
                  >
                    <p className={`text-xl font-bold tabular-nums ${count ? 'text-on-surface' : 'text-outline'}`}>
                      {count}
                    </p>
                    <p className="mt-0.5 text-xs text-on-surface-variant">{row.label}</p>
                  </Link>
                </li>
              )
            })}
            <li>
              <Link
                to="/attendance/team"
                className="block h-full rounded-control border border-dashed border-border-base px-3 py-2.5 transition hover:bg-surface-container-low"
              >
                <p className={`text-xl font-bold tabular-nums ${notCheckedIn ? 'text-on-surface' : 'text-outline'}`}>
                  {notCheckedIn}
                </p>
                <p className="mt-0.5 text-xs text-on-surface-variant">Not checked in</p>
              </Link>
            </li>
          </ul>
        </>
      )}
    </Card>
  )
}

/** Most recent joiners — HR's substitute for the audit-log activity feed. */
export const NewJoinersCard = () => {
  const { hasPermission } = useAuth()
  const allowed = hasPermission('employees:read')
  const employees = useActiveEmployees(allowed)

  if (!allowed) return null

  const joiners = [...(employees.data ?? [])].sort((a, b) => b.joiningDate.localeCompare(a.joiningDate)).slice(0, 5)

  return (
    <Card>
      <CardHeader
        title="New Joiners"
        subtitle="Most recent people to join the company."
        action={<ViewAll to="/employees" />}
      />
      {employees.isLoading ? (
        <ListSkeleton rows={5} label="Loading new joiners" />
      ) : joiners.length === 0 ? (
        <EmptyState message="No employees yet." />
      ) : (
        <ul className="divide-y divide-border-base">
          {joiners.map((employee, index) => (
            <li key={employee.id}>
              <Link to={`/employees/${employee.id}`} className="flex items-center gap-3 py-2.5 hover:text-primary">
                <Avatar
                  name={personName(employee)}
                  src={employeePhotoSrc(employee.id, employee.profilePhotoUrl)}
                  seed={index}
                  size="sm"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-on-surface">{personName(employee)}</p>
                  <p className="truncate text-xs text-on-surface-variant">
                    {employee.designation?.name ?? employee.department?.name ?? employee.employeeCode}
                  </p>
                </div>
                <span className="flex shrink-0 items-center gap-1 text-xs text-on-surface-variant">
                  <UserPlus size={12} />
                  {formatDate(employee.joiningDate)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
