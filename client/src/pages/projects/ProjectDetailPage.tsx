import { useQuery } from '@tanstack/react-query'
import {
  LayoutList,
  ListChecks,
  MessagesSquare,
  Pencil,
  Sheet,
  Users,
} from 'lucide-react'
import { Suspense, useState, type ReactNode } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import MobileProjectSwitcher from '../../components/projects/MobileProjectSwitcher'
import RequirePermission from '../../components/layout/RequirePermission'
import { ErrorState } from '../../components/ui/States'
import { CardSkeleton, DetailPageSkeleton } from '../../components/ui/Skeleton'
import Tabs from '../../components/ui/Tabs'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage } from '../../lib/api'
import { projectLogoColor } from '../../lib/projectColor'
import type { Project } from '../../types/api'
import { lazyPage } from '../../lib/lazyPage'

// Only the open tab (and the edit modal) is downloaded.
const EditProjectModal = lazyPage(() => import('../../components/projects/EditProjectModal'))
const ProjectChatTab = lazyPage(() => import('../../components/projects/ProjectChatTab'))
const ProjectMembersTab = lazyPage(() => import('../../components/projects/ProjectMembersTab'))
const ProjectOverviewTab = lazyPage(() => import('../../components/projects/ProjectOverviewTab'))
const ProjectSheetTab = lazyPage(() => import('../../components/projects/ProjectSheetTab'))
const ProjectTasksTab = lazyPage(() => import('../../components/projects/ProjectTasksTab'))

const TABS = ['Overview', 'Tasks', 'Sheet', 'Chat', 'Members'] as const
type Tab = (typeof TABS)[number]

const TAB_ICONS: Record<Tab, ReactNode> = {
  Overview: <LayoutList size={16} />,
  Tasks: <ListChecks size={16} />,
  Sheet: <Sheet size={16} />,
  Chat: <MessagesSquare size={16} />,
  Members: <Users size={16} />,
}

const ProjectDetailContent = ({ projectId }: { projectId: string }) => {
  const { hasPermission } = useAuth()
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

  const {
    data: project,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['project', projectId],
    queryFn: async () => (await api.get<Project>(`/projects/${projectId}`)).data,
  })


  if (isLoading) return <DetailPageSkeleton tiles={4} label="Loading project" />
  if (error || !project) return <ErrorState message={getApiErrorMessage(error, 'Could not load this project.')} />

  return (
    <div className="space-y-3">
      <MobileProjectSwitcher projectId={projectId} />
      <div className="py-1">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-surface text-base font-bold ${projectLogoColor(project.id)}`}
            >
              {project.name.charAt(0).toUpperCase()}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h1 className="truncate text-page-title text-on-surface">{project.name}</h1>
              </div>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {hasPermission('projects:update') && (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="flex items-center gap-1.5 rounded-control bg-primary px-4 py-1.5 text-sm font-semibold text-on-primary shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                <Pencil size={15} />
                Edit
              </button>
            )}
          </div>
        </div>      </div>

      {editing && (
        <Suspense fallback={null}>
          <EditProjectModal project={project} onClose={() => setEditing(false)} />
        </Suspense>
      )}

      <Tabs tabs={visibleTabs.map((item) => ({ id: item, label: item, icon: TAB_ICONS[item] }))} value={tab} onChange={setTab} />

      <Suspense fallback={<CardSkeleton lines={6} label="Loading tab" />}>
        {tab === 'Overview' && <ProjectOverviewTab project={project} onOpenTab={setTab} />}
        {tab === 'Tasks' && <ProjectTasksTab projectId={projectId} />}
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
