import { api } from './api'

export interface ChatAuthor {
  id: string
  name: string
  employeeId: string | null
  profilePhotoUrl: string | null
}

export interface ChatMessage {
  id: string
  channelId: string
  author: ChatAuthor
  body: string | null
  createdAt: string
  editedAt: string | null
  deletedAt: string | null
}

export interface ChatChannel {
  id: string
  type: 'COMPANY' | 'PROJECT'
  name: string
  project: { id: string; name: string } | null
  lastMessage: ChatMessage | null
  unreadCount: number
  lastReadAt: string | null
  canPost: boolean
  canModerate: boolean
}

/** One channel's unread count, as returned by the cheap /chat/unread poll. */
export interface ChatChannelUnread {
  channelId: string
  type: 'COMPANY' | 'PROJECT'
  projectId: string | null
  unreadCount: number
}

export interface ChatMessagePage {
  items: ChatMessage[]
  hasMore: boolean
}

export type ChatEventType = 'message.created' | 'message.updated' | 'message.deleted'

export const CHAT_EVENT_TYPES: ChatEventType[] = ['message.created', 'message.updated', 'message.deleted']

export const MESSAGE_MAX_LENGTH = 4000

export const fetchChatChannels = () => api.get<ChatChannel[]>('/chat/channels').then((res) => res.data)

export const fetchChatUnread = () => api.get<ChatChannelUnread[]>('/chat/unread').then((res) => res.data)

export const fetchCompanyChannel = () => api.get<ChatChannel>('/chat/channels/company').then((res) => res.data)

export const fetchProjectChannel = (projectId: string) =>
  api.get<ChatChannel>(`/chat/projects/${projectId}/channel`).then((res) => res.data)

export const fetchMessages = (channelId: string, params: { before?: string; after?: string; limit?: number } = {}) =>
  api.get<ChatMessagePage>(`/chat/channels/${channelId}/messages`, { params }).then((res) => res.data)

export const sendMessage = (channelId: string, body: string) =>
  api.post<ChatMessage>(`/chat/channels/${channelId}/messages`, { body }).then((res) => res.data)

export const editMessage = (messageId: string, body: string) =>
  api.patch<ChatMessage>(`/chat/messages/${messageId}`, { body }).then((res) => res.data)

export const deleteMessage = (messageId: string) =>
  api.delete<ChatMessage>(`/chat/messages/${messageId}`).then((res) => res.data)

export const markChannelRead = (channelId: string) => api.post(`/chat/channels/${channelId}/read`)

export const channelEventsUrl = (channelId: string) => `${api.defaults.baseURL}/chat/channels/${channelId}/events`
