import { CalendarClock, FolderKanban, ListTodo, Users } from 'lucide-react'
import DashboardGreeting from '../../components/dashboard/DashboardGreeting'
import PendingApprovalsCard from '../../components/dashboard/PendingApprovalsCard'
import { daysFromToday, isWorkingToday } from '../../components/team/teamFormat'
import {
  BlockersCard,
  MilestonesCard,
  ProjectPortfolioCard,
  TeamWorkloadCard,
} from '../../components/team/TeamCards'
import VelocityChartCard from '../../components/team/VelocityChartCard'
import StatTile from '../../components/ui/StatTile'
import { mockMilestones, mockProjects, mockTeamMembers } from '../../lib/teamMockData'

const ProjectManagerDashboard = () => {
  const activeProjects = mockProjects.filter((project) => project.health !== 'COMPLETED')
  const atRisk = activeProjects.filter((project) => project.health !== 'ON_TRACK').length
  const openTasks = activeProjects.reduce((sum, project) => sum + project.openTasks, 0)
  const milestonesThisWeek = mockMilestones.filter((milestone) => daysFromToday(milestone.dueDate) <= 7).length
  const present = mockTeamMembers.filter((member) => isWorkingToday(member.status)).length

  return (
    <div className="space-y-6">
      <DashboardGreeting />

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile
          icon={FolderKanban}
          tone="primary"
          value={activeProjects.length}
          label="Active projects"
          sublabel={atRisk ? `${atRisk} need attention` : 'All on track'}
        />
        <StatTile icon={ListTodo} tone="info" value={openTasks} label="Open tasks" sublabel="Across active projects" />
        <StatTile
          icon={CalendarClock}
          tone="warning"
          value={milestonesThisWeek}
          label="Milestones this week"
          sublabel="Due in the next 7 days"
        />
        <StatTile
          icon={Users}
          tone="success"
          value={`${present}/${mockTeamMembers.length}`}
          label="Team working today"
        />
      </div>

      {/*
        Two independent columns rather than rows, so a tall card on one side never
        leaves a gap beside a short one. Cards are ordered so both columns come out
        roughly the same height; the last card in each stretches to square off the bottom.
      */}
      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-gutter lg:col-span-8">
          <ProjectPortfolioCard />
          <VelocityChartCard />
          <div className="flex-1 [&>*]:h-full">
            <BlockersCard />
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-gutter lg:col-span-4">
          <MilestonesCard />
          <TeamWorkloadCard />
          <div className="flex-1 [&>*]:h-full">
            <PendingApprovalsCard />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectManagerDashboard
