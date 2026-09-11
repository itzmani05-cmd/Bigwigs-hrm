import ProjectStatusDot from './ProjectStatusDot'
import { Card, CardHeader } from '../ui/Card'
import ProgressBar from '../ui/ProgressBar'
import type { Project } from '../../types/api'

const ownerName = (owner: Project['owner']) =>
  owner ? owner.displayName || [owner.firstName, owner.lastName].filter(Boolean).join(' ') : 'Unassigned'

const ProjectOverviewTab = ({ project }: { project: Project }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <p className="text-label-caps uppercase text-on-surface-variant">Members</p>
          <p className="mt-1 text-section-heading text-on-surface">{project._count.members}</p>
        </Card>
        <Card>
          <p className="text-label-caps uppercase text-on-surface-variant">Boards</p>
          <p className="mt-1 text-section-heading text-on-surface">{project._count.boards}</p>
        </Card>
        <Card>
          <p className="text-label-caps uppercase text-on-surface-variant">Tasks</p>
          <p className="mt-1 text-section-heading text-on-surface">{project._count.tasks}</p>
        </Card>
      </div>

      <Card>
        <CardHeader title="Project details" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="text-label-caps uppercase text-on-surface-variant">Status</p>
            <div className="mt-1">
              <ProjectStatusDot status={project.status} />
            </div>
          </div>
          <div>
            <p className="text-label-caps uppercase text-on-surface-variant">Owner</p>
            <p className="mt-1 text-sm text-on-surface">{ownerName(project.owner)}</p>
          </div>
          <div>
            <p className="text-label-caps uppercase text-on-surface-variant">Timeline</p>
            <p className="mt-1 text-sm text-on-surface">
              {project.startDate ? new Date(project.startDate).toLocaleDateString() : '—'}
              {' → '}
              {project.endDate ? new Date(project.endDate).toLocaleDateString() : '—'}
            </p>
          </div>
        </div>
        {project.description && (
          <p className="mt-4 text-sm text-on-surface-variant">{project.description}</p>
        )}
      </Card>

      {project.taskProgress && (
        <Card>
          <CardHeader title="Task completion" />
          <ProgressBar
            percent={project.taskProgress.percent}
            label={`${project.taskProgress.completed} of ${project.taskProgress.total} tasks done`}
          />
        </Card>
      )}
    </div>
  )
}

export default ProjectOverviewTab
