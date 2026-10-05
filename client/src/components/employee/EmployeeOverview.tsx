import { useQuery } from '@tanstack/react-query'
import { differenceInMonths } from 'date-fns'
import { Briefcase, Clock, ShieldCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { fetchAttendanceForMonth } from '../../lib/attendanceQueries'
import { formatMinutes } from '../../lib/duration'
import { formatDate, formatEnum } from '../../lib/format'
import type { Employee } from '../../types/api'
import { Card, CardHeader } from '../ui/Card'
import StatTile from '../ui/StatTile'
import { Skeleton, SkeletonRegion } from '../ui/Skeleton'

const personName = (person: { displayName: string | null; firstName: string; lastName: string | null }) =>
  person.displayName || [person.firstName, person.lastName].filter(Boolean).join(' ')

const tenure = (joiningDate: string) => {
  const months = Math.max(0, differenceInMonths(new Date(), new Date(joiningDate)))
  if (months < 1) return 'New'
  if (months < 12) return `${months} mo`
  const years = Math.floor(months / 12)
  const rest = months % 12
  return rest ? `${years} yr ${rest} mo` : `${years} yr`
}

const Detail = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div>
    <dt className="text-xs font-semibold uppercase text-on-surface-variant">{label}</dt>
    <dd className="mt-1 text-sm text-on-surface">{children}</dd>
  </div>
)

/** Overview tab of the employee profile: role, job details and this month's attendance. */
const EmployeeOverview = ({ employee }: { employee: Employee }) => {
  const { hasPermission } = useAuth()
  const canAttendance = hasPermission('attendance:read-all')
  const roles = employee.user.userRoles?.map((grant) => grant.role.name) ?? []

  const { data: attendance, isLoading } = useQuery({
    queryKey: ['attendance', 'month', employee.id, 'overview'],
    queryFn: () => fetchAttendanceForMonth(employee.id, new Date()),
    enabled: canAttendance,
  })
  const records = attendance ?? []
  const count = (status: string) => records.filter((record) => record.status === status).length
  const workedMinutes = records.reduce((sum, record) => sum + record.totalWorkMinutes, 0)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-gutter">
        <StatTile icon={ShieldCheck} tone="primary" value={roles[0] ?? 'No role'} label="Role" sublabel={roles.slice(1).join(', ') || undefined} />
        <StatTile icon={Briefcase} tone="info" value={formatEnum(employee.employmentType)} label="Employment type" />
        <StatTile
          icon={Clock}
          tone="warning"
          value={employee.shift?.name ?? 'No shift'}
          label="Shift"
          sublabel={employee.shift ? `${employee.shift.startTime.slice(11, 16)} – ${employee.shift.endTime.slice(11, 16)}` : undefined}
        />
        <StatTile icon={Sparkles} tone="success" value={tenure(employee.joiningDate)} label="Tenure" sublabel={`Joined ${formatDate(employee.joiningDate)}`} />
      </div>

      <Card>
        <CardHeader title="Job details" />
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Detail label="Department">{employee.department?.name ?? '—'}</Detail>
          <Detail label="Designation">{employee.designation?.name ?? '—'}</Detail>
          <Detail label="Reports to">
            {employee.reportingManager ? (
              <Link to={`/employees/${employee.reportingManager.id}`} className="font-semibold text-primary hover:underline">
                {personName(employee.reportingManager)}
              </Link>
            ) : (
              '—'
            )}
          </Detail>
          <Detail label="Work location">{employee.workLocation || '—'}</Detail>
          <Detail label="Employee code">{employee.employeeCode}</Detail>
          <Detail label="Status">{formatEnum(employee.employmentStatus)}</Detail>
        </dl>
      </Card>

      {canAttendance && (
        <Card>
          <CardHeader
            title="Attendance this month"
            action={
              <Link to="/attendance/team" className="text-sm font-semibold text-primary hover:underline">
                Team attendance
              </Link>
            }
          />
          {isLoading ? (
            <SkeletonRegion label="Loading attendance" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {Array.from({ length: 4 }, (_, index) => (
                <Skeleton key={index} className="h-[58px] rounded-lg" />
              ))}
            </SkeletonRegion>
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'Present', value: count('PRESENT'), dot: 'bg-success' },
                { label: 'Late', value: count('LATE'), dot: 'bg-warning' },
                { label: 'Absent', value: count('ABSENT'), dot: 'bg-danger' },
                { label: 'Worked', value: formatMinutes(workedMinutes), dot: 'bg-primary' },
              ].map((item) => (
                <li key={item.label} className="rounded-lg bg-surface-container-low px-3 py-2.5">
                  <p className="flex items-center gap-1.5 text-xs text-on-surface-variant">
                    <span className={`h-2 w-2 rounded-full ${item.dot}`} aria-hidden="true" />
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-xl font-bold text-on-surface">{item.value}</p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}
    </div>
  )
}

export default EmployeeOverview
