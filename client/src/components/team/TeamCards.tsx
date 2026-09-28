import { AlertTriangle, ChevronRight, Flag } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  mockBlockers,
  mockMilestones,
  mockProjects,
  mockTeamMembers,
  mockTeamTasks,
  type TaskState,
} from '../../lib/teamMockData'
import Avatar from '../ui/Avatar'
import Badge from '../ui/Badge'
import { Card, CardHeader } from '../ui/Card'
import ProgressBar from '../ui/ProgressBar'
import { dueLabel, dueTone, formatShortDate, MEMBER_STATUS_LABEL } from './teamFormat'

const ViewAll = ({ to, label = 'View all' }: { to: string; label?: string }) => (
  <Link to={to} className="flex items-center gap-0.5 text-sm font-semibold text-primary hover:underline">
    {label}
    <ChevronRight size={14} />
  </Link>
)

/** Project list with health, progress and deadline — Project Manager's main card. */
export const ProjectPortfolioCard = () => (
  <Card className="p-0">
    <div className="px-5 pt-5">
      <CardHeader title="Project Portfolio" subtitle="Health and progress of the projects you manage." action={<ViewAll to="/projects" />} />
    </div>
    <div className="overflow-x-auto table-scroll">
      <table className="w-full min-w-[620px] text-left text-sm">
        <thead className="border-y border-border-base bg-surface-container-low/50 text-xs font-semibold uppercase text-on-surface-variant">
          <tr>
            <th className="px-5 py-2.5">Project</th>
            <th className="px-5 py-2.5">Health</th>
            <th className="w-44 px-5 py-2.5">Progress</th>
            <th className="px-5 py-2.5">Deadline</th>
            <th className="px-5 py-2.5">Team</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border-base">
          {mockProjects.map((project) => (
            <tr key={project.id} className="hover:bg-surface-container-low">
              <td className="px-5 py-3">
                <p className="font-semibold text-on-surface">{project.name}</p>
                <p className="text-xs text-on-surface-variant">
                  {project.client} · {project.openTasks} open tasks
                </p>
              </td>
              <td className="px-5 py-3">
                <Badge status={project.health} />
              </td>
              <td className="px-5 py-3">
                <div className="flex items-center gap-2">
                  <div className="flex-1">
                    <ProgressBar percent={project.progress} />
                  </div>
                  <span className="w-9 text-right text-xs font-semibold text-on-surface">{project.progress}%</span>
                </div>
              </td>
              <td className={`px-5 py-3 text-xs font-medium ${project.health === 'COMPLETED' ? 'text-on-surface-variant' : dueTone(project.dueDate)}`}>
                {project.health === 'COMPLETED' ? `Done ${formatShortDate(project.dueDate)}` : dueLabel(project.dueDate)}
              </td>
              <td className="px-5 py-3">
                <div className="flex -space-x-2">
                  {project.members.map((member, index) => (
                    <span key={member} title={member} className="rounded-full ring-2 ring-surface-container-lowest">
                      <Avatar name={member} seed={index} size="sm" className="h-7 w-7 text-[10px]" />
                    </span>
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </Card>
)

export const MilestonesCard = () => (
  <Card>
    <CardHeader title="Upcoming Milestones" subtitle="Next deliverables across projects." />
    <ol className="space-y-3">
      {mockMilestones.map((milestone) => (
        <li key={milestone.id} className="flex gap-3 rounded-lg border border-border-base p-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Flag size={15} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-on-surface">{milestone.title}</p>
            <p className="truncate text-xs text-on-surface-variant">
              {milestone.project} · {milestone.owner}
            </p>
          </div>
          <span className={`shrink-0 text-xs font-semibold ${dueTone(milestone.dueDate)}`}>{dueLabel(milestone.dueDate)}</span>
        </li>
      ))}
    </ol>
  </Card>
)

/** Per-member task completion, busiest first. */
export const TeamWorkloadCard = () => {
  const members = [...mockTeamMembers].sort(
    (a, b) => b.tasksTotal - b.tasksDone - (a.tasksTotal - a.tasksDone),
  )
  return (
    <Card>
      <CardHeader title="Team Workload" subtitle="Open tasks per member." action={<ViewAll to="/my-team" />} />
      <ul className="space-y-3.5">
        {members.map((member, index) => {
          const open = member.tasksTotal - member.tasksDone
          return (
            <li key={member.id} className="flex items-center gap-3">
              <Avatar name={member.name} seed={index} size="sm" />
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center justify-between gap-2 text-sm">
                  <span className="truncate font-semibold text-on-surface">{member.name}</span>
                  <span className={`shrink-0 text-xs font-semibold ${open >= 7 ? 'text-danger-text' : 'text-on-surface-variant'}`}>
                    {open} open
                  </span>
                </div>
                <ProgressBar percent={Math.round((member.tasksDone / member.tasksTotal) * 100)} />
              </div>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}

/** Who's in today — Team Leader's main card. */
export const TeamStatusTodayCard = () => (
  <Card>
    <CardHeader title="Team Status Today" subtitle="Live check-in status of your team." action={<ViewAll to="/my-team" />} />
    <ul className="divide-y divide-border-base">
      {mockTeamMembers.map((member, index) => (
        <li key={member.id} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
          <Avatar name={member.name} seed={index} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-on-surface">{member.name}</p>
            <p className="truncate text-xs text-on-surface-variant">{member.designation}</p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-0.5">
            <Badge status={member.status} label={MEMBER_STATUS_LABEL[member.status]} />
            {member.checkIn && <span className="text-xs text-on-surface-variant">In at {member.checkIn}</span>}
          </div>
        </li>
      ))}
    </ul>
  </Card>
)

const TASK_STATE_LABEL: Record<TaskState, string> = {
  TODO: 'To do',
  IN_PROGRESS: 'In progress',
  IN_REVIEW: 'In review',
  DONE: 'Done',
  BLOCKED: 'Blocked',
}

export const TodaysTasksCard = () => (
  <Card className="p-0">
    <div className="px-5 pt-5">
      <CardHeader title="Team Tasks" subtitle="Due today and next few days." action={<ViewAll to="/projects" label="Open boards" />} />
    </div>
    <div className="overflow-x-auto table-scroll">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead className="border-y border-border-base bg-surface-container-low/50 text-xs font-semibold uppercase text-on-surface-variant">
          <tr>
            <th className="px-5 py-2.5">Task</th>
            <th className="px-5 py-2.5">Assignee</th>
            <th className="px-5 py-2.5">Priority</th>
            <th className="px-5 py-2.5">Status</th>
            <th className="px-5 py-2.5">Due</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border-base">
          {mockTeamTasks.map((task) => (
            <tr key={task.id} className="hover:bg-surface-container-low">
              <td className="px-5 py-3">
                <p className="font-semibold text-on-surface">{task.title}</p>
                <p className="text-xs text-on-surface-variant">{task.project}</p>
              </td>
              <td className="whitespace-nowrap px-5 py-3 text-on-surface-variant">{task.assignee}</td>
              <td className="px-5 py-3">
                <Badge status={task.priority} />
              </td>
              <td className="px-5 py-3">
                <Badge status={task.state} label={TASK_STATE_LABEL[task.state]} />
              </td>
              <td className={`whitespace-nowrap px-5 py-3 text-xs font-medium ${task.state === 'DONE' ? 'text-on-surface-variant' : dueTone(task.due)}`}>
                {task.state === 'DONE' ? 'Completed' : dueLabel(task.due)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </Card>
)

export const BlockersCard = () => (
  <Card>
    <CardHeader title="Blockers" subtitle="Issues your team has raised." />
    {mockBlockers.length === 0 ? (
      <p className="text-sm text-on-surface-variant">No blockers — all clear.</p>
    ) : (
      <ul className="space-y-3">
        {mockBlockers.map((blocker) => (
          <li key={blocker.id} className="flex gap-3 rounded-lg border border-danger/20 bg-danger/5 p-3">
            <AlertTriangle size={16} className="mt-0.5 shrink-0 text-danger-text" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-on-surface">{blocker.title}</p>
              <p className="mt-0.5 text-xs text-on-surface-variant">{blocker.detail}</p>
              <p className="mt-1 text-xs text-on-surface-variant">
                {blocker.raisedBy} · open {blocker.since}
              </p>
            </div>
          </li>
        ))}
      </ul>
    )}
  </Card>
)

/** 30-day on-time delivery per member, as meters. */
export const DailyPerformanceCard = () => {
  const members = [...mockTeamMembers].sort((a, b) => b.productivity - a.productivity)
  return (
    <Card>
      <CardHeader title="Team Performance" subtitle="On-time delivery, last 30 days." />
      <ul className="grid grid-cols-1 gap-x-6 gap-y-3.5 sm:grid-cols-2">
        {members.map((member, index) => (
          <li key={member.id} className="flex items-center gap-3">
            <Avatar name={member.name} seed={index} size="sm" />
            <div className="min-w-0 flex-1">
              <div className="mb-1 flex items-center justify-between gap-2 text-sm">
                <span className="truncate font-semibold text-on-surface">{member.name}</span>
                <span className="shrink-0 text-xs font-semibold text-on-surface">{member.productivity}%</span>
              </div>
              <ProgressBar percent={member.productivity} />
            </div>
          </li>
        ))}
      </ul>
    </Card>
  )
}
