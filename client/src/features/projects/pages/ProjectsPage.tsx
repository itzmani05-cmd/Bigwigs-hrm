import { FolderKanban, Plus } from 'lucide-react'
import { Link, Navigate } from 'react-router-dom'
import RequirePermission from '@/features/layout/components/RequirePermission'
import { Card } from '@/shared/components/ui/Card'
import { DetailPageSkeleton } from '@/shared/components/ui/Skeleton'
import { ErrorState } from '@/shared/components/ui/States'
import { useAuth } from '@/shared/context/AuthContext'
import { getApiErrorMessage } from '@/shared/api/client'
import {
  loadFavoriteIds,
  loadWorkspaceSort,
  orderWorkspaceProjects,
  useWorkspaceProjects,
} from '@/features/projects/utils/workspaceProjects'

/**
 * There's no separate project list — the workspace panel is the list. Landing
 * on /projects opens the first project in workspace order (favourites first,
 * then the panel's sort), or offers to create one when there are none.
 */
const ProjectsHome = () => {
  const { hasPermission } = useAuth()
  const { data: projects, isLoading, error } = useWorkspaceProjects()

  if (isLoading) return <DetailPageSkeleton label="Opening your projects" />
  if (error) return <ErrorState message={getApiErrorMessage(error, 'Could not load projects.')} />

  const [first] = orderWorkspaceProjects(projects ?? [], loadFavoriteIds(), loadWorkspaceSort())
  if (first) return <Navigate to={`/projects/${first.id}`} replace />

  return (
    <Card className="flex flex-col items-center gap-3 px-6 py-16 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
        <FolderKanban size={26} />
      </span>
      <div>
        <h2 className="text-section-heading text-on-surface">No projects yet</h2>
        <p className="mt-1 max-w-sm text-sm text-on-surface-variant">
          {hasPermission('projects:create')
            ? 'Create a project to organise its team, tasks and chat.'
            : 'You’ll see projects here once you’re added to one.'}
        </p>
      </div>
      {hasPermission('projects:create') && (
        <Link
          to="/projects/new"
          className="mt-2 flex items-center gap-1.5 rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
        >
          <Plus size={16} />
          New Project
        </Link>
      )}
    </Card>
  )
}

const ProjectsPage = () => (
  <RequirePermission permission="projects:read">
    <ProjectsHome />
  </RequirePermission>
)

export default ProjectsPage
