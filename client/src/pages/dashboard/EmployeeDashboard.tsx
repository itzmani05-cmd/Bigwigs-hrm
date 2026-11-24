import AttendanceStatsRow from '../../components/attendance/AttendanceStatsRow'
import TodayAttendanceCard from '../../components/attendance/TodayAttendanceCard'
import EmployeeAttentionBar from '../../components/dashboard/EmployeeAttentionBar'
import DashboardGreeting from '../../components/dashboard/DashboardGreeting'
import LatestPayslipCard from '../../components/dashboard/LatestPayslipCard'
import UpcomingHolidaysCard from '../../components/dashboard/UpcomingHolidaysCard'
import MyRequests from '../../components/leave/MyRequests'
import { useQuery } from '@tanstack/react-query'
import { ActionLink } from '../../components/dashboard/kit'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../lib/api'
import { dayKey, shortDay } from '../../lib/dashboardData'
import type { Holiday } from '../../types/api'

/**
 * Self-service dashboard for employees (and anyone without org-wide access):
 * what needs attention, this month's attendance, leave requests, latest
 * payslip and holidays.
 */
const EmployeeDashboard = () => {
  const { hasPermission } = useAuth()
  // Same request the holidays card makes, so this costs nothing extra.
  const holidays = useQuery({ queryKey: ['holidays'], queryFn: async () => (await api.get<Holiday[]>('/holidays')).data })
  const todayKey = dayKey(new Date())
  const nextHoliday = (holidays.data ?? [])
    .filter((holiday) => holiday.isActive && holiday.holidayDate.slice(0, 10) >= todayKey)
    .sort((a, b) => a.holidayDate.localeCompare(b.holidayDate))[0]
  const subtitle = nextHoliday
    ? nextHoliday.holidayDate.slice(0, 10) === todayKey
      ? `Today is a holiday · ${nextHoliday.name}.`
      : `Next holiday · ${nextHoliday.name}, ${shortDay(nextHoliday.holidayDate)}.`
    : 'Here is your day at a glance.'

  return (
    <div className="space-y-6">
      <DashboardGreeting
        subtitle={subtitle}
        actions={hasPermission('leave-requests:apply') ? <ActionLink to="/leave" primary>Request leave</ActionLink> : undefined}
      />

      <EmployeeAttentionBar />

      {hasPermission('attendance:read') && <AttendanceStatsRow />}

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-gutter lg:col-span-7">
          {hasPermission('attendance:check-in') && <TodayAttendanceCard />}
          {hasPermission('leave-requests:apply') && (
            <div className="flex-1 [&>*]:h-full">
              <MyRequests />
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-gutter lg:col-span-5">
          <LatestPayslipCard />
          <UpcomingHolidaysCard />
        </div>
      </div>
    </div>
  )
}

export default EmployeeDashboard
