import { useQuery } from '@tanstack/react-query'
import { format } from 'date-fns'
import { Clock, Timer, UserCheck, UserX } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { fetchAttendanceForMonth } from '../../lib/attendanceQueries'
import { formatMinutes } from '../../lib/duration'
import type { Employee } from '../../types/api'
import { Card, CardHeader } from '../ui/Card'
import { Skeleton, SkeletonRegion } from '../ui/Skeleton'
import EmployeeTimeline from './EmployeeTimeline'

/** Overview tab of the employee profile: this month's attendance (the rest of the summary sits in the page header). */
const EmployeeOverview = ({ employee }: { employee: Employee }) => {
  const { hasPermission } = useAuth()
  const canAttendance = hasPermission('attendance:read-all')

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
      {canAttendance && (
        <Card>
          <CardHeader
            title="Attendance this month"
            subtitle={format(new Date(), 'MMMM yyyy')}
            action={
              <Link to="/attendance/team" className="text-sm font-semibold text-primary hover:underline">
                Team attendance →
              </Link>
            }
          />
          {isLoading ? (
            <SkeletonRegion label="Loading attendance" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {Array.from({ length: 4 }, (_, index) => (
                <Skeleton key={index} className="h-[58px] rounded-control" />
              ))}
            </SkeletonRegion>
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'Present', value: count('PRESENT'), icon: UserCheck, tile: 'bg-success/10 text-success-text' },
                { label: 'Late', value: count('LATE'), icon: Clock, tile: 'bg-warning/10 text-warning-text' },
                { label: 'Absent', value: count('ABSENT'), icon: UserX, tile: 'bg-danger/10 text-danger-text' },
                { label: 'Worked', value: formatMinutes(workedMinutes), icon: Timer, tile: 'bg-primary/10 text-primary' },
              ].map((item) => (
                <li key={item.label} className={`rounded-control px-4 py-3 ${item.tile}`}>
                  <p className="flex items-center gap-1.5 text-xs font-semibold">
                    <item.icon size={14} aria-hidden="true" />
                    {item.label}
                  </p>
                  <p className="mt-1 text-xl font-bold tabular-nums text-on-surface">{item.value}</p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}

      <EmployeeTimeline employeeId={employee.id} />
    </div>
  )
}

export default EmployeeOverview
