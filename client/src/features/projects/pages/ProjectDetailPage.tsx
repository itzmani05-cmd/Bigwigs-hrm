import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Pause, Pencil, Plus } from 'lucide-react'
import { Suspense, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import MobileProjectSwitcher from '@/features/projects/components/MobileProjectSwitcher'
import RequirePermission from '@/features/layout/components/RequirePermission'
import Avatar from '@/shared/components/ui/Avatar'
import { ErrorState } from '@/shared/components/ui/States'
import { CardSkeleton, DetailPageSkeleton } from '@/shared/components/ui/Skeleton'
import { useChatUnread } from '@/features/chat/hooks/useChatUnread'
import { useAuth } from '@/shared/context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import { formatDate, formatEnum } from '@/shared/utils/format'
import { projectLogoColor } from '@/features/projects/utils/projectColor'
import type { Project, ProjectSummary } from '@/shared/types/api'
import { lazyPage } from '@/shared/utils/lazyPage'

// Only the open tab (and the edit modal) is downloaded.
const EditProjectModal = lazyPage(() => import('@/features/projects/components/EditProjectModal'))
const ProjectChatTab = lazyPage(() => import('@/features/projects/components/ProjectChatTab'))
const ProjectMembersTab = lazyPage(() => import('@/features/projects/components/ProjectMembersTab'))
const ProjectOverviewTab = lazyPage(() => import('@/features/projects/components/ProjectOverviewTab'))
const ProjectSheetTab = lazyPage(() => import('@/features/projects/components/ProjectSheetTab'))
const ProjectTasksTab = lazyPage(() => import('@/features/projects/components/ProjectTasksTab'))

const TABS = ['Overview', 'Tasks', 'Sheet', 'Chat', 'Members'] as const
type Tab = (typeof TABS)[number]

const STATUS_PILL: Record<string, { dot: string; className: string }> = {
  ACTIVE: { dot: 'bg-success', className: 'bg-success/10 text-success-text' },
  PLANNING: { dot: 'bg-outline', className: 'bg-surface-container text-on-surface-variant' },
  ON_HOLD: { dot: 'bg-warning-dot', className: 'bg-warning/10 text-warning-text' },
  COMPLETED: { dot: 'bg-accent', className: 'bg-sidebar-active text-sidebar-accent' },
  CANCELLED: { dot: 'bg-danger', className: 'bg-danger/10 text-danger-text' },
}

const personName = (person: { firstName: string; lastName: string | null; displayName: string | null }) =>
  person.displayName || [person.firstName, person.lastName].filter(Boolean).join(' ')

/** Stable avatar colour per person, not per row position. */
const seedFor = (id: string) => [...id].reduce((sum, char) => sum + char.charCodeAt(0), 0)

const pill = 'whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold'
const MAX_AVATARS = 4

const ProjectDetailContent = ({ projectId }: { projectId: string }) => {
  const { hasPermission } = useAuth()
  const queryClient = useQueryClient()
  const chatUnread = useChatUnread()
  // Tab lives in the URL (?tab=chat) so the workspace panel can open a project straight on its chat.
  const [params, setParams] = useSearchParams()
  const visibleTabs = TABS.filter(
    (item) => (item !== 'Chat' || hasPermission('chat:read')) && (item !== 'Tasks' || hasPermission('tasks:read')),
  )
  // Tasks is the landing tab; users without task access fall back to Overview.
  const defaultTab: Tab = visibleTabs.includes('Tasks') ? 'Tasks' : 'Overview'
  const tab: Tab = visibleTabs.find((item) => item.toLowerCase() === params.get('tab')) ?? defaultTab
  const setTab = (next: Tab) => setParams(next === defaultTab ? {} : { tab: next.toLowerCase() }, { replace: true })
  const [editing, setEditing] = useState(false)
  const [newTaskRequested, setNewTaskRequested] = useState(false)

  const {
    data: project,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['project', projectId],
    queryFn: async () => (await api.get<Project>(`/projects/${projectId}`)).data,
  })

  // Shared with the Overview tab (same key): task and member counts for the tab labels, and who is on the team.
  const { data: summary } = useQuery({
    queryKey: ['project', projectId, 'summary'],
    queryFn: async () => (await api.get<ProjectSummary>(`/projects/${projectId}/summary`)).data,
  })

  const resume = useMutation({
    mutationFn: async () => (await api.patch<Project>(`/projects/${projectId}`, { status: 'ACTIVE' })).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['project', projectId] })
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      toast.success('Project resumed')
    },
    onError: (err) => toastApiError(err, 'Could not resume the project.'),
  })

  if (isLoading) return <DetailPageSkeleton tiles={4} label="Loading project" />
  if (error || !project) return <ErrorState message={getApiErrorMessage(error, 'Could not load this project.')} />

  const status = STATUS_PILL[project.status] ?? STATUS_PILL.PLANNING
  const members = summary?.members ?? []
  const unreadChat = chatUnread.byProject.get(project.id) ?? 0
  const canUpdate = hasPermission('projects:update')
  const canAddTask = hasPermission('tasks:create')
  const daysLeft = project.endDate ? Math.ceil((new Date(project.endDate).getTime() - Date.now()) / 86_400_000) : null
  const counts: Partial<Record<Tab, number>> = {
    Tasks: summary?.tasks.total ?? project._count.tasks,
    Members: summary ? summary.members.length : project._count.members,
  }

  return (
    <div className="profile-soft space-y-5">
      <MobileProjectSwitcher projectId={projectId} />

      <header className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          <span
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-[16px] text-xl font-semibold ${projectLogoColor(project.id)}`}
            aria-hidden="true"
          >
            {project.name
              .split(/\s+/)
              .map((word) => word.charAt(0))
              .slice(0, 2)
              .join('')
              .toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
              {[project.projectCode, project.client?.name].filter(Boolean).join(' · ')}
            </p>
            <h1 className="mt-1 truncate text-[28px] font-medium leading-[1.1] tracking-[-0.025em] text-on-surface sm:text-[36px]">
              {project.name}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className={`${pill} flex items-center gap-1.5 ${status.className}`}>
                <span className={`h-2 w-2 rounded-full ${status.dot}`} aria-hidden="true" />
                {formatEnum(project.status)}
              </span>
              <span className={`${pill} bg-sidebar-active text-sidebar-accent`}>
                {formatEnum(project.priority)} priority
              </span>
              {project.endDate && (
                <span className={`${pill} bg-surface-container text-on-surface-variant`}>
                  Due {formatDate(project.endDate)}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          {members.length > 0 && (
            <div className="mr-1 flex items-center" aria-label={`${members.length} team members`}>
              {members.slice(0, MAX_AVATARS).map((member) => (
                <Avatar
                  key={member.employee.id}
                  name={personName(member.employee)}
                  src={employeePhotoSrc(member.employee.id, member.employee.profilePhotoUrl)}
                  seed={seedFor(member.employee.id)}
                  size="xs"
                  className="-ml-2 border-2 border-surface-container-lowest first:ml-0"
                />
              ))}
              {members.length > MAX_AVATARS && (
                <span className="-ml-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-surface-container-lowest bg-surface-container text-[11px] font-semibold text-on-surface-variant">
                  +{members.length - MAX_AVATARS}
                </span>
              )}
            </div>
          )}
          {canUpdate && (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="flex h-10 items-center gap-2 rounded-full border border-border-base bg-header px-4 text-sm font-semibold text-on-surface transition-colors hover:bg-page"
            >
              <Pencil size={15} strokeWidth={1.8} />
              Edit
            </button>
          )}
          {canAddTask && visibleTabs.includes('Tasks') && (
            <button
              type="button"
              onClick={() => {
                setTab('Tasks')
                setNewTaskRequested(true)
              }}
              className="flex h-10 items-center gap-2 rounded-full bg-accent px-[18px] text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-sidebar-active"
            >
              <Plus size={16} strokeWidth={2.2} />
              Add task
            </button>
          )}
        </div>
      </header>

      {project.status === 'ON_HOLD' && (
        <div className="flex flex-wrap items-center gap-4 rounded-[16px] border border-warning-dot/30 bg-warning/10 px-5 py-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-warning/15 text-warning-text">
            <Pause size={18} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-on-surface">This project is on hold</p>
            <p className="text-[13px] text-on-surface-variant">
              {summary?.lastCompletedAt
                ? `No task completed since ${formatDate(summary.lastCompletedAt)}`
                : 'No task has been completed yet'}
              {daysLeft !== null &&
                (daysLeft >= 0
                  ? ` · deadline in ${daysLeft} ${daysLeft === 1 ? 'day' : 'days'}`
                  : ` · deadline passed ${-daysLeft} ${daysLeft === -1 ? 'day' : 'days'} ago`)}
            </p>
          </div>
          {canUpdate && (
            <button
              type="button"
              onClick={() => resume.mutate()}
              disabled={resume.isPending}
              className="h-10 rounded-full border border-border-base bg-header px-4 text-sm font-semibold text-on-surface transition-colors hover:bg-page disabled:opacity-60"
            >
              {resume.isPending ? 'Resuming…' : 'Resume project'}
            </button>
          )}
        </div>
      )}

      {editing && (
        <Suspense fallback={null}>
          <EditProjectModal project={project} onClose={() => setEditing(false)} />
        </Suspense>
      )}

      <div role="tablist" className="inline-flex max-w-full flex-wrap gap-1 rounded-[14px] bg-page p-1">
        {visibleTabs.map((item) => {
          const active = tab === item
          const count = item === 'Chat' ? unreadChat : counts[item]
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item)}
              className={`flex h-9 items-center gap-2 whitespace-nowrap rounded-[10px] px-4 text-sm font-semibold transition-colors duration-150 ${
                active
                  ? 'bg-surface-container-lowest text-on-surface shadow-[0_1px_2px_rgba(20,22,26,0.06)]'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {item}
              {count !== undefined && count > 0 && (
                <span
                  className={`rounded-full px-1.5 py-px text-[11px] font-semibold tabular-nums ${
                    item === 'Chat' ? 'bg-danger/10 text-danger-text' : 'bg-surface-container text-on-surface-variant'
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          )
        })}
      </div>

      <Suspense fallback={<CardSkeleton lines={6} label="Loading tab" />}>
        {tab === 'Overview' && <ProjectOverviewTab project={project} onOpenTab={setTab} />}
        {tab === 'Tasks' && (
          <ProjectTasksTab
            projectId={projectId}
            startCreating={newTaskRequested}
            onCreatingStarted={() => setNewTaskRequested(false)}
          />
        )}
        {tab === 'Sheet' && <ProjectSheetTab key={projectId} projectId={projectId} />}
        {tab === 'Chat' && <ProjectChatTab key={project.id} project={project} />}
        {tab === 'Members' && <ProjectMembersTab projectId={projectId} />}
      </Suspense>
    </div>
  )
}

const ProjectDetailPage = () => {
  const { projectId } = useParams<{ projectId: string }>()
  if (!projectId) return null

  return (
    <RequirePermission permission="projects:read">
      <ProjectDetailContent projectId={projectId} />
    </RequirePermission>
  )
}

export default ProjectDetailPage
