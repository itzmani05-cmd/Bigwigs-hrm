import AttendanceTrendCard from '../../components/team/AttendanceTrendCard'
import CollapsibleSection from '../../components/dashboard/CollapsibleSection'
import DashboardGreeting from '../../components/dashboard/DashboardGreeting'
import PendingApprovalsCard from '../../components/dashboard/PendingApprovalsCard'
import {
  UpcomingTasksCard,
  ProjectPortfolioCard,
  TeamAllocationCard,
  UpcomingLeaveCard,
} from '../../components/team/TeamCards'
import { ErrorState } from '../../components/ui/States'
import { CardSkeleton, ListSkeleton } from '../../components/ui/Skeleton'
import StatTile from '../../components/ui/StatTile'
import { getApiErrorMessage } from '../../lib/api'
import { useMyProjects, useTeamOverview } from '../../lib/teamApi'
import { CalendarClock, FolderKanban, ListChecks, UserCheck } from 'lucide-react'

const SectionSkeleton = ({ label }: { label: string }) => (
  <CardSkeleton label={label}>
    <ListSkeleton rows={4} label={label} />
  </CardSkeleton>
)

/** Projects and tasks come from one query and the team from another; each part renders as soon as its own data lands. */
const ProjectManagerDashboard = () => {
  const team = useTeamOverview()
  const portfolio = useMyProjects()

  const summary = portfolio.data?.summary
  const teamSummary = team.data?.summary

  return (
    <div className="space-y-6">
      <DashboardGreeting />

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile
          value={summary?.activeProjects ?? '—'}
          label="Active projects"
          icon={FolderKanban}
          sublabel={summary?.needAttention ? `${summary.needAttention} need attention` : undefined}
          alert={Boolean(summary?.needAttention)}
          to="/projects"
          loading={portfolio.isLoading}
        />
        <StatTile
          value={summary?.openTasks ?? '—'}
          label="Open tasks"
          icon={ListChecks}
          sublabel={summary?.overdueTasks ? `${summary.overdueTasks} overdue` : undefined}
          alert={Boolean(summary?.overdueTasks)}
          to="/projects"
          loading={portfolio.isLoading}
        />
        <StatTile
          value={summary?.tasksDueThisWeek ?? '—'}
          label="Tasks due this week"
          icon={CalendarClock}
          tone="warning"
          sublabel="Due in the next 7 days"
          loading={portfolio.isLoading}
        />
        <StatTile
          value={teamSummary ? `${teamSummary.working}/${teamSummary.total}` : '—'}
          label="Team working today"
          icon={UserCheck}
          tone="success"
          sublabel={teamSummary?.onLeave ? `${teamSummary.onLeave} on leave` : undefined}
          to="/my-team"
          loading={team.isLoading}
        />
      </div>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-gutter lg:col-span-8">
          {portfolio.isLoading ? (
            <SectionSkeleton label="Loading your projects" />
          ) : portfolio.data ? (
            <ProjectPortfolioCard projects={portfolio.data.projects} />
          ) : (
            <ErrorState message={getApiErrorMessage(portfolio.error, 'Could not load your projects.')} />
          )}
          <div className="flex-1 [&>*]:h-full">
            {team.isLoading ? (
              <SectionSkeleton label="Loading upcoming leave" />
            ) : team.data ? (
              <UpcomingLeaveCard leaves={team.data.upcomingLeave} />
            ) : (
              <ErrorState message={getApiErrorMessage(team.error, 'Could not load your team.')} />
            )}
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-gutter lg:col-span-4">
          {portfolio.isLoading ? (
            <SectionSkeleton label="Loading tasks" />
          ) : portfolio.data ? (
            <UpcomingTasksCard tasks={portfolio.data.upcomingTasks} />
          ) : null}
          <div className="flex-1 [&>*]:h-full">
            <PendingApprovalsCard />
          </div>
        </div>
      </div>

      <CollapsibleSection
        title="Team insights"
        hint="Attendance trend and hours logged this week."
        storageKey="dashboard:pm-team-insights"
      >
        {team.isLoading ? (
          <SectionSkeleton label="Loading team insights" />
        ) : team.data ? (
          <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8 [&>*]:h-full">
              <AttendanceTrendCard trend={team.data.trend} />
            </div>
            <div className="min-w-0 lg:col-span-4 [&>*]:h-full">
              <TeamAllocationCard members={team.data.members} />
            </div>
          </div>
        ) : (
          <ErrorState message={getApiErrorMessage(team.error, 'Could not load your team.')} />
        )}
      </CollapsibleSection>
    </div>
  )
}

export default ProjectManagerDashboard
