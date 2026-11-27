import { CalendarDays, ChevronRight, ListChecks } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { PortfolioProject, TeamLeave, TeamMember, UpcomingTask } from '@/features/team/api/team'
import { formatTime } from '@/shared/utils/format'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import Avatar from '@/shared/components/ui/Avatar'
import Badge from '@/shared/components/ui/Badge'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import ProgressBar from '@/shared/components/ui/ProgressBar'
import {
  dateRangeLabel,
  dueLabel,
  dueTone,
  formatShortDate,
  formatWeekday,
  MEMBER_STATUS_LABEL,
  rateLabel,
  rateTone,
  seedFor,
  WEEK_CELL,
} from '@/features/team/utils/teamFormat'

const FULL_WEEK_HOURS = 40

const ViewAll = ({ to, label = 'View all' }: { to: string; label?: string }) => (
  <Link to={to} className="flex items-center gap-0.5 text-sm font-semibold text-primary hover:underline">
    {label}
    <ChevronRight size={14} />
  </Link>
)

const Empty = ({ children }: { children: string }) => (
  <p className="rounded-control border border-dashed border-border-base px-4 py-6 text-center text-sm text-on-surface-variant">
    {children}
  </p>
)

/** Delayed and at-risk projects first, so the ones needing a decision sit at the top. */
const HEALTH_ORDER: Record<PortfolioProject['health'], number> = { DELAYED: 0, AT_RISK: 1, ON_TRACK: 2, COMPLETED: 3 }

export const ProjectPortfolioCard = ({ projects: unsorted }: { projects: PortfolioProject[] }) => {
  const projects = [...unsorted].sort((a, b) => HEALTH_ORDER[a.health] - HEALTH_ORDER[b.health])
  return (
    <Card className="p-0">
      <div className="px-5 pt-5">
        <CardHeader
          title="Project Portfolio"
          subtitle="Health and progress of the projects you manage."
          action={<ViewAll to="/projects" />}
        />
      </div>
      {projects.length === 0 ? (
        <div className="px-5 pb-5">
          <Empty>You don’t own or manage any active projects.</Empty>
        </div>
      ) : (
        <div className="overflow-x-auto table-scroll">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-border-base bg-surface-container-low text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
              <tr>
                <th className="px-5 py-3">Project</th>
                <th className="px-5 py-3">Health</th>
                <th className="w-44 px-5 py-3">Task progress</th>
                <th className="px-5 py-3">Deadline</th>
                <th className="px-5 py-3">Team</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-base">
              {projects.map((project) => (
                <tr key={project.id} className="hover:bg-primary/5">
                  <td className="px-5 py-3">
                    <Link to={`/projects/${project.id}`} className="font-semibold text-on-surface hover:text-primary">
                      {project.name}
                    </Link>
                    <p className="text-xs text-on-surface-variant">
                      {[project.client, `${project.tasks.open} open task${project.tasks.open === 1 ? '' : 's'}`]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  </td>
                  <td className="px-5 py-3">
                    <span title={project.healthReason}>
                      <Badge status={project.health} />
                    </span>
                    {project.health !== 'ON_TRACK' && project.health !== 'COMPLETED' && (
                      <p className="mt-0.5 text-xs text-on-surface-variant">{project.healthReason}</p>
                    )}
                  </td>
                  <td className="px-5 py-3">
                    {project.progress === null ? (
                      <span className="text-xs text-on-surface-variant">No tasks yet</span>
                    ) : (
                      <div className="flex items-center gap-2">
                        <div className="flex-1">
                          <ProgressBar percent={project.progress} />
                        </div>
                        <span className="w-9 text-right text-xs font-semibold text-on-surface">
                          {project.progress}%
                        </span>
                      </div>
                    )}
                  </td>
                  <td
                    className={`whitespace-nowrap px-5 py-3 text-xs font-medium ${
                      !project.endDate || project.health === 'COMPLETED'
                        ? 'text-on-surface-variant'
                        : dueTone(project.endDate)
                    }`}
                  >
                    {project.health === 'COMPLETED'
                      ? 'Completed'
                      : project.endDate
                        ? dueLabel(project.endDate)
                        : 'No end date'}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex -space-x-2">
                      {project.members.slice(0, 5).map((member) => (
                        <span
                          key={member.id}
                          title={member.name}
                          className="rounded-full ring-2 ring-surface-container-lowest"
                        >
                          <Avatar
                            name={member.name}
                            src={employeePhotoSrc(member.id, member.profilePhotoUrl)}
                            seed={seedFor(member.id)}
                            size="sm"
                            className="h-7 w-7 text-[11px]"
                          />
                        </span>
                      ))}
                      {project.members.length > 5 && (
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-surface-container-high text-[11px] font-semibold text-on-surface-variant ring-2 ring-surface-container-lowest">
                          +{project.members.length - 5}
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  )
}

export const UpcomingTasksCard = ({ tasks }: { tasks: UpcomingTask[] }) => (
  <Card>
    <CardHeader title="Tasks Due Soon" subtitle="Open tasks due in the next 30 days, overdue first." />
    {tasks.length === 0 ? (
      <Empty>No tasks due soon.</Empty>
    ) : (
      <ol className="space-y-3">
        {tasks.slice(0, 6).map((task) => (
          <li key={task.id}>
            <Link
              to={`/projects/${task.project.id}?tab=tasks`}
              className="flex gap-3 rounded-control border border-border-base p-3 transition hover:border-primary/40 hover:bg-surface-container-low"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-primary/10 text-primary">
                <ListChecks size={15} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-on-surface">{task.title}</p>
                <p className="truncate text-xs text-on-surface-variant">{task.project.name}</p>
              </div>
              <span className={`shrink-0 text-xs font-semibold ${dueTone(task.dueDate)}`}>
                {dueLabel(task.dueDate)}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    )}
  </Card>
)

export const TeamAllocationCard = ({ members }: { members: TeamMember[] }) => {
  const sorted = [...members].sort((a, b) => b.hoursThisWeek - a.hoursThisWeek)
  return (
    <Card>
      <CardHeader
        title="Team Allocation"
        subtitle="Hours logged this week and active projects."
        action={<ViewAll to="/my-team" />}
      />
      {sorted.length === 0 ? (
        <Empty>No team members yet.</Empty>
      ) : (
        <ul className="space-y-3.5">
          {sorted.slice(0, 8).map((member) => (
            <li key={member.id} className="flex items-center gap-3">
              <Avatar
                name={member.name}
                src={employeePhotoSrc(member.id, member.profilePhotoUrl)}
                seed={seedFor(member.id)}
                size="sm"
              />
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center justify-between gap-2 text-sm">
                  <span className="truncate font-semibold text-on-surface">{member.name}</span>
                  <span className="shrink-0 text-xs text-on-surface-variant">
                    {member.hoursThisWeek}h · {member.projects.length} project{member.projects.length === 1 ? '' : 's'}
                  </span>
                </div>
                <ProgressBar percent={Math.min(100, Math.round((member.hoursThisWeek / FULL_WEEK_HOURS) * 100))} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

export const TeamStatusTodayCard = ({ members }: { members: TeamMember[] }) => (
  <Card>
    <CardHeader
      title="Team Status Today"
      subtitle="Live check-in status of your team."
      action={<ViewAll to="/my-team" />}
    />
    {members.length === 0 ? (
      <Empty>No team members yet.</Empty>
    ) : (
      <ul className="divide-y divide-border-base">
        {members.map((member) => (
          <li key={member.id} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
            <Avatar
              name={member.name}
              src={employeePhotoSrc(member.id, member.profilePhotoUrl)}
              seed={seedFor(member.id)}
              size="sm"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-on-surface">{member.name}</p>
              <p className="truncate text-xs text-on-surface-variant">{member.designation ?? member.employeeCode}</p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-0.5">
              <Badge status={member.status} label={MEMBER_STATUS_LABEL[member.status]} />
              {member.checkInAt && (
                <span className="text-xs text-on-surface-variant">In at {formatTime(member.checkInAt)}</span>
              )}
            </div>
          </li>
        ))}
      </ul>
    )}
  </Card>
)

export const TeamWeekCard = ({ members, weekDays }: { members: TeamMember[]; weekDays: string[] }) => (
  <Card className="p-0">
    <div className="px-5 pt-5">
      <CardHeader
        title="Team Attendance This Week"
        subtitle="Day-by-day attendance and hours logged."
        action={<ViewAll to="/my-team" />}
      />
    </div>
    {members.length === 0 ? (
      <div className="px-5 pb-5">
        <Empty>No team members yet.</Empty>
      </div>
    ) : (
      <div className="overflow-x-auto table-scroll">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="border-b border-border-base bg-surface-container-low text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
            <tr>
              <th className="px-5 py-3">Member</th>
              {weekDays.map((day) => (
                <th key={day} className="px-2 py-2.5 text-center">
                  {formatWeekday(day)}
                  <span className="block text-[11px] font-normal normal-case">{formatShortDate(day)}</span>
                </th>
              ))}
              <th className="px-5 py-3 text-right">Hours</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-base">
            {members.map((member) => (
              <tr key={member.id} className="hover:bg-primary/5">
                <td className="px-5 py-2.5">
                  <p className="font-semibold text-on-surface">{member.name}</p>
                  <p className="text-xs text-on-surface-variant">{member.designation ?? member.employeeCode}</p>
                </td>
                {member.week.map((cell, index) => (
                  <td key={weekDays[index]} className="px-2 py-2.5 text-center">
                    <span
                      title={WEEK_CELL[cell].label}
                      className={`inline-flex h-7 min-w-9 items-center justify-center rounded-control px-1.5 text-xs font-semibold ${WEEK_CELL[cell].className}`}
                    >
                      {WEEK_CELL[cell].short}
                    </span>
                  </td>
                ))}
                <td className="px-5 py-2.5 text-right font-semibold text-on-surface">{member.hoursThisWeek}h</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </Card>
)

export const UpcomingLeaveCard = ({ leaves }: { leaves: TeamLeave[] }) => (
  <Card>
    <CardHeader
      title="Upcoming Leave"
      subtitle="Who is away in the next two weeks."
      action={<ViewAll to="/leave/approvals" label="Approvals" />}
    />
    {leaves.length === 0 ? (
      <Empty>Nobody on your team has leave coming up.</Empty>
    ) : (
      <ul className="space-y-3">
        {leaves.map((leave) => (
          <li key={leave.id} className="flex items-center gap-3 rounded-control border border-border-base p-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-info/10 text-info-text">
              <CalendarDays size={15} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-on-surface">{leave.employeeName}</p>
              <p className="truncate text-xs text-on-surface-variant">
                {leave.type} · {dateRangeLabel(leave.startDate, leave.endDate)}
                {leave.isHalfDay ? ' · half day' : ` · ${leave.days} day${leave.days === 1 ? '' : 's'}`}
              </p>
            </div>
            <Badge status={leave.status} />
          </li>
        ))}
      </ul>
    )}
  </Card>
)

export const AttendanceHealthCard = ({ members }: { members: TeamMember[] }) => {
  const sorted = [...members].sort((a, b) => (a.attendanceRate ?? 101) - (b.attendanceRate ?? 101))
  return (
    <Card>
      <CardHeader title="Attendance & Punctuality" subtitle="Last 30 days, lowest attendance first." />
      {sorted.length === 0 ? (
        <Empty>No team members yet.</Empty>
      ) : (
        <ul className="grid grid-cols-1 gap-x-6 gap-y-3.5 sm:grid-cols-2">
          {sorted.map((member) => (
            <li key={member.id} className="flex items-center gap-3">
              <Avatar
                name={member.name}
                src={employeePhotoSrc(member.id, member.profilePhotoUrl)}
                seed={seedFor(member.id)}
                size="sm"
              />
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center justify-between gap-2 text-sm">
                  <span className="truncate font-semibold text-on-surface">{member.name}</span>
                  <span className="shrink-0 text-xs">
                    <span className={`font-semibold ${rateTone(member.attendanceRate)}`}>
                      {rateLabel(member.attendanceRate)}
                    </span>
                    <span className="text-on-surface-variant"> · on time {rateLabel(member.punctualityRate)}</span>
                  </span>
                </div>
                <ProgressBar percent={member.attendanceRate ?? 0} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

/** The morning question for a team lead: who is still missing? Hidden once everyone is accounted for. */
export const NotCheckedInCard = ({ members }: { members: TeamMember[] }) => {
  const missing = members.filter((member) => member.status === 'NOT_CHECKED_IN')
  if (missing.length === 0) return null
  return (
    <Card>
      <CardHeader
        title="Not checked in yet"
        subtitle={`${missing.length} of ${members.length} team members haven’t checked in today.`}
        action={<ViewAll to="/my-team" />}
      />
      <ul className="flex flex-wrap gap-2">
        {missing.map((member) => (
          <li key={member.id}>
            <Link
              to="/my-team"
              className="flex items-center gap-2 rounded-full border border-border-base bg-surface-container-low py-1 pl-1 pr-3 text-sm font-semibold text-on-surface transition hover:border-primary/40"
            >
              <Avatar
                name={member.name}
                src={employeePhotoSrc(member.id, member.profilePhotoUrl)}
                seed={seedFor(member.id)}
                size="sm"
                className="h-6 w-6 text-[11px]"
              />
              {member.name}
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  )
}
