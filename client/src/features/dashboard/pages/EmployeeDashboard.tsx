import AttendanceStatsRow from '@/features/attendance/components/AttendanceStatsRow'
import TodayAttendanceCard from '@/features/attendance/components/TodayAttendanceCard'
import EmployeeAttentionBar from '@/features/dashboard/components/EmployeeAttentionBar'
import DashboardGreeting from '@/features/dashboard/components/DashboardGreeting'
import LatestPayslipCard from '@/features/dashboard/components/LatestPayslipCard'
import UpcomingHolidaysCard from '@/features/dashboard/components/UpcomingHolidaysCard'
import MyRequests from '@/features/leave/components/MyRequests'
import { useQuery } from '@tanstack/react-query'
import { ActionLink } from '@/features/dashboard/components/kit'
import { useAuth } from '@/shared/context/AuthContext'
import { api } from '@/shared/api/client'
import { dayKey, shortDay } from '@/features/dashboard/api/dashboardData'
import type { Holiday } from '@/shared/types/api'

/**
 * Self-service dashboard for employees (and anyone without org-wide access):
 * what needs attention, this month's attendance, leave requests, latest
 * payslip and holidays.
 */
const EmployeeDashboard = () => {
  const { hasPermission } = useAuth()
  // Same request the holidays card makes, so this costs nothing extra.
  const holidays = useQuery({
    queryKey: ['holidays'],
    queryFn: async () => (await api.get<Holiday[]>('/holidays')).data,
  })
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
        actions={
          hasPermission('leave-requests:apply') ? (
            <ActionLink to="/leave" primary>
              Request leave
            </ActionLink>
          ) : undefined
        }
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
