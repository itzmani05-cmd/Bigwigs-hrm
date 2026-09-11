import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import EditProjectModal from '../../components/projects/EditProjectModal'
import ProjectStatusDot from '../../components/projects/ProjectStatusDot'
import ProjectBoardsTab from '../../components/projects/ProjectBoardsTab'
import ProjectMembersTab from '../../components/projects/ProjectMembersTab'
import ProjectOverviewTab from '../../components/projects/ProjectOverviewTab'
import RequirePermission from '../../components/layout/RequirePermission'
import { ErrorState, Spinner } from '../../components/ui/States'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { Project } from '../../types/api'

const TABS = ['Overview', 'Members', 'Boards'] as const
type Tab = (typeof TABS)[number]

const ProjectDetailContent = ({ projectId }: { projectId: string }) => {
  const { hasPermission } = useAuth()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [tab, setTab] = useState<Tab>('Overview')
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

  if (isLoading) return <Spinner label="Loading project..." />
  if (error || !project) return <ErrorState message={getApiErrorMessage(error, 'Could not load this project.')} />

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-page-title text-on-surface">{project.name}</h1>
            <ProjectStatusDot status={project.status} />
          </div>
          <p className="text-caption text-on-surface-variant">{project.projectCode}</p>
        </div>
        <div className="flex items-center gap-2">
          {hasPermission('projects:update') && (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="rounded-lg p-2 text-on-surface-variant transition hover:bg-surface-container-low hover:text-on-surface"
              aria-label="Edit project"
            >
              <Pencil size={16} />
            </button>
          )}
          {hasPermission('projects:delete') && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm(`Delete "${project.name}"? This removes all its boards, tasks and targets.`)) {
                  deleteMutation.mutate()
                }
              }}
              disabled={deleteMutation.isPending}
              className="rounded-lg p-2 text-on-surface-variant transition hover:bg-danger/10 hover:text-danger disabled:opacity-60"
              aria-label="Delete project"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      </div>

      {editing && <EditProjectModal project={project} onClose={() => setEditing(false)} />}

      <div className="flex gap-1 border-b border-border-base">
        {TABS.map((tabName) => (
          <button
            key={tabName}
            type="button"
            onClick={() => setTab(tabName)}
            className={`px-4 py-2 text-body-semibold transition-colors ${
              tab === tabName
                ? 'border-b-2 border-primary text-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {tabName}
          </button>
        ))}
      </div>

      {tab === 'Overview' && <ProjectOverviewTab project={project} />}
      {tab === 'Members' && <ProjectMembersTab projectId={projectId} />}
      {tab === 'Boards' && <ProjectBoardsTab projectId={projectId} />}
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
