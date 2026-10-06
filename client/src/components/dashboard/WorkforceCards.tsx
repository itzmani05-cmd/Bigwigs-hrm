import { useQuery } from '@tanstack/react-query'
import { ChevronRight, UserPlus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../lib/api'
import { fetchTeamAttendance, todayKeyInCompanyZone } from '../../lib/attendanceQueries'
import { formatDate, formatTime } from '../../lib/format'
import type { Employee, PaginatedResult } from '../../types/api'
import Avatar from '../ui/Avatar'
import { Card, CardHeader } from '../ui/Card'
import ProgressBar from '../ui/ProgressBar'
import { EmptyState, ErrorState } from '../ui/States'
import { ListSkeleton, Skeleton, SkeletonRegion } from '../ui/Skeleton'
import { employeePhotoSrc } from '../../lib/employeePhoto'

const personName = (person: { firstName: string; lastName: string | null; displayName?: string | null }) =>
  person.displayName || [person.firstName, person.lastName].filter(Boolean).join(' ')

const ViewAll = ({ to, label = 'View all' }: { to: string; label?: string }) => (
  <Link to={to} className="flex shrink-0 items-center gap-0.5 text-sm font-semibold text-primary hover:underline">
    {label}
    <ChevronRight size={14} />
  </Link>
)

/** Whole active directory — shared by the headcount and new-joiner cards (one request, cached). */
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
  })

const STATUS_ROWS = [
  { key: 'PRESENT', label: 'Present', dot: 'bg-success' },
  { key: 'LATE', label: 'Late', dot: 'bg-warning' },
  { key: 'EARLY_CHECKOUT', label: 'Early checkout', dot: 'bg-info' },
  { key: 'ABSENT', label: 'Absent', dot: 'bg-danger' },
] as const

/** Today's check-in picture for the whole company (Super Admin / Admin / HR). */
export const TodayAttendanceSummaryCard = () => {
  const { hasPermission } = useAuth()
  const allowed = hasPermission('attendance:read-all') && hasPermission('employees:read')
  const todayKey = todayKeyInCompanyZone()

  const attendance = useQuery({
    queryKey: ['attendance', 'dashboard-today', todayKey],
    queryFn: () =>
      fetchTeamAttendance({ range: { fromDate: todayKey, toDate: todayKey }, page: 1, limit: 500 }),
    enabled: allowed,
  })
  const employees = useActiveEmployees(allowed)

  if (!allowed) return null

  const records = attendance.data?.items ?? []
  const activeCount = employees.data?.length ?? 0
  const checkedIn = records.filter((record) => record.checkInAt).length
  const notCheckedIn = Math.max(0, activeCount - checkedIn)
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
              <Skeleton key={index} className="h-[58px] rounded-lg" />
            ))}
          </div>
        </SkeletonRegion>
      ) : attendance.error ? (
        <ErrorState message="Could not load today's attendance." />
      ) : (
        <>
          <ProgressBar percent={activeCount ? Math.round((checkedIn / activeCount) * 100) : 0} />
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {STATUS_ROWS.map((row) => (
              <li key={row.key} className="rounded-lg bg-surface-container-low px-3 py-2.5">
                <p className="flex items-center gap-1.5 text-xs text-on-surface-variant">
                  <span className={`h-2 w-2 rounded-full ${row.dot}`} aria-hidden="true" />
                  {row.label}
                </p>
                <p className="mt-0.5 text-xl font-bold text-on-surface">
                  {records.filter((record) => record.status === row.key).length}
                </p>
              </li>
            ))}
            <li className="rounded-lg bg-surface-container-low px-3 py-2.5">
              <p className="flex items-center gap-1.5 text-xs text-on-surface-variant">
                <span className="h-2 w-2 rounded-full bg-outline" aria-hidden="true" />
                Not checked in
              </p>
              <p className="mt-0.5 text-xl font-bold text-on-surface">{notCheckedIn}</p>
            </li>
          </ul>

          <p className="mt-5 text-xs font-semibold uppercase text-on-surface-variant">Latest check-ins</p>
          {latest.length === 0 ? (
            <p className="mt-2 text-sm text-on-surface-variant">No one has checked in yet today.</p>
          ) : (
            <ul className="mt-1 divide-y divide-border-base">
              {latest.map((record, index) =>
                record.employee ? (
                  <li key={record.id} className="flex items-center gap-3 py-2">
                    <Avatar name={personName(record.employee)} src={employeePhotoSrc(record.employee.id, record.employee.profilePhotoUrl)} seed={index} size="sm" />
                    <span className="min-w-0 flex-1 truncate text-sm font-semibold text-on-surface">
                      {personName(record.employee)}
                    </span>
                    <span className="text-xs text-on-surface-variant">{formatTime(record.checkInAt)}</span>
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

/** Headcount per department (replaces the bare list of department names). */
export const DepartmentHeadcountCard = () => {
  const { hasPermission } = useAuth()
  const allowed = hasPermission('employees:read')
  const employees = useActiveEmployees(allowed)

  if (!allowed) return null

  const total = employees.data?.length ?? 0
  const counts = new Map<string, number>()
  for (const employee of employees.data ?? []) {
    const name = employee.department?.name ?? 'Unassigned'
    counts.set(name, (counts.get(name) ?? 0) + 1)
  }
  const rows = [...counts.entries()].sort((a, b) => b[1] - a[1])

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
      ) : rows.length === 0 ? (
        <EmptyState message="No active employees yet." />
      ) : (
        <ul className="space-y-3">
          {rows.map(([name, count]) => (
            <li key={name}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className={`font-semibold ${name === 'Unassigned' ? 'text-on-surface-variant' : 'text-on-surface'}`}>
                  {name}
                </span>
                <span className="text-xs font-semibold text-on-surface-variant">{count}</span>
              </div>
              <ProgressBar percent={total ? Math.round((count / total) * 100) : 0} />
            </li>
          ))}
        </ul>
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
