import { QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'
import type { ReactNode } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { ChatChannelUnread } from '@/features/chat/api/chat'
import { createTestQueryClient } from '@/test/utils'
import { CHAT_UNREAD_KEY, clearChannelUnread, useChatUnread } from './useChatUnread'

const auth = vi.hoisted(() => ({ canRead: true }))
const api = vi.hoisted(() => ({ fetchChatUnread: vi.fn(), fetchChatChannels: vi.fn() }))

vi.mock('@/shared/context/AuthContext', () => ({
  useAuth: () => ({ hasPermission: (key: string) => key === 'chat:read' && auth.canRead }),
}))
vi.mock('@/features/chat/api/chat', () => api)

const unread = (over: Partial<ChatChannelUnread>): ChatChannelUnread => ({
  channelId: 'c1',
  type: 'PROJECT',
  projectId: 'p1',
  unreadCount: 0,
  ...over,
})

const setup = () => {
  const queryClient = createTestQueryClient()
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
  return { queryClient, ...renderHook(() => useChatUnread(), { wrapper }) }
}

describe('useChatUnread', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    auth.canRead = true
  })

  it('reads the company count and each project count from the unread endpoint', async () => {
    api.fetchChatUnread.mockResolvedValue([
      unread({ channelId: 'c0', type: 'COMPANY', projectId: null, unreadCount: 4 }),
      unread({ channelId: 'c1', projectId: 'p1', unreadCount: 2 }),
      unread({ channelId: 'c2', projectId: 'p2', unreadCount: 0 }),
    ])

    const { result } = setup()

    await waitFor(() => expect(result.current.company).toBe(4))
    expect(result.current.byProject.get('p1')).toBe(2)
    expect(result.current.byProject.get('p2')).toBe(0)
    expect(result.current.byProject.size).toBe(2)
  })

  it('polls the lightweight endpoint, not the full channel list', async () => {
    api.fetchChatUnread.mockResolvedValue([])

    setup()

    await waitFor(() => expect(api.fetchChatUnread).toHaveBeenCalledTimes(1))
    expect(api.fetchChatChannels).not.toHaveBeenCalled()
  })

  it('shows no unread and makes no request without chat access', () => {
    auth.canRead = false

    const { result } = setup()

    expect(api.fetchChatUnread).not.toHaveBeenCalled()
    expect(result.current.company).toBe(0)
    expect(result.current.byProject.size).toBe(0)
  })
})

describe('clearChannelUnread', () => {
  it('zeroes only the channel that was read', () => {
    const queryClient = createTestQueryClient()
    queryClient.setQueryData<ChatChannelUnread[]>(CHAT_UNREAD_KEY, [
      unread({ channelId: 'c1', projectId: 'p1', unreadCount: 5 }),
      unread({ channelId: 'c2', projectId: 'p2', unreadCount: 3 }),
    ])

    clearChannelUnread(queryClient, 'c1')

    expect(queryClient.getQueryData<ChatChannelUnread[]>(CHAT_UNREAD_KEY)?.map((c) => c.unreadCount)).toEqual([0, 3])
  })

  it('does nothing before the first poll has returned', () => {
    const queryClient = createTestQueryClient()

    clearChannelUnread(queryClient, 'c1')

    expect(queryClient.getQueryData(CHAT_UNREAD_KEY)).toBeUndefined()
  })
})
