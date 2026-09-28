import { useQuery } from '@tanstack/react-query'
import {
  AlertTriangle,
  BrushCleaning,
  CalendarClock,
  CirclePause,
  Flag,
  FolderKanban,
  LayoutGrid,
  List,
  ListChecks,
  Lightbulb,
  Plus,
  Search,
  Users,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import RequirePermission from '../../components/layout/RequirePermission'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import { dueLabel, dueTone } from '../../components/team/teamFormat'
import ProgressBar from '../../components/ui/ProgressBar'
import StatTile from '../../components/ui/StatTile'
import { EmptyState, ErrorState, Spinner } from '../../components/ui/States'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage } from '../../lib/api'
import { projectLogoColor } from '../../lib/projectColor'
import { useRoleView } from '../../lib/roleView'
import type { PaginatedResult, Project } from '../../types/api'

const STATUSES = ['PLANNING', 'ACTIVE', 'ON_HOLD', 'COMPLETED', 'CANCELLED']
const PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'URGENT']

const PRIORITY_STYLES: Record<string, string> = {
  LOW: 'text-on-surface-variant',
  MEDIUM: 'text-info-text',
  HIGH: 'text-warning-text',
  URGENT: 'text-danger-text',
}

// Grid View shows a compact status dot instead of the text badge List View
// uses; Completed/Cancelled are grouped under red here per design, which
// differs from the shared ProjectStatusDot's mapping used elsewhere.
const GRID_STATUS_DOT_COLORS: Record<string, string> = {
  ACTIVE: 'bg-success',
  ON_HOLD: 'bg-warning',
  PLANNING: 'bg-outline',
  COMPLETED: 'bg-danger',
  CANCELLED: 'bg-danger',
}

const selectClass =
  'rounded-lg border border-border-base bg-surface-container-lowest px-2 py-2 pr-3 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const VIEW_STORAGE_KEY = 'bigwigs-projects-view'

const CLOSED_STATUSES = ['COMPLETED', 'CANCELLED']

/** Past its end date and still open. */
const isOverdue = (project: Project) =>
  Boolean(project.endDate) && !CLOSED_STATUSES.includes(project.status) && project.endDate!.slice(0, 10) < new Date().toISOString().slice(0, 10)

/** "Due 24 Oct" / "3d overdue" for open projects; nothing for closed or undated ones. */
const ProjectDeadline = ({ project }: { project: Project }) => {
  if (!project.endDate || CLOSED_STATUSES.includes(project.status)) return null
  const dateKey = project.endDate.slice(0, 10)
  return (
    <span className={`flex items-center gap-1 text-caption font-semibold ${dueTone(dateKey)}`}>
      <CalendarClock size={13} />
      {dueLabel(dateKey)}
    </span>
  )
}

/** Portfolio summary for Project Managers — counts across all their projects, ignoring filters. */
const PortfolioSummary = () => {
  const { data } = useQuery({
    queryKey: ['projects', 'portfolio-summary'],
    queryFn: async () => (await api.get<PaginatedResult<Project>>('/projects', { params: { limit: 100 } })).data.items,
  })
  const count = (status: string) => data?.filter((project) => project.status === status).length ?? '—'
  const overdue = data?.filter(isOverdue).length ?? '—'

  return (
    <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
      <StatTile icon={FolderKanban} tone="success" value={count('ACTIVE')} label="Active" />
      <StatTile icon={Lightbulb} tone="info" value={count('PLANNING')} label="Planning" />
      <StatTile icon={CirclePause} tone="warning" value={count('ON_HOLD')} label="On hold" />
      <StatTile icon={AlertTriangle} tone="danger" value={overdue} label="Overdue" sublabel="Past end date, still open" />
    </div>
  )
}

const loadStoredView = (): 'grid' | 'list' => {
  try {
    return localStorage.getItem(VIEW_STORAGE_KEY) === 'list' ? 'list' : 'grid'
  } catch {
    return 'grid'
  }
}

const ProjectsPageContent = () => {
  const { hasPermission, profile } = useAuth()
  const isProjectManager = useRoleView() === 'project-manager'
  const [ownedOnly, setOwnedOnly] = useState(false)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [priority, setPriority] = useState('')
  const [view, setView] = useState<'grid' | 'list'>(loadStoredView)
  const hasFilters = Boolean(search || status || priority || ownedOnly)

  const changeView = (next: 'grid' | 'list') => {
    setView(next)
    try {
      localStorage.setItem(VIEW_STORAGE_KEY, next)
    } catch {
      // ignore write failures (private browsing, storage disabled, etc.)
    }
  }

  const { data, isLoading, error } = useQuery({
    queryKey: ['projects', search, status, priority],
    queryFn: async () => {
      const { data } = await api.get<PaginatedResult<Project>>('/projects', {
        params: {
          search: search || undefined,
          status: status || undefined,
          priority: priority || undefined,
          limit: 50,
        },
      })
      return data
    },
  })

  const projects = ownedOnly
    ? (data?.items ?? []).filter((project) => project.ownerId === profile?.employeeId)
    : (data?.items ?? [])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-page-title text-on-surface">Projects</h1>
          <p className="text-sm text-on-surface-variant">
            {isProjectManager
              ? 'Projects you manage and contribute to — health, deadlines and progress.'
              : 'Plan, track and collaborate on project work.'}
          </p>
        </div>
        {hasPermission('projects:create') && (
          <Link
            to="/projects/new"
            className="flex items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
          >
            <Plus size={16} />
            New Project
          </Link>
        )}
      </div>

      {isProjectManager && <PortfolioSummary />}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="relative w-full sm:w-72">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name or code"
              className="w-full rounded-lg border border-border-base bg-surface-container-lowest py-2 pl-9 pr-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <select value={status} onChange={(event) => setStatus(event.target.value)} className={selectClass}>
            <option value="">All statuses</option>
            {STATUSES.map((option) => (
              <option key={option} value={option}>
                {option.replace(/_/g, ' ')}
              </option>
            ))}
          </select>
          <select value={priority} onChange={(event) => setPriority(event.target.value)} className={selectClass}>
            <option value="">All priorities</option>
            {PRIORITIES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {isProjectManager && (
            <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-on-surface-variant">
              <input
                type="checkbox"
                checked={ownedOnly}
                onChange={(event) => setOwnedOnly(event.target.checked)}
                className="h-4 w-4 rounded border-border-base accent-primary"
              />
              Owned by me
            </label>
          )}
          {hasFilters && (
            <button
              type="button"
              aria-label="Clear filters"
              title="Clear filters"
              onClick={() => {
                setSearch('')
                setStatus('')
                setPriority('')
                setOwnedOnly(false)
              }}
              className="text-caption font-semibold text-on-surface-variant transition hover:text-primary sm:ml-1"
            >
              <BrushCleaning size={16} />
            </button>
          )}
        </div>

        <div className="flex items-center self-end rounded-lg border border-border-base bg-surface-container-lowest p-0.5 sm:self-auto">
          <button
            type="button"
            onClick={() => changeView('grid')}
            aria-pressed={view === 'grid'}
            aria-label="Grid view"
            title="Grid view"
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-caption font-semibold transition ${
              view === 'grid' ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <LayoutGrid size={15} />
          </button>
          <button
            type="button"
            onClick={() => changeView('list')}
            aria-pressed={view === 'list'}
            aria-label="List view"
            title="List view"
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-caption font-semibold transition ${
              view === 'list' ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <List size={15} />
          </button>
        </div>
      </div>

      {view === 'grid' && (
        <div className="flex flex-wrap justify-end items-center gap-x-4 gap-y-1.5 text-caption text-on-surface-variant">
          {STATUSES.map((option) => (
            <span key={option} className="flex items-center gap-1.5">
              <span className={`h-2 w-2 shrink-0 rounded-full ${GRID_STATUS_DOT_COLORS[option] ?? 'bg-outline'}`} />
              {option.replace(/_/g, ' ').toLowerCase().replace(/^\w/, (c) => c.toUpperCase())}
            </span>
          ))}
        </div>
      )}

      {isLoading ? (
        <Card>
          <Spinner label="Loading projects..." />
        </Card>
      ) : error ? (
        <Card>
          <ErrorState message={getApiErrorMessage(error, 'Could not load projects.')} />
        </Card>
      ) : projects.length === 0 ? (
        <Card>
          <EmptyState
            message={
              hasFilters
                ? 'No projects match your search or filters.'
                : 'Create your first project to get started.'
            }
          />
        </Card>
      ) : (
        <>
          {view === 'list' ? (
            <div className="flex flex-col gap-2">
              {projects.map((project) => (
                <Link key={project.id} to={`/projects/${project.id}`}>
                  <Card className="flex flex-wrap items-center gap-3 p-3.5 transition hover:border-primary/40 hover:shadow-md sm:flex-nowrap sm:gap-4">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${projectLogoColor(project.id)}`}
                    >
                      {project.name.charAt(0).toUpperCase()}
                    </span>
                    <div className="flex min-w-0 flex-1 items-center gap-4">
                      <div className="min-w-0 sm:w-56 sm:shrink-0">
                        <h3 className="truncate text-body-semibold text-on-surface">{project.name}</h3>
                        <p className="truncate text-caption text-on-surface-variant">
                          {project.projectCode}
                          {project.owner && ` · ${project.owner.displayName || [project.owner.firstName, project.owner.lastName].filter(Boolean).join(' ')}`}
                        </p>
                      </div>
                      {project.description && (
                        <p className="hidden min-w-0 flex-1 truncate text-sm text-on-surface-variant md:block">
                          {project.description}
                        </p>
                      )}
                    </div>
                    <div className="flex shrink-0 items-center gap-4">
                      {project.taskProgress && (
                        <div
                          className="hidden w-28 items-center gap-2 lg:flex"
                          title={`${project.taskProgress.completed}/${project.taskProgress.total} tasks done`}
                        >
                          <div className="flex-1">
                            <ProgressBar percent={project.taskProgress.percent} />
                          </div>
                          <span className="w-8 text-right text-caption font-semibold text-on-surface">
                            {project.taskProgress.percent}%
                          </span>
                        </div>
                      )}
                      <div className="flex items-center gap-3 text-caption text-on-surface-variant">
                        <span className="flex items-center gap-1" title="Boards">
                          <LayoutGrid size={14} />
                          {project._count.boards}
                        </span>
                        <span className="flex items-center gap-1" title="Tasks">
                          <ListChecks size={14} />
                          {project._count.tasks}
                        </span>
                        <span className="flex items-center gap-1" title="Members">
                          <Users size={14} />
                          {project._count.members}
                        </span>
                      </div>
                      <ProjectDeadline project={project} />
                      <Badge status={project.status} />
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
          <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2">
            {projects.map((project) => (
              <Link key={project.id} to={`/projects/${project.id}`} className="flex">
                <Card className="flex w-full flex-col gap-4 transition hover:border-primary/40 hover:shadow-md">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${projectLogoColor(project.id)}`}
                      >
                        {project.name.charAt(0).toUpperCase()}
                      </span>
                      <div className="min-w-0">
                        <h3 className="truncate text-body-semibold text-on-surface">{project.name}</h3>
                        <p className="truncate text-caption text-on-surface-variant">{project.projectCode}</p>
                      </div>
                    </div>
                    <span
                      className={`mt-1 h-2 w-2 shrink-0 rounded-full ${GRID_STATUS_DOT_COLORS[project.status] ?? 'bg-outline'}`}
                      role="img"
                      aria-label={`Status: ${project.status.toLowerCase().replace(/_/g, ' ')}`}
                      title={project.status.toLowerCase().replace(/_/g, ' ')}
                    />
                  </div>

                  {project.description && (
                    <p className="line-clamp-2 text-sm text-on-surface-variant">{project.description}</p>
                  )}

                  {project.taskProgress && project.taskProgress.total > 0 && (
                    <ProgressBar
                      percent={project.taskProgress.percent}
                      label={`${project.taskProgress.completed}/${project.taskProgress.total} tasks done`}
                    />
                  )}

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-border-base pt-3">
                    <div className="flex items-center gap-3 text-caption text-on-surface-variant">
                      <span className="flex items-center gap-1" title="Boards">
                        <LayoutGrid size={14} />
                        {project._count.boards}
                      </span>
                      <span className="flex items-center gap-1" title="Tasks">
                        <ListChecks size={14} />
                        {project._count.tasks}
                      </span>
                      <span className="flex items-center gap-1" title="Members">
                        <Users size={14} />
                        {project._count.members}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <ProjectDeadline project={project} />
                      <span
                        className={`flex items-center gap-1 text-caption font-semibold ${PRIORITY_STYLES[project.priority] ?? 'text-on-surface-variant'}`}
                      >
                        <Flag size={12} />
                        {project.priority}
                      </span>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
          )}
        </>
      )}
    </div>
  )
}

const ProjectsPage = () => (
  <RequirePermission permission="projects:read">
    <ProjectsPageContent />
  </RequirePermission>
)

export default ProjectsPage
