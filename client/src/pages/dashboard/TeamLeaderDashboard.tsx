import { CalendarDays, CalendarOff, Clock3, UserCheck } from 'lucide-react'
import DashboardGreeting from '../../components/dashboard/DashboardGreeting'
import PendingApprovalsCard from '../../components/dashboard/PendingApprovalsCard'
import {
  AttendanceHealthCard,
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

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile
          icon={UserCheck}
          tone="success"
          value={`${summary.working}/${summary.total}`}
          label="Present today"
          sublabel={summary.late ? `${summary.late} checked in late` : 'Everyone on time'}
        />
        <StatTile
          icon={CalendarOff}
          tone="warning"
          value={away}
          label="On leave / absent"
          sublabel={summary.notCheckedIn ? `${summary.notCheckedIn} not checked in yet` : undefined}
        />
        <StatTile
          icon={Clock3}
          tone="primary"
          value={`${summary.hoursThisWeek}h`}
          label="Hours this week"
          sublabel={
            summary.averageAttendanceRate !== null ? `${summary.averageAttendanceRate}% attendance, 30 days` : undefined
          }
        />
        <StatTile
          icon={CalendarDays}
          tone="info"
          value={data.upcomingLeave.length}
          label="Upcoming leave"
          sublabel="Next 14 days"
        />
      </div>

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
