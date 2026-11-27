import { ArrowUpDown, Check, ChevronLeft, ChevronRight, Plus, Search, Settings, Star } from 'lucide-react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import UnreadBadge from '@/features/chat/components/UnreadBadge'
import ManageWorkspaceModal from './ManageWorkspaceModal'
import { useChatUnread } from '@/features/chat/hooks/useChatUnread'
import { Skeleton, SkeletonRegion } from '@/shared/components/ui/Skeleton'
import { useAuth } from '@/shared/context/AuthContext'
import {
  loadFavoriteIds,
  loadWorkspaceSort,
  orderWorkspaceProjects,
  saveWorkspaceSort,
  useWorkspaceProjects,
  type WorkspaceSort,
} from '@/features/projects/utils/workspaceProjects'
import type { Project } from '@/shared/types/api'

const SORT_OPTIONS: { value: WorkspaceSort; label: string }[] = [
  { value: 'name-asc', label: 'Name (A–Z)' },
  { value: 'name-desc', label: 'Name (Z–A)' },
  { value: 'updated-desc', label: 'Recently updated' },
]

// The project form modals pull in the form libraries; load them only when opened.
const EditProjectModal = lazy(() => import('@/features/projects/components/EditProjectModal'))
const NewProjectModal = lazy(() => import('@/features/projects/components/NewProjectModal'))

const WorkspaceProjectRow = ({
  project,
  isActive,
  isFavorite,
  unread,
}: {
  project: Project
  isActive: boolean
  isFavorite: boolean
  unread: number
}) => (
  <div
    className={`flex items-center rounded-[14px] transition-colors duration-150 ease-in-out ${
      isActive ? 'bg-sidebar-active' : 'hover:bg-page'
    }`}
  >
    <Link
      // Opens the project on its chat tab.
      to={`/projects/${project.id}?tab=chat`}
      title={project.name}
      className="flex min-w-0 flex-1 items-center gap-3 px-3 py-2.5"
    >
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5">
          <span
            className={`truncate text-[13px] uppercase tracking-wide ${isActive ? 'font-semibold text-sidebar-accent' : 'font-medium text-on-surface'}`}
          >
            {project.name}
          </span>
          {isFavorite && <Star size={10} className="shrink-0 fill-warning text-warning-text" />}
        </span>
      </span>
      <UnreadBadge count={unread} size="sm" className="ml-1" />
    </Link>
  </div>
)

/** Renders nothing when the current route isn't under /projects or the user lacks read access. */
const WorkspacePanel = () => {
  const { hasPermission } = useAuth()
  const chatUnread = useChatUnread()
  const location = useLocation()

  // Tablets are too narrow for a 260px panel beside the content: start it collapsed there.
  const [collapsed, setCollapsed] = useState(
    () => typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 1023px)').matches,
  )
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<WorkspaceSort>(loadWorkspaceSort)
  const [sortMenuOpen, setSortMenuOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [creatingProject, setCreatingProject] = useState(false)
  const [managing, setManaging] = useState(false)
  const [favoriteIds] = useState<Set<string>>(() => loadFavoriteIds())
  const sortMenuRef = useRef<HTMLDivElement>(null)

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

  const { data: projects, isLoading } = useWorkspaceProjects(show)

  if (!show) return null

  const visibleProjects = orderWorkspaceProjects(projects ?? [], favoriteIds, sort).filter((project) =>
    project.name.toLowerCase().includes(search.trim().toLowerCase()),
  )

  if (collapsed) {
    return (
      <div className="hidden w-6 shrink-0 flex-col items-center border-r border-border-base bg-surface-container pt-4 md:flex">
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          aria-label="Open workspace"
          title="Open workspace"
          className="flex h-6 w-6 items-center justify-center rounded-control text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
        >
          <ChevronRight size={14} />
        </button>
      </div>
    )
  }

  return (
    <>
      <aside className="profile-soft hidden w-workspace-panel shrink-0 flex-col border-r border-border-soft bg-surface-container-lowest py-5 md:flex">
        <div className="mb-3 flex items-center justify-between px-5">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
            Projects{projects ? ` · ${projects.length}` : ''}
          </h2>
          <div className="flex items-center gap-1">
            {hasPermission('projects:create') && (
              <button
                type="button"
                onClick={() => setCreatingProject(true)}
                aria-label="New project"
                title="New project"
                className="flex h-6 w-6 items-center justify-center rounded-control text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
              >
                <Plus size={16} />
              </button>
            )}
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              aria-label="Close workspace"
              title="Close workspace"
              className="flex h-6 w-6 items-center justify-center rounded-control text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
            >
              <ChevronLeft size={16} />
            </button>
          </div>
        </div>
        <div className="mb-3 flex items-center gap-1.5 px-4">
          <div className="relative flex-1">
            <Search
              size={15}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
            />
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search projects"
              aria-label="Search projects"
              className="h-10 w-full rounded-full border border-border-base bg-header pl-9 pr-3 text-[13px] text-on-surface placeholder-ink-muted focus:border-sidebar-accent focus:outline-none focus:ring-[3px] focus:ring-sidebar-active"
            />
          </div>
          <div className="relative" ref={sortMenuRef}>
            <button
              type="button"
              onClick={() => setSortMenuOpen((value) => !value)}
              aria-label="Sort projects"
              title="Sort projects"
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-control text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface ${
                sortMenuOpen ? 'bg-surface-container-high text-on-surface' : ''
              }`}
            >
              <ArrowUpDown size={16} />
            </button>
            {sortMenuOpen && (
              <div className="menu-pop absolute right-0 top-full z-20 mt-1 w-40 rounded-control border border-border-base bg-surface py-1 shadow-lg">
                <p className="px-2.5 pb-1 pt-1 text-label-caps uppercase text-on-surface-variant">Sort by</p>
                {SORT_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      setSort(option.value)
                      saveWorkspaceSort(option.value)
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
        <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3">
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
              />
            ))
          )}
        </nav>
        <div className="mt-2 border-t border-border-soft px-3 pt-3">
          <button
            type="button"
            onClick={() => setManaging(true)}
            className="flex h-10 w-full items-center gap-2.5 rounded-[12px] px-3 text-sm font-medium text-on-surface-variant transition hover:bg-page hover:text-on-surface"
          >
            <Settings size={14} />
            Manage workspace
          </button>
        </div>
      </aside>

      <Suspense fallback={null}>
        {editingProject && <EditProjectModal project={editingProject} onClose={() => setEditingProject(null)} />}
        {creatingProject && <NewProjectModal onClose={() => setCreatingProject(false)} />}
        {managing && (
          <ManageWorkspaceModal
            canEdit={hasPermission('projects:update')}
            canDelete={hasPermission('projects:delete')}
            onEdit={setEditingProject}
            onClose={() => setManaging(false)}
          />
        )}
      </Suspense>
    </>
  )
}

export default WorkspacePanel
