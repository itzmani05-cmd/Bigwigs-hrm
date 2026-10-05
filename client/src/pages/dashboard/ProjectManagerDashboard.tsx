import { CalendarClock, FolderKanban, Target, Users } from 'lucide-react'
import DashboardGreeting from '../../components/dashboard/DashboardGreeting'
import PendingApprovalsCard from '../../components/dashboard/PendingApprovalsCard'
import AttendanceTrendCard from '../../components/team/AttendanceTrendCard'
import {
  MilestonesCard,
  ProjectPortfolioCard,
  TeamAllocationCard,
  UpcomingLeaveCard,
} from '../../components/team/TeamCards'
import { ErrorState } from '../../components/ui/States'
import { CardSkeleton, ListSkeleton, StatTilesSkeleton } from '../../components/ui/Skeleton'
import StatTile from '../../components/ui/StatTile'
import { getApiErrorMessage } from '../../lib/api'
import { useMyProjects, useTeamOverview } from '../../lib/teamApi'

const ProjectManagerDashboard = () => {
  const team = useTeamOverview()
  const portfolio = useMyProjects()

  if (team.isLoading || portfolio.isLoading) {
    return (
      <div className="space-y-6">
        <DashboardGreeting />
        <StatTilesSkeleton label="Loading your projects" />
        <div className="grid grid-cols-1 gap-gutter lg:grid-cols-2">
          <CardSkeleton label="Loading your projects">
            <ListSkeleton rows={5} label="Loading your projects" />
          </CardSkeleton>
          <CardSkeleton label="Loading your projects">
            <ListSkeleton rows={5} label="Loading your projects" />
          </CardSkeleton>
        </div>
      </div>
    )
  }

  if (team.error || portfolio.error || !team.data || !portfolio.data) {
    return (
      <div className="space-y-6">
        <DashboardGreeting />
        <ErrorState message={getApiErrorMessage(team.error ?? portfolio.error, 'Could not load your dashboard.')} />
      </div>
    )
  }

  const { summary } = portfolio.data
  const teamSummary = team.data.summary

  return (
    <div className="space-y-6">
      <DashboardGreeting />

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile
          icon={FolderKanban}
          tone="primary"
          value={summary.activeProjects}
          label="Active projects"
          sublabel={summary.needAttention ? `${summary.needAttention} need attention` : 'All on track'}
        />
        <StatTile
          icon={Target}
          tone="info"
          value={summary.openTargets}
          label="Open targets"
          sublabel={summary.overdueTargets ? `${summary.overdueTargets} overdue` : 'Across active projects'}
        />
        <StatTile
          icon={CalendarClock}
          tone="warning"
          value={summary.targetsDueThisWeek}
          label="Targets due this week"
          sublabel="Due in the next 7 days"
        />
        <StatTile
          icon={Users}
          tone="success"
          value={`${teamSummary.working}/${teamSummary.total}`}
          label="Team working today"
          sublabel={teamSummary.onLeave ? `${teamSummary.onLeave} on leave` : undefined}
        />
      </div>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-gutter lg:col-span-8">
          <ProjectPortfolioCard projects={portfolio.data.projects} />
          <AttendanceTrendCard trend={team.data.trend} />
          <div className="flex-1 [&>*]:h-full">
            <UpcomingLeaveCard leaves={team.data.upcomingLeave} />
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-gutter lg:col-span-4">
          <MilestonesCard milestones={portfolio.data.milestones} />
          <TeamAllocationCard members={team.data.members} />
          <div className="flex-1 [&>*]:h-full">
            <PendingApprovalsCard />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectManagerDashboard
