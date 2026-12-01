import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Archive, ArchiveRestore, ExternalLink, Pencil, Search, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import ProjectStatusDot from '@/features/projects/components/ProjectStatusDot'
import Modal from '@/shared/components/ui/Modal'
import { useConfirm } from '@/shared/context/confirmContext'
import { api, toastApiError } from '@/shared/api/client'
import { formatEnum } from '@/shared/utils/format'
import { projectLogoColor } from '@/features/projects/utils/projectColor'
import { useWorkspaceProjects } from '@/features/projects/utils/workspaceProjects'
import type { Project } from '@/shared/types/api'

type View = 'active' | 'archived'

const iconButton =
  'flex h-8 w-8 items-center justify-center rounded-control text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:opacity-50'

interface ManageWorkspaceModalProps {
  canEdit: boolean
  canDelete: boolean
  onEdit: (project: Project) => void
  onClose: () => void
}

/** All projects in one place: search, open, edit, archive or restore, delete. */
const ManageWorkspaceModal = ({ canEdit, canDelete, onEdit, onClose }: ManageWorkspaceModalProps) => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const { data: projects = [], isLoading } = useWorkspaceProjects()
  const [view, setView] = useState<View>('active')
  const [search, setSearch] = useState('')

  const archivedCount = projects.filter((project) => project.isArchived).length
  const activeCount = projects.length - archivedCount
  const term = search.trim().toLowerCase()
  const visible = projects
    .filter((project) => project.isArchived === (view === 'archived'))
    .filter(
      (project) =>
        !term || project.name.toLowerCase().includes(term) || project.projectCode.toLowerCase().includes(term),
    )
    .sort((a, b) => a.name.localeCompare(b.name))

  const archiveMutation = useMutation({
    mutationFn: async ({ id, isArchived }: { id: string; isArchived: boolean }) =>
      (await api.patch(`/projects/${id}`, { isArchived })).data,
    onSuccess: (_data, { isArchived }) => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      toast.success(isArchived ? 'Project archived' : 'Project restored')
    },
    onError: (error) => toastApiError(error, 'Could not update the project.'),
  })

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => api.delete(`/projects/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      toast.success('Project deleted')
    },
    onError: (error) => toastApiError(error, 'Could not delete project.'),
  })

  const tabClass = (active: boolean) =>
    `-mb-px border-b-2 px-3 py-2 text-sm font-semibold transition-colors ${
      active ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-on-surface'
    }`

  return (
    <Modal
      title="Manage workspace"
      subtitle="Open, edit, archive or delete your projects."
      onClose={onClose}
      widthClassName="max-w-2xl"
    >
      <div className="flex min-h-0 flex-col">
        <div className="px-5 pt-4">
          <div className="relative">
            <Search
              size={14}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
            />
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name or code"
              aria-label="Search projects"
              className="w-full rounded-control border border-border-base bg-surface-container-lowest py-2 pl-8 pr-3 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        <div role="tablist" className="ui-tabbar mt-3 flex gap-1 border-b border-border-base px-5">
          <button
            type="button"
            role="tab"
            aria-selected={view === 'active'}
            onClick={() => setView('active')}
            className={`ui-tabbar-tab ${tabClass(view === 'active')}`}
          >
            Active ({activeCount})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'archived'}
            onClick={() => setView('archived')}
            className={`ui-tabbar-tab ${tabClass(view === 'archived')}`}
          >
            Archived ({archivedCount})
          </button>
        </div>

        <ul className="min-h-[12rem] divide-y divide-border-base overflow-y-auto">
          {isLoading ? (
            <li className="px-5 py-8 text-center text-sm text-on-surface-variant">Loading projects...</li>
          ) : visible.length === 0 ? (
            <li className="px-5 py-8 text-center text-sm text-on-surface-variant">
              {term
                ? `No projects match "${search}".`
                : view === 'archived'
                  ? 'No archived projects.'
                  : 'No projects yet.'}
            </li>
          ) : (
            visible.map((project) => (
              <li key={project.id} className="flex items-center gap-3 px-5 py-3">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-surface text-sm font-bold ${projectLogoColor(project.id)}`}
                >
                  {project.name.charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-on-surface">{project.name}</p>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-xs text-on-surface-variant">
                    <span className="font-mono">{project.projectCode}</span>
                    <ProjectStatusDot
                      status={project.status}
                      showLabel
                      className="!text-xs !font-medium !text-on-surface-variant"
                    />
                    <span>{formatEnum(project.priority)} priority</span>
                    <span>
                      {project._count.members} member{project._count.members === 1 ? '' : 's'}
                    </span>
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-0.5">
                  {!project.isArchived && (
                    <button
                      type="button"
                      title="Open project"
                      aria-label={`Open ${project.name}`}
                      className={iconButton}
                      onClick={() => {
                        navigate(`/projects/${project.id}`)
                        onClose()
                      }}
                    >
                      <ExternalLink size={16} />
                    </button>
                  )}
                  {canEdit && !project.isArchived && (
                    <button
                      type="button"
                      title="Edit project"
                      aria-label={`Edit ${project.name}`}
                      className={iconButton}
                      onClick={() => {
                        onEdit(project)
                        onClose()
                      }}
                    >
                      <Pencil size={16} />
                    </button>
                  )}
                  {canEdit && (
                    <button
                      type="button"
                      title={project.isArchived ? 'Restore project' : 'Archive project'}
                      aria-label={`${project.isArchived ? 'Restore' : 'Archive'} ${project.name}`}
                      className={iconButton}
                      disabled={archiveMutation.isPending}
                      onClick={async () => {
                        if (project.isArchived) {
                          archiveMutation.mutate({ id: project.id, isArchived: false })
                        } else if (
                          await confirm({
                            title: `Archive "${project.name}"?`,
                            message: 'It will be hidden from the workspace panel until restored.',
                            confirmLabel: 'Archive',
                            tone: 'primary',
                          })
                        ) {
                          archiveMutation.mutate({ id: project.id, isArchived: true })
                        }
                      }}
                    >
                      {project.isArchived ? <ArchiveRestore size={16} /> : <Archive size={16} />}
                    </button>
                  )}
                  {canDelete && (
                    <button
                      type="button"
                      title="Delete project"
                      aria-label={`Delete ${project.name}`}
                      className={`${iconButton} hover:!bg-danger/10 hover:!text-danger-text`}
                      disabled={deleteMutation.isPending}
                      onClick={async () => {
                        if (
                          await confirm({
                            title: `Delete "${project.name}"?`,
                            message: 'This permanently removes the project with its tasks, chat and all related data.',
                            confirmLabel: 'Delete',
                          })
                        ) {
                          deleteMutation.mutate(project.id)
                        }
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </Modal>
  )
}

export default ManageWorkspaceModal
