import { api } from '@/shared/api/client'

export interface AppNotification {
  id: string
  type: string
  title: string
  body: string | null
  /** Client route to open, e.g. `/leave/approvals`. */
  link: string | null
  readAt: string | null
  createdAt: string
}

export const NOTIFICATIONS_KEY = ['notifications'] as const
export const NOTIFICATIONS_UNREAD_KEY = ['notifications', 'unread-count'] as const
export const NOTIFICATIONS_RECENT_KEY = ['notifications', 'recent'] as const

export const NOTIFICATION_PAGE_SIZE = 20

export const fetchNotifications = (params: { limit?: number; before?: string } = {}) =>
  api.get<AppNotification[]>('/notifications', { params }).then((res) => res.data)

export const fetchUnreadCount = () =>
  api.get<{ count: number }>('/notifications/unread-count').then((res) => res.data.count)

export const markNotificationRead = (id: string) => api.post(`/notifications/${id}/read`)

export const markAllNotificationsRead = () => api.post('/notifications/read-all')

export const notificationStreamUrl = () => `${api.defaults.baseURL}/notifications/stream`
