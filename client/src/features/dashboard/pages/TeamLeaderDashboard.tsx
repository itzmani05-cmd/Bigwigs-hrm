import DashboardGreeting from '@/features/dashboard/components/DashboardGreeting'
import PendingApprovalsCard from '@/features/dashboard/components/PendingApprovalsCard'
import {
  AttendanceHealthCard,
  NotCheckedInCard,
  TeamStatusTodayCard,
  TeamWeekCard,
  UpcomingLeaveCard,
} from '@/features/team/components/TeamCards'
import { ErrorState } from '@/shared/components/ui/States'
import { CardSkeleton, ListSkeleton } from '@/shared/components/ui/Skeleton'
import StatStrip, { StatStripSkeleton } from '@/shared/components/ui/StatStrip'
import { getApiErrorMessage } from '@/shared/api/client'
import { useTeamOverview } from '@/features/team/api/team'

const TeamLeaderDashboard = () => {
  const { data, isLoading, error } = useTeamOverview()

  if (isLoading) {
    return (
      <div className="space-y-6">
        <DashboardGreeting />
        <StatStripSkeleton count={5} />
        <div className="grid grid-cols-1 gap-gutter lg:grid-cols-2">
          <CardSkeleton label="Loading your team">
            <ListSkeleton rows={5} label="Loading your team" />
          </CardSkeleton>
          <CardSkeleton label="Loading your team">
            <ListSkeleton rows={5} label="Loading your team" />
          </CardSkeleton>
        </div>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="space-y-6">
        <DashboardGreeting />
        <ErrorState message={getApiErrorMessage(error, 'Could not load your team.')} />
      </div>
    )
  }

  const { summary, members } = data
  const away = summary.onLeave + summary.absent

  return (
    <div className="space-y-6">
      <DashboardGreeting />

      <StatStrip
        items={[
          {
            label: 'Present today',
            value: `${summary.working}/${summary.total}`,
            chip: summary.late ? { text: `${summary.late} late`, tone: 'bad' } : undefined,
            note: summary.late ? 'checked in late' : 'Everyone on time',
            href: '/my-team',
          },
          {
            label: 'Not checked in',
            value: summary.notCheckedIn,
            chip: summary.notCheckedIn > 0 ? { text: 'Pending', tone: 'bad' } : undefined,
            note: summary.notCheckedIn ? 'Still to arrive' : 'All accounted for',
          },
          {
            label: 'On leave / absent',
            value: away,
            note: away ? `${summary.onLeave} on leave · ${summary.absent} absent` : 'No one on leave',
          },
          { label: 'Hours this week', value: `${summary.hoursThisWeek}h`, note: 'Team total' },
          {
            label: 'Attendance rate',
            value: summary.averageAttendanceRate !== null ? `${summary.averageAttendanceRate}%` : '—',
            note: 'Last 30 days',
          },
        ]}
      />

      <NotCheckedInCard members={members} />

      <TeamWeekCard members={members} weekDays={data.weekDays} />

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-gutter lg:col-span-7">
          <AttendanceHealthCard members={members} />
          <div className="flex-1 [&>*]:h-full">
            <UpcomingLeaveCard leaves={data.upcomingLeave} />
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-gutter lg:col-span-5 [&>*]:flex-1">
          <TeamStatusTodayCard members={members} />
        </div>
      </div>

      <PendingApprovalsCard />
    </div>
  )
}

export default TeamLeaderDashboard
