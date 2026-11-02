import { useQuery } from '@tanstack/react-query'
import { AlertTriangle, CalendarClock, CheckCircle2, CircleCheckBig, ClipboardList, ListTodo, Plus, Users } from 'lucide-react'
import type { ReactNode } from 'react'
import Avatar from '../ui/Avatar'
import { Card, CardHeader } from '../ui/Card'
import ProgressBar from '../ui/ProgressBar'
import { ErrorState } from '../ui/States'
import { CardSkeleton, StatTilesSkeleton } from '../ui/Skeleton'
import { api, getApiErrorMessage } from '../../lib/api'
import type { Project, ProjectSummary } from '../../types/api'
import { formatDate, formatEnum } from '../../lib/format'
import ProjectStatusDot from './ProjectStatusDot'
import { employeePhotoSrc } from '../../lib/employeePhoto'

const personName = (person: { firstName: string; lastName: string | null; displayName: string | null }) =>
  person.displayName || [person.firstName, person.lastName].filter(Boolean).join(' ')

/** Stable avatar colour per person, not per row position. */
const seedFor = (id: string) => [...id].reduce((sum, char) => sum + char.charCodeAt(0), 0)

const DAY_MS = 86_400_000

/** How much of the planned timeline has passed; null without start/end dates. */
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

/** Categorical colours for open columns; done columns are always green. */
const STATUS_FILLS = ['bg-primary', 'bg-secondary', 'bg-tertiary', 'bg-info', 'bg-outline']

const PRIORITY_DOTS: Record<'URGENT' | 'HIGH' | 'MEDIUM' | 'LOW', string> = {
  URGENT: 'bg-danger',
  HIGH: 'bg-warning',
  MEDIUM: 'bg-info',
  LOW: 'bg-outline',
}

const ROLE_LABEL: Record<string, string> = { OWNER: 'Owner', MANAGER: 'Manager', MEMBER: 'Member', VIEWER: 'Viewer' }

/** One cell of the summary strip: icon, big number, label, small context line. */
const Metric = ({
  label,
  value,
  hint,
  icon,
  tone = 'default',
}: {
  label: string
  value: ReactNode
  hint: string
  icon: ReactNode
  tone?: 'default' | 'danger'
}) => (
  <div className="flex min-w-0 items-start gap-3 px-5 py-4">
    <span
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-control ${
        tone === 'danger' ? 'bg-danger/10 text-danger-text' : 'bg-primary/10 text-primary'
      }`}
    >
      {icon}
    </span>
    <div className="min-w-0">
      <p className="text-caption font-semibold uppercase tracking-wide text-on-surface-variant">{label}</p>
      <p className={`mt-0.5 text-2xl font-bold leading-tight ${tone === 'danger' ? 'text-danger-text' : 'text-on-surface'}`}>{value}</p>
      <p className="mt-0.5 truncate text-caption text-on-surface-variant">{hint}</p>
    </div>
  </div>
)

const DetailRow = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="flex items-start justify-between gap-4 py-2.5 text-sm">
    <dt className="shrink-0 text-on-surface-variant">{label}</dt>
    <dd className="min-w-0 text-right font-medium text-on-surface">{children}</dd>
  </div>
)

const ProjectOverviewTab = ({ project, onOpenTab }: { project: Project; onOpenTab: (tab: 'Members') => void }) => {
  const { data: summary, isLoading, error } = useQuery({
    queryKey: ['project', project.id, 'summary'],
    queryFn: async () => (await api.get<ProjectSummary>(`/projects/${project.id}/summary`)).data,
  })

  if (isLoading)
    return (
      <div className="flex flex-col gap-gutter">
        <StatTilesSkeleton label="Loading project insights" />
        <div className="grid grid-cols-1 gap-gutter lg:grid-cols-2">
          <CardSkeleton lines={5} label="Loading project insights" />
          <CardSkeleton lines={5} label="Loading project insights" />
        </div>
      </div>
    )
  if (error || !summary) return <ErrorState message={getApiErrorMessage(error, 'Could not load project insights.')} />

  const { tasks } = summary
  const timeline = timelineOf(project)
  const isClosed = project.status === 'COMPLETED' || project.status === 'CANCELLED'
  const hasTasks = tasks.total > 0
  // Behind when the clock is more than 10 points ahead of the work done.
  const pace = hasTasks && timeline && !isClosed ? tasks.percent - timeline.elapsedPercent : null
  const overdueProject = Boolean(timeline && !isClosed && timeline.daysLeft < 0)

  const openColumns = summary.byStatus.filter((status) => !status.isDone)
  const fillFor = (status: ProjectSummary['byStatus'][number]) =>
    status.isDone ? 'bg-success' : STATUS_FILLS[openColumns.indexOf(status) % STATUS_FILLS.length]

  return (
    <div className="space-y-gutter">
      {/* Summary strip: one neutral card instead of four differently coloured tiles. */}
      <Card className="grid grid-cols-2 divide-border-base p-0 lg:grid-cols-4 lg:divide-x [&>*:nth-child(-n+2)]:border-b [&>*:nth-child(-n+2)]:border-border-base lg:[&>*]:border-b-0">
        <Metric
          label="Complete"
          icon={<CircleCheckBig size={20} />}
          value={`${tasks.percent}%`}
          hint={hasTasks ? `${tasks.completed} of ${tasks.total} tasks done` : 'No tasks yet'}
        />
        <Metric
          label="Open tasks"
          icon={<ListTodo size={20} />}
          value={tasks.open}
          hint={tasks.unassignedOpen ? `${tasks.unassignedOpen} unassigned` : `${tasks.dueNext7Days} due in the next 7 days`}
        />
        <Metric
          label="Overdue"
          icon={<AlertTriangle size={20} />}
          value={tasks.overdue}
          hint={tasks.overdue ? 'Past due date, not done' : 'Nothing overdue'}
          tone={tasks.overdue ? 'danger' : 'default'}
        />
        <Metric
          label="Team"
          icon={<Users size={20} />}
          value={summary.members.length}
          hint={`${tasks.completedLast7Days} task${tasks.completedLast7Days === 1 ? '' : 's'} done this week`}
        />
      </Card>

      {/* Two independent columns so a tall card never leaves a gap beside a short one. */}
      <div className="grid grid-cols-1 items-start gap-gutter lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-gutter lg:col-span-8">
          <Card>
            <CardHeader
              title="Progress"
              subtitle="Work done compared with time used."
              action={
                pace === null ? null : pace >= -10 ? (
                  <span className="whitespace-nowrap rounded-full bg-success/10 px-2.5 py-1 text-xs font-semibold text-success-text">
                    {pace > 10 ? 'Ahead of schedule' : 'On pace'}
                  </span>
                ) : (
                  <span className="whitespace-nowrap rounded-full bg-danger/10 px-2.5 py-1 text-xs font-semibold text-danger-text">
                    Behind by {-pace}%
                  </span>
                )
              }
            />

            {!hasTasks ? (
              <div className="flex flex-col items-center gap-3 rounded-control border border-dashed border-border-base px-6 py-10 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <ClipboardList size={22} />
                </span>
                <div>
                  <p className="text-body-semibold text-on-surface">No tasks in this project yet</p>
                  <p className="mt-1 max-w-sm text-sm text-on-surface-variant">
                    Progress, workload and deadlines will show up here once the project has tasks.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="space-y-4">
                  <ProgressBar percent={tasks.percent} label={`Tasks done — ${tasks.completed} of ${tasks.total}`} />
                  {timeline ? (
                    <ProgressBar percent={timeline.elapsedPercent} label={`Time used — ${timeline.totalDays}-day plan`} />
                  ) : (
                    <p className="text-sm text-on-surface-variant">Add a start and end date to compare progress with the timeline.</p>
                  )}
                </div>

                <div>
                  <p className="mb-2 text-caption font-semibold uppercase tracking-wide text-on-surface-variant">Tasks by status</p>
                  <div className="flex h-3 w-full overflow-hidden rounded-full bg-surface-container-high" aria-hidden="true">
                    {summary.byStatus
                      .filter((status) => status.count > 0)
                      .map((status) => (
                        <span
                          key={status.name}
                          className={`h-full ${fillFor(status)}`}
                          style={{ width: `${(status.count / tasks.total) * 100}%` }}
                        />
                      ))}
                  </div>
                  <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    {summary.byStatus.map((status) => (
                      <li key={status.name} className="flex items-center gap-1.5 text-on-surface-variant">
                        <span className={`h-2.5 w-2.5 rounded-full ${fillFor(status)}`} aria-hidden="true" />
                        {status.name}
                        <span className="font-semibold text-on-surface">{status.count}</span>
                        {status.isDone && <CheckCircle2 size={13} className="text-success-text" aria-label="Done column" />}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="mb-2 text-caption font-semibold uppercase tracking-wide text-on-surface-variant">By priority</p>
                  <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {(['URGENT', 'HIGH', 'MEDIUM', 'LOW'] as const).map((priority) => (
                      <li key={priority} className="flex items-center justify-between rounded-control bg-surface-container-low px-3 py-2 text-sm">
                        <span className="flex items-center gap-1.5 text-on-surface-variant">
                          <span className={`h-2 w-2 rounded-full ${PRIORITY_DOTS[priority]}`} aria-hidden="true" />
                          {priority.charAt(0) + priority.slice(1).toLowerCase()}
                        </span>
                        <span className="font-semibold text-on-surface">{summary.byPriority[priority]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </Card>

          <Card className="p-0">
            <div className="px-5 pt-5">
              <CardHeader
                title="Team"
                subtitle="Tasks assigned to each member and how many are done."
                action={
                  <button
                    type="button"
                    onClick={() => onOpenTab('Members')}
                    className="flex shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:underline"
                  >
                    <Users size={14} />
                    Manage
                  </button>
                }
              />
            </div>
            {summary.members.length === 0 ? (
              <div className="flex flex-col items-center gap-2 px-5 pb-6 text-center">
                <p className="text-sm text-on-surface-variant">No one has been added to this project yet.</p>
                <button
                  type="button"
                  onClick={() => onOpenTab('Members')}
                  className="flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <Plus size={14} />
                  Add members
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-border-base border-t border-border-base">
                {summary.members.map((member) => {
                  const name = personName(member.employee)
                  const percent = member.assigned ? Math.round((member.completed / member.assigned) * 100) : 0
                  return (
                    <li key={member.employee.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3 sm:flex-nowrap">
                      <div className="flex min-w-0 flex-1 items-center gap-3">
                        <Avatar name={name} src={employeePhotoSrc(member.employee.id, member.employee.profilePhotoUrl)} seed={seedFor(member.employee.id)} size="sm" />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-on-surface">{name}</p>
                          <p className="truncate text-xs text-on-surface-variant">
                            {ROLE_LABEL[member.role] ?? member.role}
                            {member.employee.designation ? ` · ${member.employee.designation.name}` : ''}
                          </p>
                        </div>
                      </div>
                      <div className="w-full sm:w-48">
                        {member.assigned === 0 ? (
                          <p className="text-xs text-on-surface-variant sm:text-right">No tasks assigned</p>
                        ) : (
                          <div className="flex items-center gap-2">
                            <div className="flex-1">
                              <ProgressBar percent={percent} />
                            </div>
                            <span className="w-10 text-right text-xs font-semibold text-on-surface">
                              {member.completed}/{member.assigned}
                            </span>
                          </div>
                        )}
                      </div>
                      {member.overdue > 0 && (
                        <span className="whitespace-nowrap rounded-full bg-danger/10 px-2 py-0.5 text-xs font-semibold text-danger-text">
                          {member.overdue} overdue
                        </span>
                      )}
                    </li>
                  )
                })}
              </ul>
            )}
          </Card>
        </div>

        <div className="flex min-w-0 flex-col gap-gutter lg:col-span-4">
          <Card>
            <CardHeader title="Timeline" />
            {overdueProject && timeline && (
              <p className="mb-3 flex items-center gap-2 rounded-control bg-danger/10 px-3 py-2 text-sm font-semibold text-danger-text">
                <CalendarClock size={16} className="shrink-0" />
                Deadline passed {-timeline.daysLeft} day{timeline.daysLeft === -1 ? '' : 's'} ago
              </p>
            )}
            <dl className="divide-y divide-border-base">
              <DetailRow label="Start">{formatDate(project.startDate)}</DetailRow>
              <DetailRow label="Deadline">
                {formatDate(project.endDate)}
                {timeline && !isClosed && timeline.daysLeft >= 0 && (
                  <span className="block text-xs font-normal text-on-surface-variant">
                    {timeline.daysLeft === 0 ? 'Due today' : `${timeline.daysLeft} day${timeline.daysLeft === 1 ? '' : 's'} left`}
                  </span>
                )}
              </DetailRow>
              <DetailRow label="Last task done">{formatDate(summary.lastCompletedAt)}</DetailRow>
              <DetailRow label="Last updated">{formatDate(summary.updatedAt)}</DetailRow>
            </dl>
          </Card>

          <Card>
            <CardHeader title="About" />
            {project.description ? (
              <p className="whitespace-pre-wrap text-sm text-on-surface">{project.description}</p>
            ) : (
              <p className="text-sm text-on-surface-variant">No description added.</p>
            )}
            <dl className="mt-3 divide-y divide-border-base border-t border-border-base">
              <DetailRow label="Status">
                <span className="inline-flex justify-end">
                  <ProjectStatusDot status={project.status} showLabel />
                </span>
              </DetailRow>
              <DetailRow label="Priority">
                <span className="inline-flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${PRIORITY_DOTS[project.priority as keyof typeof PRIORITY_DOTS] ?? 'bg-outline'}`} aria-hidden="true" />
                  {formatEnum(project.priority)}
                </span>
              </DetailRow>
              <DetailRow label="Owner">
                {project.owner ? (
                  <span className="inline-flex items-center gap-2">
                    <Avatar name={personName(project.owner)} src={employeePhotoSrc(project.owner.id, project.owner.profilePhotoUrl)} seed={seedFor(project.owner.id)} size="sm" className="h-6 w-6 text-[11px]" />
                    {personName(project.owner)}
                  </span>
                ) : (
                  'Unassigned'
                )}
              </DetailRow>
              <DetailRow label="Created">
                {formatDate(summary.createdAt)}
                {summary.createdBy && (
                  <span className="block text-xs font-normal text-on-surface-variant">
                    by {summary.createdBy.name || summary.createdBy.email}
                  </span>
                )}
              </DetailRow>
            </dl>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default ProjectOverviewTab
