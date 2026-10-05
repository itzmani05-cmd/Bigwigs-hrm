import { useQuery, type QueryClient } from '@tanstack/react-query'
import { useAuth } from '../../context/AuthContext'
import { fetchChatChannels, type ChatChannel } from '../../lib/chatApi'

export const CHAT_CHANNELS_KEY = ['chat', 'channels'] as const

const POLL_INTERVAL_MS = 30_000

export const clearChannelUnread = (queryClient: QueryClient, channelId: string) =>
  queryClient.setQueryData<ChatChannel[]>(CHAT_CHANNELS_KEY, (channels) =>
    channels?.map((channel) => (channel.id === channelId ? { ...channel, unreadCount: 0 } : channel)),
  )

export const useChatUnread = () => {
  const { hasPermission } = useAuth()
  const { data: channels = [] } = useQuery({
    queryKey: CHAT_CHANNELS_KEY,
    queryFn: fetchChatChannels,
    enabled: hasPermission('chat:read'),
    refetchInterval: POLL_INTERVAL_MS,
    refetchOnWindowFocus: true,
  })

  const byProject = new Map<string, number>()
  let company = 0
  for (const channel of channels) {
    if (channel.type === 'COMPANY') company = channel.unreadCount
    else if (channel.project) byProject.set(channel.project.id, channel.unreadCount)
  }

  return { company, byProject }
}
