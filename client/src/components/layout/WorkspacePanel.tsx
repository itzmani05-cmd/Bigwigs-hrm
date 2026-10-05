import { Skeleton, SkeletonRegion } from '../ui/Skeleton'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  Archive,
  ArrowUpDown,
  Check,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Pencil,
  Plus,
  Search,
  Settings,
  Settings2,
  Star,
  Trash2,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import EditProjectModal from '../projects/EditProjectModal'
import NewProjectModal from '../projects/NewProjectModal'
import UnreadBadge from '../chat/UnreadBadge'
import { useChatUnread } from '../chat/useChatUnread'
import { useAuth } from '../../context/AuthContext'
import { api, toastApiError } from '../../lib/api'
import { projectLogoColor } from '../../lib/projectColor'
import type { PaginatedResult, Project } from '../../types/api'
import { useConfirm } from '../../context/confirmContext'

type WorkspaceSort = 'name-asc' | 'name-desc' | 'updated-desc'

const SORT_OPTIONS: { value: WorkspaceSort; label: string }[] = [
  { value: 'name-asc', label: 'Name (A–Z)' },
  { value: 'name-desc', label: 'Name (Z–A)' },
  { value: 'updated-desc', label: 'Recently updated' },
]

// Favourites are a per-viewer convenience, not project data — there's no backend
// concept of it, so it's kept client-side only (per browser, not synced).
const FAVORITES_KEY = 'bigwigs-workspace-favorite-projects'

const loadFavoriteIds = (): Set<string> => {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY)
    return raw ? new Set(JSON.parse(raw)) : new Set()
  } catch {
    return new Set()
  }
}

const saveFavoriteIds = (ids: Set<string>) => {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify([...ids]))
  } catch {
    // ignore write failures (private browsing, storage disabled, etc.)
  }
}

const menuItemClass =
  'flex w-full items-center gap-2 px-2.5 py-1 text-left text-caption text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface'

const WorkspaceProjectRow = ({
  project,
  isActive,
  isFavorite,
  unread,
  canEdit,
  canDelete,
  onEdit,
  onRename,
  onArchive,
  onToggleFavorite,
  onDelete,
}: {
  project: Project
  isActive: boolean
  isFavorite: boolean
  unread: number
  canEdit: boolean
  canDelete: boolean
  onEdit: () => void
  onRename: (name: string) => void
  onArchive: () => void
  onToggleFavorite: () => void
  onDelete: () => void
}) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [renaming, setRenaming] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const onClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [menuOpen])

  if (renaming) {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-border-base bg-surface-container-lowest px-2.5 py-1.5">
        <span
          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${projectLogoColor(project.id)}`}
        >
          {project.name.charAt(0).toUpperCase()}
        </span>
        <input
          autoFocus
          defaultValue={project.name}
          onBlur={(event) => {
            const value = event.target.value.trim()
            if (value && value !== project.name) onRename(value)
            setRenaming(false)
          }}
          onKeyDown={(event) => {
            const value = event.currentTarget.value.trim()
            if (event.key === 'Enter' && value) {
              onRename(value)
              setRenaming(false)
            }
            if (event.key === 'Escape') setRenaming(false)
          }}
          className="w-full min-w-0 rounded border border-border-base bg-surface px-1.5 py-0.5 text-caption text-on-surface focus:border-primary focus:outline-none"
        />
      </div>
    )
  }

  return (
    <div
      className={`group flex items-center rounded-lg border transition-colors duration-200 ease-in-out ${
        isActive
          ? 'border-primary/30 bg-surface-container-low'
          : 'border-border-base bg-surface-container-lowest hover:border-primary/20 hover:bg-surface-container-high'
      }`}
    >
      <Link
        // Opens the project on its chat tab.
        to={`/projects/${project.id}?tab=chat`}
        title={project.name}
        className={`flex flex-1 items-center gap-2 truncate px-2.5 py-1.5 text-caption ${
          isActive ? 'font-semibold text-primary' : 'text-on-surface-variant group-hover:text-on-surface'
        }`}
      >
        <span
          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${projectLogoColor(project.id)}`}
        >
          {project.name.charAt(0).toUpperCase()}
        </span>
        <span className="truncate">{project.name}</span>
        {isFavorite && <Star size={10} className="shrink-0 fill-warning text-warning-text" />}
        <UnreadBadge count={unread} size="sm" className="ml-auto" />
      </Link>
      <div className="flex items-center pr-1">
        {canEdit && (
          <button
            type="button"
            onClick={onEdit}
            aria-label={`Edit ${project.name}`}
            title="Edit project"
            className="flex h-5 w-5 shrink-0 items-center justify-center rounded text-on-surface-variant opacity-0 transition hover:bg-surface-container-high hover:text-on-surface focus:opacity-100 group-hover:opacity-100"
          >
            <Settings2 size={13} />
          </button>
        )}
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label={`More actions for ${project.name}`}
            title="More actions"
            className={`flex h-5 w-5 items-center justify-center rounded text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface ${
              menuOpen ? 'opacity-100' : 'opacity-0 focus:opacity-100 group-hover:opacity-100'
            }`}
          >
            <MoreVertical size={13} />
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-full z-20 mt-1 w-40 rounded-lg border border-border-base bg-surface py-1 shadow-lg">
              {canEdit && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false)
                    setRenaming(true)
                  }}
                  className={menuItemClass}
                >
                  <Pencil size={12} />
                  Rename
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  onToggleFavorite()
                }}
                className={menuItemClass}
              >
                <Star size={12} className={isFavorite ? 'fill-warning text-warning-text' : undefined} />
                {isFavorite ? 'Remove favourite' : 'Add as favourite'}
              </button>
              {canEdit && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false)
                    onArchive()
                  }}
                  className={menuItemClass}
                >
                  <Archive size={12} />
                  Archive
                </button>
              )}
              {canDelete && (
                <>
                  <div className="my-1 border-t border-border-base" />
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false)
                      onDelete()
                    }}
                    className="flex w-full items-center gap-2 px-2.5 py-1 text-left text-caption text-danger-text transition hover:bg-danger/10"
                  >
                    <Trash2 size={12} />
                    Delete
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/** Renders nothing when the current route isn't under /projects or the user lacks read access. */
const WorkspacePanel = () => {
  const { hasPermission } = useAuth()
  const chatUnread = useChatUnread()
  const navigate = useNavigate()
  const location = useLocation()
  const queryClient = useQueryClient()
  const confirm = useConfirm()

  const [collapsed, setCollapsed] = useState(false)
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<WorkspaceSort>('name-asc')
  const [sortMenuOpen, setSortMenuOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [creatingProject, setCreatingProject] = useState(false)
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(() => loadFavoriteIds())
  const sortMenuRef = useRef<HTMLDivElement>(null)

  const toggleFavorite = (projectId: string) => {
    setFavoriteIds((previous) => {
      const next = new Set(previous)
      if (next.has(projectId)) next.delete(projectId)
      else next.add(projectId)
      saveFavoriteIds(next)
      return next
    })
  }

  useEffect(() => {
    if (!sortMenuOpen) return
    const onClickOutside = (event: MouseEvent) => {
      if (sortMenuRef.current && !sortMenuRef.current.contains(event.target as Node)) {
        setSortMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [sortMenuOpen])

  const show = hasPermission('projects:read') && location.pathname.startsWith('/projects')
  const activeProjectMatch = location.pathname.match(/^\/projects\/([^/]+)/)
  const activeProjectId = activeProjectMatch && activeProjectMatch[1] !== 'new' ? activeProjectMatch[1] : undefined

  const { data: projects, isLoading } = useQuery({
    queryKey: ['projects', 'workspace-panel'],
    queryFn: async () =>
      (await api.get<PaginatedResult<Project>>('/projects', { params: { limit: 100 } })).data.items,
    enabled: show,
  })

  const deleteProjectMutation = useMutation({
    mutationFn: async (projectId: string) => api.delete(`/projects/${projectId}`),
    onSuccess: (_data, projectId) => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      if (projectId === activeProjectId) navigate('/projects')
      toast.success('Project deleted')
    },
    onError: (error) => toastApiError(error, 'Could not delete project.'),
  })

  const renameProjectMutation = useMutation({
    mutationFn: async ({ projectId, name }: { projectId: string; name: string }) =>
      (await api.patch(`/projects/${projectId}`, { name })).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      toast.success('Project renamed')
    },
    onError: (error) => toastApiError(error, 'Could not rename project.'),
  })

  const archiveProjectMutation = useMutation({
    mutationFn: async (projectId: string) => (await api.patch(`/projects/${projectId}`, { isArchived: true })).data,
    onSuccess: (_data, projectId) => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      if (projectId === activeProjectId) navigate('/projects')
      toast.success('Project archived')
    },
    onError: (error) => toastApiError(error, 'Could not archive project.'),
  })

  if (!show) return null

  const visibleProjects = (projects ?? [])
    .filter((project) => !project.isArchived)
    .filter((project) => project.name.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => {
      const aFavorite = favoriteIds.has(a.id) ? 0 : 1
      const bFavorite = favoriteIds.has(b.id) ? 0 : 1
      if (aFavorite !== bFavorite) return aFavorite - bFavorite
      if (sort === 'name-asc') return a.name.localeCompare(b.name)
      if (sort === 'name-desc') return b.name.localeCompare(a.name)
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    })

  if (collapsed) {
    return (
      <div className="hidden w-6 shrink-0 flex-col items-center border-r border-border-base bg-surface pt-4 md:flex">
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          aria-label="Open workspace"
          title="Open workspace"
          className="flex h-6 w-6 items-center justify-center rounded-lg text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
        >
          <ChevronRight size={14} />
        </button>
      </div>
    )
  }

  return (
    <>
      <aside className="hidden w-workspace-panel shrink-0 flex-col border-r border-border-base bg-surface py-4 md:flex">
        <div className="mb-2 flex items-center justify-between px-4">
          <h2 className="text-label-caps uppercase text-on-surface-variant">Workspace</h2>
          <div className="flex items-center gap-1">
            {hasPermission('projects:create') && (
              <button
                type="button"
                onClick={() => setCreatingProject(true)}
                aria-label="New project"
                title="New project"
                className="flex h-6 w-6 items-center justify-center rounded-lg text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
              >
                <Plus size={16} />
              </button>
            )}
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              aria-label="Close workspace"
              title="Close workspace"
              className="flex h-6 w-6 items-center justify-center rounded-lg text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
            >
              <ChevronLeft size={16} />
            </button>
          </div>
        </div>
        <div className="mb-2 flex items-center gap-1.5 px-2">
          <div className="relative flex-1">
            <Search
              size={13}
              className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant"
            />
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search projects"
              aria-label="Search projects"
              className="w-full rounded-lg border border-border-base bg-surface-container-lowest py-1.5 pl-7 pr-2 text-caption text-on-surface placeholder-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div className="relative" ref={sortMenuRef}>
            <button
              type="button"
              onClick={() => setSortMenuOpen((value) => !value)}
              aria-label="Sort projects"
              title="Sort projects"
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface ${
                sortMenuOpen ? 'bg-surface-container-high text-on-surface' : ''
              }`}
            >
              <ArrowUpDown size={16} />
            </button>
            {sortMenuOpen && (
              <div className="absolute right-0 top-full z-20 mt-1 w-40 rounded-lg border border-border-base bg-surface py-1 shadow-lg">
                <p className="px-2.5 pb-1 pt-1 text-label-caps uppercase text-on-surface-variant">Sort by</p>
                {SORT_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      setSort(option.value)
                      setSortMenuOpen(false)
                    }}
                    className="flex w-full items-center justify-between gap-2 px-2.5 py-1 text-left text-caption text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
                  >
                    {option.label}
                    {sort === option.value && <Check size={12} className="shrink-0 text-primary" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <nav className="min-h-0 flex-1 space-y-1.5 overflow-y-auto px-2">
          {isLoading ? (
            <SkeletonRegion label="Loading projects" className="flex flex-col gap-2 px-2 py-2">
              {['w-3/4', 'w-1/2', 'w-2/3', 'w-3/5'].map((width) => (
                <Skeleton key={width} className={`h-4 ${width}`} />
              ))}
            </SkeletonRegion>
          ) : !projects || projects.length === 0 ? (
            <p className="px-2 py-2 text-caption text-on-surface-variant">No projects yet.</p>
          ) : visibleProjects.length === 0 ? (
            <p className="px-2 py-2 text-caption text-on-surface-variant">No projects match "{search}".</p>
          ) : (
            visibleProjects.map((project) => (
              <WorkspaceProjectRow
                key={project.id}
                project={project}
                isActive={project.id === activeProjectId}
                isFavorite={favoriteIds.has(project.id)}
                unread={chatUnread.byProject.get(project.id) ?? 0}
                canEdit={hasPermission('projects:update')}
                canDelete={hasPermission('projects:delete')}
                onEdit={() => setEditingProject(project)}
                onRename={(name) => renameProjectMutation.mutate({ projectId: project.id, name })}
                onArchive={async () => {
                  if (await confirm({ title: `Archive "${project.name}"?`, message: 'It will be hidden from this panel until restored.', confirmLabel: 'Archive', tone: 'primary' })) {
                    archiveProjectMutation.mutate(project.id)
                  }
                }}
                onToggleFavorite={() => toggleFavorite(project.id)}
                onDelete={async () => {
                  if (await confirm({ title: `Delete "${project.name}"?`, message: 'This permanently removes the project with its tasks, targets and chat.', confirmLabel: 'Delete' })) {
                    deleteProjectMutation.mutate(project.id)
                  }
                }}
              />
            ))
          )}
        </nav>
        <div className="mt-2 border-t border-border-base px-2 pt-2">
          <Link
            to="/projects"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-caption font-semibold text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
          >
            <Settings size={14} />
            Manage workspace
          </Link>
        </div>
      </aside>

      {editingProject && <EditProjectModal project={editingProject} onClose={() => setEditingProject(null)} />}
      {creatingProject && <NewProjectModal onClose={() => setCreatingProject(false)} />}
    </>
  )
}

export default WorkspacePanel
