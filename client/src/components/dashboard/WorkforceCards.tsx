import { useQuery } from '@tanstack/react-query'
import { Cake, ChevronRight, Clock, ClipboardCheck, UserCheck, UserPlus, UserX, Users } from 'lucide-react'
import { lazy, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../lib/api'
import { fetchTeamAttendance, todayKeyInCompanyZone } from '../../lib/attendanceQueries'
import { employeePhotoSrc } from '../../lib/employeePhoto'
import { formatDate, formatTime } from '../../lib/format'
import { usePendingApprovals } from '../../lib/pendingApprovals'
import type { Employee, PaginatedResult } from '../../types/api'
import Avatar from '../ui/Avatar'
import Badge from '../ui/Badge'
import { Card, CardHeader } from '../ui/Card'
import LazyChart from '../ui/LazyChart'
import { ListSkeleton, Skeleton, SkeletonRegion } from '../ui/Skeleton'
import StatTile from '../ui/StatTile'
import { EmptyState, ErrorState } from '../ui/States'

const DepartmentDonut = lazy(() => import('./DepartmentDonut'))

const personName = (person: { firstName: string; lastName: string | null; displayName?: string | null }) =>
  person.displayName || [person.firstName, person.lastName].filter(Boolean).join(' ')

const ViewAll = ({ to, label = 'View all' }: { to: string; label?: string }) => (
  <Link to={to} className="flex shrink-0 items-center gap-0.5 text-sm font-semibold text-primary hover:underline">
    {label}
    <ChevronRight size={14} />
  </Link>
)

/** Whole active directory — shared by the headcount, new-joiner and anniversary cards (one request, cached). */
const useActiveEmployees = (enabled: boolean) =>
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
const useTodayAttendance = (enabled: boolean) => {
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

  if (!allowed) return null

  const loading = attendance.isLoading || employees.isLoading
  const records = attendance.data?.items ?? []
  const total = employees.data?.length ?? 0
  const checkedIn = records.filter((record) => record.checkInAt).length
  const late = records.filter((record) => record.status === 'LATE').length
  const absent = records.filter((record) => record.status === 'ABSENT').length
  const pendingCount = pending.data?.length ?? 0

  return (
    <div className="grid grid-cols-2 gap-gutter lg:grid-cols-5">
      <StatTile value={total} label="Active employees" icon={Users} to="/employees" loading={loading} />
      <StatTile
        value={checkedIn}
        label="Checked in"
        icon={UserCheck}
        tone="success"
        sublabel={total ? `${Math.round((checkedIn / total) * 100)}% of workforce` : undefined}
        to="/attendance/team"
        loading={loading}
      />
      <StatTile value={late} label="Late today" icon={Clock} tone="warning" to="/attendance/team?status=LATE" loading={loading} />
      <StatTile value={absent} label="Absent today" icon={UserX} tone="neutral" alert={absent > 0} to="/attendance/team?status=ABSENT" loading={loading} />
      {pending.enabled && (
        <StatTile
          value={pendingCount}
          label="Pending approvals"
          icon={ClipboardCheck}
          sublabel={pendingCount ? 'Leave requests to review' : 'All caught up'}
          to="/leave/approvals"
          loading={pending.isLoading}
        />
      )}
    </div>
  )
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
  const latest = [...records]
    .filter((record) => record.checkInAt)
    .sort((a, b) => (b.checkInAt ?? '').localeCompare(a.checkInAt ?? ''))
    .slice(0, 4)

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
            {STATUS_ROWS.map((row) => {
              const count = statusCounts.get(row.key) ?? 0
              return count && activeCount ? (
                <span key={row.key} className={row.dot} style={{ width: `${(count / activeCount) * 100}%` }} title={`${row.label}: ${count}`} />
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
                    <p className="flex items-center gap-1.5 text-xs text-on-surface-variant">
                      <span className={`h-2 w-2 rounded-full ${row.dot} ${count ? '' : 'opacity-40'}`} aria-hidden="true" />
                      {row.label}
                    </p>
                    <p className={`mt-0.5 text-xl font-bold tabular-nums ${count ? 'text-on-surface' : 'text-outline'}`}>{count}</p>
                  </Link>
                </li>
              )
            })}
            <li>
              <Link
                to="/attendance/team"
                className="block h-full rounded-control border border-dashed border-border-base px-3 py-2.5 transition hover:bg-surface-container-low"
              >
                <p className="flex items-center gap-1.5 text-xs text-on-surface-variant">
                  <span className="h-2 w-2 rounded-full bg-outline" aria-hidden="true" />
                  Not checked in
                </p>
                <p className={`mt-0.5 text-xl font-bold tabular-nums ${notCheckedIn ? 'text-on-surface' : 'text-outline'}`}>{notCheckedIn}</p>
              </Link>
            </li>
          </ul>

          <p className="mt-5 text-xs font-semibold uppercase text-on-surface-variant">Latest check-ins</p>
          {latest.length === 0 ? (
            <div className="mt-2 flex flex-col items-center gap-1.5 rounded-control border border-dashed border-border-base px-4 py-6 text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Clock size={18} />
              </span>
              <p className="text-sm font-semibold text-on-surface">No check-ins yet today</p>
              <p className="text-xs text-on-surface-variant">People appear here as they arrive.</p>
            </div>
          ) : (
            <ul className="mt-1 divide-y divide-border-base">
              {latest.map((record, index) =>
                record.employee ? (
                  <li key={record.id} className="flex items-center gap-3 py-2">
                    <Avatar name={personName(record.employee)} src={employeePhotoSrc(record.employee.id, record.employee.profilePhotoUrl)} seed={index} size="sm" />
                    <span className="min-w-0 flex-1 truncate text-sm font-semibold text-on-surface">
                      {personName(record.employee)}
                    </span>
                    <Badge status={record.status} />
                    <span className="w-16 text-right text-xs tabular-nums text-on-surface-variant">{formatTime(record.checkInAt)}</span>
                  </li>
                ) : null,
              )}
            </ul>
          )}
        </>
      )}
    </Card>
  )
}

const MAX_DEPARTMENT_ROWS = 6
const DEPARTMENT_COLORS = [
  'var(--color-primary)',
  'var(--color-success)',
  'var(--color-warning)',
  'var(--color-danger)',
  'var(--color-info)',
]

/** Headcount per department: a ring for the shape, a legend with counts for the detail. */
export const DepartmentHeadcountCard = () => {
  const { hasPermission } = useAuth()
  const allowed = hasPermission('employees:read')
  const employees = useActiveEmployees(allowed)
  const total = employees.data?.length ?? 0

  const slices = useMemo(() => {
    const counts = new Map<string, number>()
    for (const employee of employees.data ?? []) {
      const name = employee.department?.name ?? 'Unassigned'
      counts.set(name, (counts.get(name) ?? 0) + 1)
    }
    const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1])
    // Past six departments the tail folds into "Other" so the ring stays legible.
    const rows: Array<[string, number]> =
      sorted.length <= MAX_DEPARTMENT_ROWS
        ? sorted
        : [
            ...sorted.slice(0, MAX_DEPARTMENT_ROWS - 1),
            ['Other', sorted.slice(MAX_DEPARTMENT_ROWS - 1).reduce((sum, [, count]) => sum + count, 0)],
          ]
    return rows.map(([name, value], index) => ({
      name,
      value,
      color:
        name === 'Other' || name === 'Unassigned'
          ? 'var(--color-outline)'
          : DEPARTMENT_COLORS[index % DEPARTMENT_COLORS.length],
    }))
  }, [employees.data])

  if (!allowed) return null

  return (
    <Card>
      <CardHeader title="Headcount by Department" subtitle={`${total} active employees`} action={<ViewAll to="/employees" />} />
      {employees.isLoading ? (
        <SkeletonRegion label="Loading headcount" className="flex flex-col gap-3">
          {Array.from({ length: 5 }, (_, index) => (
            <div key={index} className="space-y-1.5">
              <div className="flex justify-between">
                <Skeleton className="h-3.5 w-28" />
                <Skeleton className="h-3.5 w-8" />
              </div>
              <Skeleton className="h-2 w-full rounded-full" />
            </div>
          ))}
        </SkeletonRegion>
      ) : employees.error ? (
        <ErrorState message="Could not load headcount." />
      ) : slices.length === 0 ? (
        <EmptyState message="No active employees yet." />
      ) : (
        <div className="flex flex-col items-center gap-5 sm:flex-row">
          <LazyChart heightClass="h-44 w-44">
            <DepartmentDonut slices={slices} total={total} />
          </LazyChart>
          <ul className="w-full min-w-0 flex-1 space-y-2">
            {slices.map((slice) => (
              <li key={slice.name} className="flex items-center gap-2 text-sm">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: slice.color }} aria-hidden="true" />
                <span
                  className={`min-w-0 flex-1 truncate font-semibold ${slice.name === 'Unassigned' ? 'text-on-surface-variant' : 'text-on-surface'}`}
                >
                  {slice.name}
                </span>
                <span className="text-xs font-semibold text-on-surface-variant">
                  {slice.value} · {total ? Math.round((slice.value / total) * 100) : 0}%
                </span>
              </li>
            ))}
          </ul>
        </div>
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

  const joiners = [...(employees.data ?? [])]
    .sort((a, b) => b.joiningDate.localeCompare(a.joiningDate))
    .slice(0, 5)

  return (
    <Card>
      <CardHeader title="New Joiners" subtitle="Most recent people to join the company." action={<ViewAll to="/employees" />} />
      {employees.isLoading ? (
        <ListSkeleton rows={5} label="Loading new joiners" />
      ) : joiners.length === 0 ? (
        <EmptyState message="No employees yet." />
      ) : (
        <ul className="divide-y divide-border-base">
          {joiners.map((employee, index) => (
            <li key={employee.id}>
              <Link to={`/employees/${employee.id}`} className="flex items-center gap-3 py-2.5 hover:text-primary">
                <Avatar name={personName(employee)} src={employeePhotoSrc(employee.id, employee.profilePhotoUrl)} seed={index} size="sm" />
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

const WEEK_MS = 7 * 24 * 60 * 60 * 1000

/** Work anniversaries in the next 7 days, from joining dates (first-year joiners excluded). */
export const WorkAnniversariesCard = () => {
  const { hasPermission } = useAuth()
  const allowed = hasPermission('employees:read')
  const employees = useActiveEmployees(allowed)

  const upcoming = useMemo(() => {
    const now = new Date()
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
    return (employees.data ?? [])
      .flatMap((employee) => {
        const joined = new Date(employee.joiningDate)
        let next = new Date(now.getFullYear(), joined.getMonth(), joined.getDate())
        if (next.getTime() < startOfToday) next = new Date(now.getFullYear() + 1, joined.getMonth(), joined.getDate())
        const years = next.getFullYear() - joined.getFullYear()
        return years >= 1 && next.getTime() - startOfToday < WEEK_MS ? [{ employee, next, years }] : []
      })
      .sort((a, b) => a.next.getTime() - b.next.getTime())
      .slice(0, 5)
  }, [employees.data])

  if (!allowed) return null

  return (
    <Card>
      <CardHeader title="Work Anniversaries" subtitle="Celebrating this week." />
      {employees.isLoading ? (
        <ListSkeleton rows={3} label="Loading anniversaries" />
      ) : upcoming.length === 0 ? (
        <EmptyState message="No work anniversaries this week." />
      ) : (
        <ul className="divide-y divide-border-base">
          {upcoming.map(({ employee, next, years }, index) => (
            <li key={employee.id}>
              <Link to={`/employees/${employee.id}`} className="flex items-center gap-3 py-2.5 hover:text-primary">
                <Avatar name={personName(employee)} src={employeePhotoSrc(employee.id, employee.profilePhotoUrl)} seed={index} size="sm" />
                <span className="min-w-0 flex-1 truncate text-sm font-semibold text-on-surface">{personName(employee)}</span>
                <span className="flex shrink-0 items-center gap-1 text-xs text-on-surface-variant">
                  <Cake size={12} />
                  {years} {years === 1 ? 'year' : 'years'} · {formatDate(next)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
