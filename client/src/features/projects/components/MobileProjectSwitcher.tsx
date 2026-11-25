import { useNavigate } from 'react-router-dom'
import {
  loadFavoriteIds,
  loadWorkspaceSort,
  orderWorkspaceProjects,
  useWorkspaceProjects,
} from '@/features/projects/utils/workspaceProjects'

/**
 * The workspace panel (the project list) is hidden on small screens, so phones
 * get this dropdown to jump between projects instead.
 */
const MobileProjectSwitcher = ({ projectId }: { projectId: string }) => {
  const navigate = useNavigate()
  const { data: projects } = useWorkspaceProjects()
  const ordered = orderWorkspaceProjects(projects ?? [], loadFavoriteIds(), loadWorkspaceSort())
  if (ordered.length < 2) return null

  return (
    <label className="block md:hidden">
      <span className="sr-only">Switch project</span>
      <select
        value={projectId}
        onChange={(event) => navigate(`/projects/${event.target.value}`)}
        className="w-full rounded-control border border-border-base bg-surface-container-lowest px-3 py-2 text-sm font-semibold text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      >
        {ordered.map((project) => (
          <option key={project.id} value={project.id}>
            {project.name}
          </option>
        ))}
      </select>
    </label>
  )
}

export default MobileProjectSwitcher
