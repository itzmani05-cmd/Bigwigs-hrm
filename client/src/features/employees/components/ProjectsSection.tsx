import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { differenceInCalendarDays } from 'date-fns'
import { Check, FolderKanban, Plus, Search } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { useAuth } from '@/shared/context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import { formatDate, formatEnum } from '@/shared/utils/format'
import type { PaginatedResult, Project } from '@/shared/types/api'
import ProjectStatusDot from '@/features/projects/components/ProjectStatusDot'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import { inputClass } from '@/shared/components/ui/formStyles'
import Modal from '@/shared/components/ui/Modal'
import { CardSkeleton } from '@/shared/components/ui/Skeleton'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'

const ROLES = ['OWNER', 'MANAGER', 'MEMBER', 'VIEWER'] as const
type Role = (typeof ROLES)[number]

const ROLE_HINT: Record<Role, string> = {
  OWNER: 'Full control of the project',
  MANAGER: 'Runs the project and its team',
  MEMBER: 'Works on tasks',
  VIEWER: 'Can follow along, read-only',
}

interface ProjectStint {
  id: string
  role: string
  joinedAt: string
  leftAt: string | null
  isActive: boolean
  project: {
    id: string
    name: string
    projectCode: string
    status: string
    priority: string
    isArchived: boolean
    startDate: string | null
    endDate: string | null
    client: { name: string } | null
  }
  tasks: { assigned: number; completed: number }
}

interface EmployeeProjects {
  summary: { total: number; active: number; past: number }
  items: ProjectStint[]
}

/** "3 mo", "12 days" … how long a stint lasted (or has lasted so far). */
const stintLength = (joinedAt: string, leftAt: string | null) => {
  const days = Math.max(0, differenceInCalendarDays(leftAt ? new Date(leftAt) : new Date(), new Date(joinedAt)))
  if (days < 1) return 'Less than a day'
  if (days < 31) return `${days} day${days === 1 ? '' : 's'}`
  const months = Math.floor(days / 30.4)
  if (months < 12) return `${months} mo`
  const years = Math.floor(months / 12)
  const rest = months % 12
  return rest ? `${years} yr ${rest} mo` : `${years} yr`
}

const AddToProjectModal = ({
  employeeId,
  activeProjectIds,
  onClose,
}: {
  employeeId: string
  activeProjectIds: Set<string>
  onClose: () => void
}) => {
  const queryClient = useQueryClient()
  const [search, setSearch] = useState('')
  const [projectId, setProjectId] = useState('')
  const [role, setRole] = useState<Role>('MEMBER')

  const { data, isLoading, isError } = useQuery({
    queryKey: ['projects', 'picker'],
    queryFn: async () => (await api.get<PaginatedResult<Project>>('/projects', { params: { limit: 200 } })).data.items,
  })

  const query = search.trim().toLowerCase()
  const candidates = (data ?? [])
    .filter((project) => !project.isArchived && !['COMPLETED', 'CANCELLED'].includes(project.status))
    .filter((project) => !activeProjectIds.has(project.id))
    .filter(
      (project) =>
        !query || project.name.toLowerCase().includes(query) || project.projectCode.toLowerCase().includes(query),
    )

  const addMutation = useMutation({
    mutationFn: async () => (await api.post(`/projects/${projectId}/members`, { employeeId, role })).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employee-projects', employeeId] })
      queryClient.invalidateQueries({ queryKey: ['project-members', projectId] })
      queryClient.invalidateQueries({ queryKey: ['project', projectId] })
      toast.success('Added to project')
      onClose()
    },
    onError: (err) => toastApiError(err, 'Could not add to project.'),
  })

  return (
    <Modal
      title="Add to project"
      subtitle="Pick a project and the role this employee will have on it."
      onClose={onClose}
    >
      <div className="flex flex-col gap-4">
        <label className="relative block">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
          />
          <input
            autoFocus
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by project name or code"
            aria-label="Search projects"
            className={`${inputClass} pl-9`}
          />
        </label>

        <div
          className="max-h-64 overflow-y-auto rounded-control border border-border-base"
          role="listbox"
          aria-label="Projects"
        >
          {isLoading ? (
            <p className="px-4 py-6 text-center text-sm text-on-surface-variant">Loading projects…</p>
          ) : candidates.length === 0 ? (
            <p className="px-4 py-6 text-center text-sm text-on-surface-variant">
              {isError
                ? 'Could not load projects. Please try again.'
                : query
                  ? `No project matches "${search}".`
                  : 'No open projects available to add this employee to.'}
            </p>
          ) : (
            <ul className="divide-y divide-border-base">
              {candidates.map((project) => {
                const selected = project.id === projectId
                return (
                  <li key={project.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => setProjectId(project.id)}
                      className={`flex w-full items-center gap-3 px-3 py-2.5 text-left transition ${
                        selected ? 'bg-primary/10' : 'hover:bg-surface-container-low'
                      }`}
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-on-surface">{project.name}</span>
                        <span className="block truncate text-xs text-on-surface-variant">{project.projectCode}</span>
                      </span>
                      <ProjectStatusDot status={project.status} showLabel />
                      {selected && <Check size={16} className="shrink-0 text-primary" />}
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <fieldset>
          <legend className="mb-2 text-xs font-semibold text-on-surface-variant">Role on this project</legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {ROLES.map((option) => (
              <label
                key={option}
                className={`flex cursor-pointer items-start gap-2.5 rounded-control border px-3 py-2.5 transition ${
                  role === option ? 'border-primary bg-primary/5' : 'border-border-base hover:bg-surface-container-low'
                }`}
              >
                <input
                  type="radio"
                  name="employee-project-role"
                  value={option}
                  checked={role === option}
                  onChange={() => setRole(option)}
                  className="mt-0.5 accent-primary"
                />
                <span>
                  <span className="block text-sm font-semibold text-on-surface">{formatEnum(option)}</span>
                  <span className="block text-xs text-on-surface-variant">{ROLE_HINT[option]}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="rounded-control px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!projectId || addMutation.isPending}
            onClick={() => addMutation.mutate()}
            className="flex items-center gap-1.5 rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus size={16} />
            {addMutation.isPending ? 'Adding...' : 'Add to project'}
          </button>
        </div>
      </div>
    </Modal>
  )
}

const StintRow = ({ stint }: { stint: ProjectStint }) => {
  const { project } = stint
  const { assigned, completed } = stint.tasks
  return (
    <li className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to={`/projects/${project.id}`}
            className="truncate text-sm font-semibold text-on-surface hover:text-primary hover:underline"
          >
            {project.name}
          </Link>
          <span className="text-caption rounded-control border border-border-base bg-surface-container-high px-2 py-0.5 text-on-surface-variant">
            {project.projectCode}
          </span>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
            {formatEnum(stint.role)}
          </span>
          {project.isArchived && (
            <span className="rounded-full bg-outline/10 px-2 py-0.5 text-xs font-semibold text-outline">Archived</span>
          )}
        </div>
        <p className="mt-1 text-xs text-on-surface-variant">
          {formatDate(stint.joinedAt)} → {stint.leftAt ? formatDate(stint.leftAt) : 'Present'} ·{' '}
          {stintLength(stint.joinedAt, stint.leftAt)}
          {project.client ? ` · ${project.client.name}` : ''}
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 text-xs text-on-surface-variant sm:justify-end">
        <ProjectStatusDot status={project.status} showLabel />
        <span>{assigned === 0 ? 'No tasks' : `${completed}/${assigned} task${assigned === 1 ? '' : 's'} done`}</span>
      </div>
    </li>
  )
}

/** Every project this employee has been on — current and past — plus a way to add them to another. */
const ProjectsSection = ({ employeeId }: { employeeId: string }) => {
  const { hasPermission } = useAuth()
  const [adding, setAdding] = useState(false)

  const { data, isLoading, error } = useQuery({
    queryKey: ['employee-projects', employeeId],
    queryFn: async () => (await api.get<EmployeeProjects>(`/employees/${employeeId}/projects`)).data,
  })

  if (isLoading) return <CardSkeleton label="Loading projects" />
  if (error) return <ErrorState message={getApiErrorMessage(error, 'Could not load project history.')} />
  if (!data) return null

  const current = data.items.filter((stint) => stint.isActive)
  const past = data.items.filter((stint) => !stint.isActive)
  const canAdd = hasPermission('project-members:manage')

  const addButton = canAdd ? (
    <button
      type="button"
      onClick={() => setAdding(true)}
      className="text-body-semibold flex shrink-0 items-center gap-2 rounded-control bg-primary px-4 py-2 text-on-primary shadow-sm transition-colors hover:bg-primary-container"
    >
      <Plus size={14} strokeWidth={1.75} />
      Add to project
    </button>
  ) : undefined

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader
          title="Current projects"
          subtitle={`${data.summary.active} active · ${data.summary.past} past · ${data.summary.total} project${data.summary.total === 1 ? '' : 's'} in total`}
          action={addButton}
        />
        {current.length === 0 ? (
          <EmptyState icon={FolderKanban} message="Not on any project right now." />
        ) : (
          <ul className="divide-y divide-border-base">
            {current.map((stint) => (
              <StintRow key={stint.id} stint={stint} />
            ))}
          </ul>
        )}
      </Card>

      <Card>
        <CardHeader title="Project history" subtitle="Projects this employee has worked on before." />
        {past.length === 0 ? (
          <EmptyState message="No past projects." />
        ) : (
          <ul className="divide-y divide-border-base">
            {past.map((stint) => (
              <StintRow key={stint.id} stint={stint} />
            ))}
          </ul>
        )}
      </Card>

      {adding && (
        <AddToProjectModal
          employeeId={employeeId}
          activeProjectIds={new Set(current.map((stint) => stint.project.id))}
          onClose={() => setAdding(false)}
        />
      )}
    </div>
  )
}

export default ProjectsSection
