import { useQuery } from '@tanstack/react-query'
import { Flag, LayoutGrid, List, ListChecks, Plus, Search, Users } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import RequirePermission from '../../components/layout/RequirePermission'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import ProgressBar from '../../components/ui/ProgressBar'
import { EmptyState, ErrorState, Spinner } from '../../components/ui/States'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage } from '../../lib/api'
import { projectLogoColor } from '../../lib/projectColor'
import type { PaginatedResult, Project } from '../../types/api'

const STATUSES = ['PLANNING', 'ACTIVE', 'ON_HOLD', 'COMPLETED', 'CANCELLED']
const PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'URGENT']

const PRIORITY_STYLES: Record<string, string> = {
  LOW: 'text-on-surface-variant',
  MEDIUM: 'text-info',
  HIGH: 'text-warning',
  URGENT: 'text-danger',
}

const selectClass =
  'rounded-lg border border-border-base bg-surface-container-lowest px-2 py-2 pr-3 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

// Which view the projects list renders in is a per-viewer display preference, not
// project data — there's no backend concept of it, so it's kept client-side only
// (same idea as the workspace panel's favourites) and persisted across reloads.
const VIEW_STORAGE_KEY = 'bigwigs-projects-view'

const loadStoredView = (): 'grid' | 'list' => {
  try {
    return localStorage.getItem(VIEW_STORAGE_KEY) === 'list' ? 'list' : 'grid'
  } catch {
    return 'grid'
  }
}

const ProjectsPageContent = () => {
  const { hasPermission } = useAuth()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [priority, setPriority] = useState('')
  const [view, setView] = useState<'grid' | 'list'>(loadStoredView)
  const hasFilters = Boolean(search || status || priority)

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

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-page-title text-on-surface">Projects</h1>
          <p className="text-sm text-on-surface-variant">Plan, track and collaborate on project work.</p>
        </div>
        {hasPermission('projects:create') && (
          <Link
            to="/projects/new"
            className="flex items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white transition hover:bg-primary-container"
          >
            <Plus size={16} />
            New Project
          </Link>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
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
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setSearch('')
                setStatus('')
                setPriority('')
              }}
              className="text-caption font-semibold text-on-surface-variant transition hover:text-primary sm:ml-1"
            >
              Clear filters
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
              view === 'grid' ? 'bg-primary text-white' : 'text-on-surface-variant hover:text-on-surface'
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
              view === 'list' ? 'bg-primary text-white' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <List size={15} />
          </button>
        </div>
      </div>

      {isLoading ? (
        <Card>
          <Spinner label="Loading projects..." />
        </Card>
      ) : error ? (
        <Card>
          <ErrorState message={getApiErrorMessage(error, 'Could not load projects.')} />
        </Card>
      ) : !data || data.items.length === 0 ? (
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
              {data.items.map((project) => (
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
                        <p className="truncate text-caption text-on-surface-variant">{project.projectCode}</p>
                      </div>
                      {project.description && (
                        <p className="hidden min-w-0 flex-1 truncate text-sm text-on-surface-variant md:block">
                          {project.description}
                        </p>
                      )}
                    </div>
                    <div className="flex shrink-0 items-center gap-4">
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
                      <Badge status={project.status} />
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
          <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2 xl:grid-cols-3">
            {data.items.map((project) => (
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
                    <Badge status={project.status} />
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
                    <span
                      className={`flex items-center gap-1 text-caption font-semibold ${PRIORITY_STYLES[project.priority] ?? 'text-on-surface-variant'}`}
                    >
                      <Flag size={12} />
                      {project.priority}
                    </span>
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
