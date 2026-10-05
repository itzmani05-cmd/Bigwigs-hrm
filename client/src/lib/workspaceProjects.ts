import { useQuery } from '@tanstack/react-query'
import { api } from './api'
import type { PaginatedResult, Project } from '../types/api'

export type WorkspaceSort = 'name-asc' | 'name-desc' | 'updated-desc'

// Favourites and sort order are per-viewer conveniences, not project data —
// there's no backend concept of them, so they're kept client-side only
// (per browser, not synced).
const FAVORITES_KEY = 'bigwigs-workspace-favorite-projects'
const SORT_KEY = 'bigwigs-workspace-sort'
const SORTS: WorkspaceSort[] = ['name-asc', 'name-desc', 'updated-desc']

export const loadFavoriteIds = (): Set<string> => {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY)
    return raw ? new Set(JSON.parse(raw)) : new Set()
  } catch {
    return new Set()
  }
}

export const saveFavoriteIds = (ids: Set<string>) => {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify([...ids]))
  } catch {
    // ignore write failures (private browsing, storage disabled, etc.)
  }
}

export const loadWorkspaceSort = (): WorkspaceSort => {
  try {
    const raw = localStorage.getItem(SORT_KEY) as WorkspaceSort | null
    return raw && SORTS.includes(raw) ? raw : 'name-asc'
  } catch {
    return 'name-asc'
  }
}

export const saveWorkspaceSort = (sort: WorkspaceSort) => {
  try {
    localStorage.setItem(SORT_KEY, sort)
  } catch {
    // ignore write failures
  }
}

/** Live (non-archived) projects in workspace order: favourites first, then the chosen sort. */
export const orderWorkspaceProjects = (projects: Project[], favoriteIds: Set<string>, sort: WorkspaceSort) =>
  projects
    .filter((project) => !project.isArchived)
    .sort((a, b) => {
      const aFavorite = favoriteIds.has(a.id) ? 0 : 1
      const bFavorite = favoriteIds.has(b.id) ? 0 : 1
      if (aFavorite !== bFavorite) return aFavorite - bFavorite
      if (sort === 'name-asc') return a.name.localeCompare(b.name)
      if (sort === 'name-desc') return b.name.localeCompare(a.name)
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    })

export const useWorkspaceProjects = (enabled = true) =>
  useQuery({
    queryKey: ['projects', 'workspace-panel'],
    queryFn: async () =>
      (await api.get<PaginatedResult<Project>>('/projects', { params: { limit: 100 } })).data.items,
    enabled,
  })
