import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { CalendarDays, ChevronRight, Flag, Pencil, Trash2, UserRound } from 'lucide-react'
import { Suspense, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import MobileProjectSwitcher from '../../components/projects/MobileProjectSwitcher'
import ProjectStatusDot from '../../components/projects/ProjectStatusDot'
import RequirePermission from '../../components/layout/RequirePermission'
import { ErrorState } from '../../components/ui/States'
import { CardSkeleton, DetailPageSkeleton } from '../../components/ui/Skeleton'
import Tabs from '../../components/ui/Tabs'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import { formatDate, formatEnum } from '../../lib/format'
import { projectLogoColor } from '../../lib/projectColor'
import type { Project } from '../../types/api'
import { useConfirm } from '../../context/confirmContext'
import { lazyPage } from '../../lib/lazyPage'

// Only the open tab (and the edit modal) is downloaded.
const EditProjectModal = lazyPage(() => import('../../components/projects/EditProjectModal'))
const ProjectChatTab = lazyPage(() => import('../../components/projects/ProjectChatTab'))
const ProjectMembersTab = lazyPage(() => import('../../components/projects/ProjectMembersTab'))
const ProjectOverviewTab = lazyPage(() => import('../../components/projects/ProjectOverviewTab'))
const ProjectTasksTab = lazyPage(() => import('../../components/projects/ProjectTasksTab'))

const TABS = ['Overview', 'Tasks', 'Chat', 'Members'] as const
type Tab = (typeof TABS)[number]

const PRIORITY_TEXT: Record<string, string> = {
  URGENT: 'text-danger-text',
  HIGH: 'text-warning-text',
  MEDIUM: 'text-info-text',
  LOW: 'text-on-surface-variant',
}

const ProjectDetailContent = ({ projectId }: { projectId: string }) => {
  const { hasPermission } = useAuth()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const confirm = useConfirm()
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

  const { data: project, isLoading, error } = useQuery({
    queryKey: ['project', projectId],
    queryFn: async () => (await api.get<Project>(`/projects/${projectId}`)).data,
  })

  const deleteMutation = useMutation({
    mutationFn: async () => api.delete(`/projects/${projectId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      navigate('/projects')
      toast.success('Project deleted')
    },
    onError: (error) => toastApiError(error, 'Could not delete project.'),
  })

  if (isLoading) return <DetailPageSkeleton tiles={4} label="Loading project" />
  if (error || !project) return <ErrorState message={getApiErrorMessage(error, 'Could not load this project.')} />

  return (
    <div className="space-y-6">
      <MobileProjectSwitcher projectId={projectId} />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          <span
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-surface text-lg font-bold ${projectLogoColor(project.id)}`}
          >
            {project.name.charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0">
            <nav className="mb-0.5 flex items-center gap-1 text-caption text-on-surface-variant">
              <span>Projects</span>
              <ChevronRight size={12} />
              <span className="font-mono">{project.projectCode}</span>
            </nav>
            <h1 className="truncate text-page-title text-on-surface">{project.name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-on-surface-variant">
              <ProjectStatusDot status={project.status} showLabel />
              <span className="flex items-center gap-1.5">
                <Flag size={14} className={PRIORITY_TEXT[project.priority] ?? 'text-on-surface-variant'} />
                {formatEnum(project.priority)} priority
              </span>
              {project.owner && (
                <span className="flex items-center gap-1.5">
                  <UserRound size={14} />
                  {project.owner.displayName || [project.owner.firstName, project.owner.lastName].filter(Boolean).join(' ')}
                </span>
              )}
              {(project.startDate || project.endDate) && (
                <span className="flex items-center gap-1.5">
                  <CalendarDays size={14} />
                  {formatDate(project.startDate, 'No start')} – {formatDate(project.endDate, 'No deadline')}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {hasPermission('projects:update') && (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="flex items-center gap-1.5 rounded-control border border-border-base bg-surface-container-lowest px-3 py-2 text-sm font-semibold text-on-surface transition hover:bg-surface-container-low"
            >
              <Pencil size={15} />
              Edit
            </button>
          )}
          {hasPermission('projects:delete') && (
            <button
              type="button"
              onClick={async () => {
                if (await confirm({ title: `Delete "${project.name}"?`, message: 'This permanently removes the project with its tasks, chat and all related data.', confirmLabel: 'Delete' })) {
                  deleteMutation.mutate()
                }
              }}
              disabled={deleteMutation.isPending}
              title="Delete project"
              aria-label="Delete project"
              className="rounded-surface border border-border-base bg-surface-container-lowest p-2 text-on-surface-variant transition hover:border-danger/40 hover:bg-danger/10 hover:text-danger-text disabled:opacity-60"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      </div>

      {editing && (
        <Suspense fallback={null}>
          <EditProjectModal project={project} onClose={() => setEditing(false)} />
        </Suspense>
      )}

      <Tabs tabs={visibleTabs.map((item) => ({ id: item, label: item }))} value={tab} onChange={setTab} />

      <Suspense fallback={<CardSkeleton lines={6} label="Loading tab" />}>
        {tab === 'Overview' && <ProjectOverviewTab project={project} onOpenTab={setTab} />}
        {tab === 'Tasks' && <ProjectTasksTab projectId={projectId} />}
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
