import AttendanceStatsRow from '../../components/attendance/AttendanceStatsRow'
import TodayAttendanceCard from '../../components/attendance/TodayAttendanceCard'
import EmployeeAttentionBar from '../../components/dashboard/EmployeeAttentionBar'
import DashboardGreeting from '../../components/dashboard/DashboardGreeting'
import LatestPayslipCard from '../../components/dashboard/LatestPayslipCard'
import UpcomingHolidaysCard from '../../components/dashboard/UpcomingHolidaysCard'
import MyRequests from '../../components/leave/MyRequests'
import { useAuth } from '../../context/AuthContext'

/**
 * Self-service dashboard for employees (and anyone without org-wide access):
 * what needs attention, this month's attendance, leave requests, latest
 * payslip and holidays.
 */
const EmployeeDashboard = () => {
  const { hasPermission } = useAuth()

  return (
    <div className="space-y-6">
      <DashboardGreeting />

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
