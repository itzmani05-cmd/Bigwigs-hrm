import { useQuery } from '@tanstack/react-query'
import { AlertTriangle, CheckCircle2, ListTodo, Users } from 'lucide-react'
import ProjectStatusDot from './ProjectStatusDot'
import Avatar from '../ui/Avatar'
import Badge from '../ui/Badge'
import { Card, CardHeader } from '../ui/Card'
import ProgressBar from '../ui/ProgressBar'
import StatTile from '../ui/StatTile'
import { ErrorState, Spinner } from '../ui/States'
import { api, getApiErrorMessage } from '../../lib/api'
import type { Project, ProjectSummary } from '../../types/api'
import { formatDate } from '../../lib/format'

const personName = (person: { firstName: string; lastName: string | null; displayName: string | null }) =>
  person.displayName || [person.firstName, person.lastName].filter(Boolean).join(' ')

const ownerName = (owner: Project['owner']) => (owner ? personName(owner) : 'Unassigned')

const DAY_MS = 86_400_000

/**
 * How much of the planned timeline has passed. Null when the project has no
 * start/end dates to measure against.
 */
const timelineOf = (project: Project) => {
  if (!project.startDate || !project.endDate) return null
  const start = new Date(project.startDate).getTime()
  const end = new Date(project.endDate).getTime()
  const now = Date.now()
  const totalDays = Math.max(1, Math.round((end - start) / DAY_MS))
  const elapsedPercent = Math.max(0, Math.min(100, Math.round(((now - start) / (end - start || 1)) * 100)))
  const daysLeft = Math.ceil((end - now) / DAY_MS)
  return { totalDays, elapsedPercent, daysLeft }
}

const DetailItem = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div>
    <p className="text-xs font-semibold uppercase text-on-surface-variant">{label}</p>
    <div className="mt-1 text-sm text-on-surface">{children}</div>
  </div>
)

const ProjectOverviewTab = ({ project }: { project: Project }) => {
  const { data: summary, isLoading, error } = useQuery({
    queryKey: ['project', project.id, 'summary'],
    queryFn: async () => (await api.get<ProjectSummary>(`/projects/${project.id}/summary`)).data,
  })

  const timeline = timelineOf(project)
  const isClosed = project.status === 'COMPLETED' || project.status === 'CANCELLED'

  // Compare work done with time used: behind when the clock is >10 points ahead of the work.
  const pace =
    summary && timeline && !isClosed && summary.tasks.total > 0
      ? summary.tasks.percent - timeline.elapsedPercent
      : null

  return (
    <div className="space-y-6">
      {isLoading ? (
        <Spinner label="Loading project insights..." />
      ) : error || !summary ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load project insights.')} />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
            <StatTile
              icon={CheckCircle2}
              tone="success"
              value={`${summary.tasks.percent}%`}
              label="Complete"
              sublabel={`${summary.tasks.completed} of ${summary.tasks.total} tasks done`}
            />
            <StatTile
              icon={ListTodo}
              tone="info"
              value={summary.tasks.open}
              label="Open tasks"
              sublabel={
                summary.tasks.unassignedOpen
                  ? `${summary.tasks.unassignedOpen} unassigned`
                  : `${summary.tasks.dueNext7Days} due in 7 days`
              }
            />
            <StatTile
              icon={AlertTriangle}
              tone="danger"
              value={summary.tasks.overdue}
              label="Overdue tasks"
              sublabel="Past due date, not done"
            />
            <StatTile
              icon={Users}
              tone="primary"
              value={summary.members.length}
              label="Team members"
              sublabel={`${summary.tasks.completedLast7Days} tasks done this week`}
            />
          </div>

          <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
            <Card className="lg:col-span-7">
              <CardHeader
                title="Progress vs timeline"
                subtitle="Work completed compared with time used."
                action={
                  pace === null ? null : pace >= -10 ? (
                    <span className="rounded-full bg-success/10 px-2.5 py-1 text-xs font-semibold text-success-text">
                      {pace > 10 ? 'Ahead of schedule' : 'On pace'}
                    </span>
                  ) : (
                    <span className="rounded-full bg-danger/10 px-2.5 py-1 text-xs font-semibold text-danger-text">
                      Behind by {-pace}%
                    </span>
                  )
                }
              />
              <div className="space-y-4">
                <ProgressBar
                  percent={summary.tasks.percent}
                  label={`Tasks done — ${summary.tasks.completed} of ${summary.tasks.total}`}
                />
                {timeline ? (
                  <ProgressBar
                    percent={timeline.elapsedPercent}
                    label={`Time elapsed — ${timeline.totalDays}-day plan`}
                  />
                ) : (
                  <p className="text-sm text-on-surface-variant">
                    Add a start and end date to compare progress against the timeline.
                  </p>
                )}
              </div>
              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-border-base pt-4 sm:grid-cols-4">
                <DetailItem label="Created">
                  {formatDate(summary.createdAt)}
                  <p className="text-xs text-on-surface-variant">
                    by {summary.createdBy?.name || summary.createdBy?.email || 'unknown'}
                  </p>
                </DetailItem>
                <DetailItem label="Start">{formatDate(project.startDate)}</DetailItem>
                <DetailItem label="Deadline">
                  {formatDate(project.endDate)}
                  {timeline && !isClosed && (
                    <p className={`text-xs font-semibold ${timeline.daysLeft < 0 ? 'text-danger-text' : 'text-on-surface-variant'}`}>
                      {timeline.daysLeft < 0
                        ? `${-timeline.daysLeft}d overdue`
                        : timeline.daysLeft === 0
                          ? 'Due today'
                          : `${timeline.daysLeft}d left`}
                    </p>
                  )}
                </DetailItem>
                <DetailItem label="Last task done">{formatDate(summary.lastCompletedAt)}</DetailItem>
              </div>
            </Card>

            <Card className="lg:col-span-5">
              <CardHeader title="Project details" />
              <div className="grid grid-cols-2 gap-4">
                <DetailItem label="Status">
                  <ProjectStatusDot status={project.status} showLabel />
                </DetailItem>
                <DetailItem label="Priority">
                  <Badge status={project.priority} />
                </DetailItem>
                <DetailItem label="Owner">{ownerName(project.owner)}</DetailItem>
                <DetailItem label="Boards">{project._count.boards}</DetailItem>
                <DetailItem label="Last updated">{formatDate(summary.updatedAt)}</DetailItem>
                <DetailItem label="Code">{project.projectCode}</DetailItem>
              </div>
              {project.description && (
                <p className="mt-4 border-t border-border-base pt-4 text-sm text-on-surface-variant">
                  {project.description}
                </p>
              )}
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
            <Card className="lg:col-span-5">
              <CardHeader title="Tasks by status" subtitle="Where the work currently sits on the boards." />
              {summary.byStatus.length === 0 ? (
                <p className="text-sm text-on-surface-variant">No tasks yet.</p>
              ) : (
                <ul className="space-y-3">
                  {summary.byStatus.map((status) => (
                    <li key={status.name}>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span className="flex items-center gap-1.5 font-semibold text-on-surface">
                          {status.name}
                          {status.isDone && <CheckCircle2 size={14} className="text-success-text" aria-label="Done column" />}
                        </span>
                        <span className="text-xs font-semibold text-on-surface-variant">{status.count}</span>
                      </div>
                      <ProgressBar percent={Math.round((status.count / summary.tasks.total) * 100)} />
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-5 flex flex-wrap gap-2 border-t border-border-base pt-4">
                {(['URGENT', 'HIGH', 'MEDIUM', 'LOW'] as const).map((priority) => (
                  <span
                    key={priority}
                    className="flex items-center gap-1.5 rounded-full bg-surface-container-low px-2.5 py-1 text-xs text-on-surface-variant"
                  >
                    <span className="font-semibold text-on-surface">{summary.byPriority[priority]}</span>
                    {priority.toLowerCase()}
                  </span>
                ))}
              </div>
            </Card>

            <Card className="p-0 lg:col-span-7">
              <div className="px-5 pt-5">
                <CardHeader title="Team contribution" subtitle="Tasks assigned to each member and how many are done." />
              </div>
              {summary.members.length === 0 ? (
                <p className="px-5 pb-5 text-sm text-on-surface-variant">No members yet.</p>
              ) : (
                <div className="overflow-x-auto table-scroll">
                  <table className="w-full min-w-[520px] text-left text-sm">
                    <thead className="border-y border-border-base bg-surface-container-low/50 text-xs font-semibold uppercase text-on-surface-variant">
                      <tr>
                        <th className="px-5 py-2.5">Member</th>
                        <th className="px-5 py-2.5">Role</th>
                        <th className="w-40 px-5 py-2.5">Done</th>
                        <th className="px-5 py-2.5">Overdue</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-base">
                      {summary.members.map((member, index) => (
                        <tr key={member.employee.id}>
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-3">
                              <Avatar name={personName(member.employee)} seed={index} size="sm" />
                              <div className="min-w-0">
                                <p className="truncate font-semibold text-on-surface">{personName(member.employee)}</p>
                                <p className="truncate text-xs text-on-surface-variant">
                                  {member.employee.designation?.name ?? member.employee.employeeCode}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-3 text-xs font-semibold capitalize text-on-surface-variant">
                            {member.role.toLowerCase()}
                          </td>
                          <td className="px-5 py-3">
                            {member.assigned === 0 ? (
                              <span className="text-xs text-on-surface-variant">No tasks assigned</span>
                            ) : (
                              <div className="flex items-center gap-2">
                                <div className="flex-1">
                                  <ProgressBar percent={Math.round((member.completed / member.assigned) * 100)} />
                                </div>
                                <span className="text-xs font-semibold text-on-surface">
                                  {member.completed}/{member.assigned}
                                </span>
                              </div>
                            )}
                          </td>
                          <td className={`px-5 py-3 text-sm font-semibold ${member.overdue ? 'text-danger-text' : 'text-on-surface-variant'}`}>
                            {member.overdue}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Card>
          </div>
        </>
      )}
    </div>
  )
}

export default ProjectOverviewTab
