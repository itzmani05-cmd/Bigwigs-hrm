import DashboardGreeting from '../../components/dashboard/DashboardGreeting'
import { CalendarX2, Clock, Gauge, Timer, UserCheck } from 'lucide-react'
import PendingApprovalsCard from '../../components/dashboard/PendingApprovalsCard'
import {
  AttendanceHealthCard,
  NotCheckedInCard,
  TeamStatusTodayCard,
  TeamWeekCard,
  UpcomingLeaveCard,
} from '../../components/team/TeamCards'
import { ErrorState } from '../../components/ui/States'
import { CardSkeleton, ListSkeleton, StatTilesSkeleton } from '../../components/ui/Skeleton'
import StatTile from '../../components/ui/StatTile'
import { getApiErrorMessage } from '../../lib/api'
import { useTeamOverview } from '../../lib/teamApi'

const TeamLeaderDashboard = () => {
  const { data, isLoading, error } = useTeamOverview()

  if (isLoading) {
    return (
      <div className="space-y-6">
        <DashboardGreeting />
        <StatTilesSkeleton label="Loading your team" />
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

      <div className="grid grid-cols-2 gap-gutter sm:grid-cols-3 lg:grid-cols-5">
        <StatTile
          value={`${summary.working}/${summary.total}`}
          label="Present today"
          icon={UserCheck}
          tone="success"
          sublabel={summary.late ? `${summary.late} checked in late` : 'Everyone on time'}
          to="/my-team"
        />
        <StatTile
          value={summary.notCheckedIn}
          label="Not checked in"
          icon={Clock}
          tone="warning"
          sublabel={summary.notCheckedIn ? 'Still to arrive' : 'All accounted for'}
          alert={summary.notCheckedIn > 0}
        />
        <StatTile value={away} label="On leave / absent" icon={CalendarX2} tone="neutral" sublabel={`${summary.onLeave} on leave · ${summary.absent} absent`} />
        <StatTile value={`${summary.hoursThisWeek}h`} label="Hours this week" icon={Timer} sublabel="Team total" />
        <StatTile
          value={summary.averageAttendanceRate !== null ? `${summary.averageAttendanceRate}%` : '—'}
          label="Attendance rate"
          icon={Gauge}
          sublabel="Last 30 days"
        />
      </div>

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
