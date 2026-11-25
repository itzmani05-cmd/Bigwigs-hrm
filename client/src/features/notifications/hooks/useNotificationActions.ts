import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import {
  markAllNotificationsRead,
  markNotificationRead,
  NOTIFICATIONS_KEY,
  type AppNotification,
} from '@/features/notifications/api/notifications'

/** Open (mark read + follow the link) and mark-all-read, shared by the bell and the page. */
export const useNotificationActions = (afterOpen?: () => void) => {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const refresh = () => queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_KEY })

  const read = useMutation({ mutationFn: markNotificationRead, onSettled: refresh })
  const readAll = useMutation({ mutationFn: markAllNotificationsRead, onSettled: refresh })

  const open = (notification: AppNotification) => {
    if (!notification.readAt) read.mutate(notification.id)
    afterOpen?.()
    // Links are in-app routes; ignore anything else rather than navigating away.
    if (notification.link?.startsWith('/')) navigate(notification.link)
  }

  const markRead = (notification: AppNotification) => {
    if (!notification.readAt) read.mutate(notification.id)
  }

  return { open, markRead, markAllRead: () => readAll.mutate(), markingAll: readAll.isPending }
}
