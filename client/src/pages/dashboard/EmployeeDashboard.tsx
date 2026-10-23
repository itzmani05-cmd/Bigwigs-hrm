import { CalendarCheck2, ChevronRight, FileText, FolderKanban, PackageCheck, UserCircle2, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import AttendanceStatsRow from '../../components/attendance/AttendanceStatsRow'
import TodayAttendanceCard from '../../components/attendance/TodayAttendanceCard'
import EmployeeAttentionBar from '../../components/dashboard/EmployeeAttentionBar'
import DashboardGreeting from '../../components/dashboard/DashboardGreeting'
import UpcomingHolidaysCard from '../../components/dashboard/UpcomingHolidaysCard'
import LeaveBalances from '../../components/leave/LeaveBalances'
import MyRequests from '../../components/leave/MyRequests'
import { Card, CardHeader } from '../../components/ui/Card'
import { useAuth } from '../../context/AuthContext'

type Tone = 'primary' | 'success' | 'warning' | 'tertiary'

/** Full class names, so Tailwind can see them; each link gets its own tint. */
const TONE_CLASS: Record<Tone, string> = {
  primary: 'bg-primary/10 text-primary',
  success: 'bg-success/10 text-success-text',
  warning: 'bg-warning/15 text-warning-text',
  tertiary: 'bg-tertiary/10 text-tertiary',
}

interface QuickLink {
  to: string
  tone: Tone
  label: string
  hint: string
  icon: LucideIcon
  show: boolean
}

/**
 * Self-service dashboard for employees (and anyone without org-wide access):
 * what needs attention, this month's attendance, today's check-in, leave,
 * holidays and shortcuts.
 */
const EmployeeDashboard = ({ employeeId }: { employeeId: string }) => {
  const { hasPermission } = useAuth()

  const links = ([
    { to: '/leave', tone: 'primary', label: 'Apply for leave', hint: 'Request time off', icon: CalendarCheck2, show: hasPermission('leave-requests:apply') },
    { to: '/payroll', tone: 'success', label: 'My payslips', hint: 'Salary & tax', icon: FileText, show: hasPermission('payroll-reports:read') },
    { to: '/projects', tone: 'tertiary', label: 'My projects', hint: 'Projects & chat', icon: FolderKanban, show: hasPermission('projects:read') },
    { to: '/my-assets', tone: 'warning', label: 'My assets', hint: 'Laptop, devices', icon: PackageCheck, show: true },
    { to: '/settings', tone: 'primary', label: 'My profile', hint: 'Personal details', icon: UserCircle2, show: true },
  ] satisfies QuickLink[]).filter((link) => link.show)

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
          <UpcomingHolidaysCard />
          <div className="flex-1 [&>*]:h-full">
            <Card>
              <CardHeader title="Quick links" subtitle="Things you do most often." />
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="group flex items-center gap-3 rounded-control border border-border-base p-3 transition hover:border-primary/40 hover:bg-primary/5"
                    >
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-control ${TONE_CLASS[link.tone]}`}>
                        <link.icon size={18} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-on-surface">{link.label}</span>
                        <span className="block truncate text-xs text-on-surface-variant">{link.hint}</span>
                      </span>
                      <ChevronRight size={14} className="shrink-0 text-outline transition group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </div>

      {hasPermission('leave-balances:read') && <LeaveBalances employeeId={employeeId} />}
    </div>
  )
}

export default EmployeeDashboard
