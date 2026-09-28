import { AlertTriangle, CalendarOff, CheckCircle2, UserCheck } from 'lucide-react'
import DashboardGreeting from '../../components/dashboard/DashboardGreeting'
import PendingApprovalsCard from '../../components/dashboard/PendingApprovalsCard'
import {
  BlockersCard,
  DailyPerformanceCard,
  TeamStatusTodayCard,
  TodaysTasksCard,
} from '../../components/team/TeamCards'
import { daysFromToday, isWorkingToday } from '../../components/team/teamFormat'
import StatTile from '../../components/ui/StatTile'
import { mockBlockers, mockTeamMembers, mockTeamTasks } from '../../lib/teamMockData'

const TeamLeaderDashboard = () => {
  const present = mockTeamMembers.filter((member) => isWorkingToday(member.status)).length
  const late = mockTeamMembers.filter((member) => member.status === 'LATE').length
  const away = mockTeamMembers.filter((member) => member.status === 'ON_LEAVE' || member.status === 'ABSENT').length
  const notIn = mockTeamMembers.filter((member) => member.status === 'NOT_CHECKED_IN').length
  const dueToday = mockTeamTasks.filter((task) => daysFromToday(task.due) <= 0)
  const doneToday = dueToday.filter((task) => task.state === 'DONE').length

  return (
    <div className="space-y-6">
      <DashboardGreeting />

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile
          icon={UserCheck}
          tone="success"
          value={`${present}/${mockTeamMembers.length}`}
          label="Present today"
          sublabel={late ? `${late} checked in late` : 'Everyone on time'}
        />
        <StatTile
          icon={CalendarOff}
          tone="warning"
          value={away}
          label="On leave / absent"
          sublabel={notIn ? `${notIn} not checked in yet` : undefined}
        />
        <StatTile
          icon={CheckCircle2}
          tone="primary"
          value={`${doneToday}/${dueToday.length}`}
          label="Tasks done today"
          sublabel="Due today or overdue"
        />
        <StatTile icon={AlertTriangle} tone="danger" value={mockBlockers.length} label="Open blockers" />
      </div>

      {/* Full width so task titles don't wrap into tall rows. */}
      <TodaysTasksCard />

      {/*
        Independent columns (not rows) so a tall card never leaves a gap beside a
        short one; the last card in each column stretches to square off the bottom.
      */}
      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-gutter lg:col-span-7">
          <DailyPerformanceCard />
          <div className="flex-1 [&>*]:h-full">
            <BlockersCard />
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-gutter lg:col-span-5 [&>*]:flex-1">
          <TeamStatusTodayCard />
        </div>
      </div>

      <PendingApprovalsCard />
    </div>
  )
}

export default TeamLeaderDashboard
