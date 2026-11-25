import AttendanceTrendCard from '@/features/team/components/AttendanceTrendCard'
import CollapsibleSection from '@/features/dashboard/components/CollapsibleSection'
import DashboardGreeting from '@/features/dashboard/components/DashboardGreeting'
import { ActionLink } from '@/features/dashboard/components/kit'
import { useAuth } from '@/shared/context/AuthContext'
import PendingApprovalsCard from '@/features/dashboard/components/PendingApprovalsCard'
import {
  UpcomingTasksCard,
  ProjectPortfolioCard,
  TeamAllocationCard,
  UpcomingLeaveCard,
} from '@/features/team/components/TeamCards'
import { ErrorState } from '@/shared/components/ui/States'
import { CardSkeleton, ListSkeleton } from '@/shared/components/ui/Skeleton'
import StatStrip from '@/shared/components/ui/StatStrip'
import { getApiErrorMessage } from '@/shared/api/client'
import { useMyProjects, useTeamOverview } from '@/features/team/api/team'

const SectionSkeleton = ({ label }: { label: string }) => (
  <CardSkeleton label={label}>
    <ListSkeleton rows={4} label={label} />
  </CardSkeleton>
)

/** Projects and tasks come from one query and the team from another; each part renders as soon as its own data lands. */
const ProjectManagerDashboard = () => {
  const { hasPermission } = useAuth()
  const team = useTeamOverview()
  const portfolio = useMyProjects()

  const summary = portfolio.data?.summary
  const teamSummary = team.data?.summary

  return (
    <div className="space-y-6">
      <DashboardGreeting
        stamp="Your portfolio"
        subtitle={
          summary?.needAttention
            ? `${summary.needAttention} ${summary.needAttention === 1 ? 'project needs' : 'projects need'} attention${summary.overdueTasks ? `, ${summary.overdueTasks} overdue ${summary.overdueTasks === 1 ? 'task' : 'tasks'}` : ''}.`
            : 'Your projects are on track.'
        }
        actions={
          <>
            <ActionLink to="/projects">All tasks</ActionLink>
            {hasPermission('projects:create') && (
              <ActionLink to="/projects/new" primary>
                + New project
              </ActionLink>
            )}
          </>
        }
      />

      <StatStrip
        items={[
          {
            label: 'Active projects',
            value: summary?.activeProjects ?? '—',
            chip: summary?.needAttention ? { text: `${summary.needAttention} need attention`, tone: 'bad' } : undefined,
            note: summary?.activeProjects === 0 ? 'No active projects' : undefined,
            href: '/projects',
            loading: portfolio.isLoading,
          },
          {
            label: 'Open tasks',
            value: summary?.openTasks ?? '—',
            chip: summary?.overdueTasks ? { text: `${summary.overdueTasks} overdue`, tone: 'bad' } : undefined,
            note: summary?.openTasks === 0 ? 'Nothing open' : undefined,
            href: '/projects',
            loading: portfolio.isLoading,
          },
          {
            label: 'Tasks due this week',
            value: summary?.tasksDueThisWeek ?? '—',
            note: 'Due in the next 7 days',
            loading: portfolio.isLoading,
          },
          {
            label: 'Team working today',
            value: teamSummary ? `${teamSummary.working}/${teamSummary.total}` : '—',
            note: teamSummary?.onLeave ? `${teamSummary.onLeave} on leave` : 'No one on leave',
            href: '/my-team',
            loading: team.isLoading,
          },
        ]}
      />

      {portfolio.isLoading ? (
        <SectionSkeleton label="Loading your projects" />
      ) : portfolio.data ? (
        <ProjectPortfolioCard projects={portfolio.data.projects} />
      ) : (
        <ErrorState message={getApiErrorMessage(portfolio.error, 'Could not load your projects.')} />
      )}

      {/* Workload, deadlines and availability side by side: the three things a PM checks after the project list. */}
      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-3">
        <div className="min-w-0 [&>*]:h-full">
          {team.isLoading ? (
            <SectionSkeleton label="Loading team workload" />
          ) : team.data ? (
            <TeamAllocationCard members={team.data.members} />
          ) : (
            <ErrorState message={getApiErrorMessage(team.error, 'Could not load your team.')} />
          )}
        </div>
        <div className="min-w-0 [&>*]:h-full">
          {portfolio.isLoading ? (
            <SectionSkeleton label="Loading tasks" />
          ) : portfolio.data ? (
            <UpcomingTasksCard tasks={portfolio.data.upcomingTasks} />
          ) : null}
        </div>
        <div className="min-w-0 [&>*]:h-full">
          {team.isLoading ? (
            <SectionSkeleton label="Loading upcoming leave" />
          ) : team.data ? (
            <UpcomingLeaveCard leaves={team.data.upcomingLeave} />
          ) : null}
        </div>
      </div>

      <PendingApprovalsCard />

      <CollapsibleSection
        title="Team insights"
        hint="Attendance trend for your team."
        storageKey="dashboard:pm-team-insights"
      >
        {team.isLoading ? (
          <SectionSkeleton label="Loading team insights" />
        ) : team.data ? (
          <AttendanceTrendCard trend={team.data.trend} />
        ) : (
          <ErrorState message={getApiErrorMessage(team.error, 'Could not load your team.')} />
        )}
      </CollapsibleSection>
    </div>
  )
}

export default ProjectManagerDashboard
