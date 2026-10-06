import { api } from './api'
import type { PaginatedResult } from '../types/api'

export type PresenceStatus = 'ONLINE' | 'OFFLINE'

export interface Presence {
  userId: string
  status: PresenceStatus
  lastActiveAt: string | null
  currentPath: string | null
}

export interface PresenceRow extends Presence {
  user: { id: string; email: string; fullName: string | null }
}

export interface PageVisit {
  id: string
  url: string
  pageName: string | null
  visitedAt: string
  leftAt: string | null
  durationSeconds: number | null
}

export interface UserActivity extends Presence {
  recentPageVisits: PageVisit[]
}

export interface ActivitySession {
  id: string
  startedAt: string
  lastActiveAt: string
  endedAt: string | null
  currentPath: string | null
  status: string
}

export const fetchPresenceList = (page: number, limit = 25) =>
  api.get<PaginatedResult<PresenceRow>>('/presence', { params: { page, limit } }).then((res) => res.data)

export const fetchPresence = (userId: string) => api.get<Presence>(`/presence/${userId}`).then((res) => res.data)

/** `userId` omitted = the signed-in user. */
export const fetchUserActivity = (userId?: string) =>
  api.get<UserActivity>(userId ? `/activity/users/${userId}` : '/activity/me').then((res) => res.data)

export const fetchUserSessions = (userId: string, page: number, limit = 10) =>
  api
    .get<PaginatedResult<ActivitySession>>(`/activity/users/${userId}/sessions`, { params: { page, limit } })
    .then((res) => res.data)

/** "4m", "1h 20m" — for page and session durations. */
export const formatDuration = (seconds: number) => {
  if (seconds < 60) return `${Math.max(0, Math.round(seconds))}s`
  const minutes = Math.round(seconds / 60)
  if (minutes < 60) return `${minutes}m`
  const hours = Math.floor(minutes / 60)
  return minutes % 60 ? `${hours}h ${minutes % 60}m` : `${hours}h`
}
