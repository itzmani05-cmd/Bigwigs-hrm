import { useQuery, type QueryClient } from '@tanstack/react-query'
import { useAuth } from '@/shared/context/AuthContext'
import { fetchChatUnread, type ChatChannelUnread } from '@/features/chat/api/chat'

export const CHAT_UNREAD_KEY = ['chat', 'unread'] as const

const POLL_INTERVAL_MS = 30_000

export const clearChannelUnread = (queryClient: QueryClient, channelId: string) =>
  queryClient.setQueryData<ChatChannelUnread[]>(CHAT_UNREAD_KEY, (channels) =>
    channels?.map((channel) => (channel.channelId === channelId ? { ...channel, unreadCount: 0 } : channel)),
  )

export const useChatUnread = () => {
  const { hasPermission } = useAuth()
  const { data: channels = [] } = useQuery({
    queryKey: CHAT_UNREAD_KEY,
    queryFn: fetchChatUnread,
    enabled: hasPermission('chat:read'),
    refetchInterval: POLL_INTERVAL_MS,
    refetchOnWindowFocus: true,
  })

  const byProject = new Map<string, number>()
  let company = 0
  for (const channel of channels) {
    if (channel.type === 'COMPANY') company = channel.unreadCount
    else if (channel.projectId) byProject.set(channel.projectId, channel.unreadCount)
  }

  const hasUnread = channels.some((channel) => channel.unreadCount > 0)

  const total = channels.reduce((sum, channel) => sum + channel.unreadCount, 0)

  return { company, byProject, hasUnread, total }
}
