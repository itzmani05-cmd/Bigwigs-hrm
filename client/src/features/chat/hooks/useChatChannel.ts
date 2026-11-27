import { useQueryClient } from '@tanstack/react-query'
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  CHAT_EVENT_TYPES,
  channelEventsUrl,
  deleteMessage,
  editMessage,
  fetchMessages,
  markChannelRead,
  sendMessage,
  type ChatMessage,
} from '@/features/chat/api/chat'
import { CHAT_UNREAD_KEY, clearChannelUnread } from './useChatUnread'

export type ConnectionState = 'connecting' | 'live' | 'reconnecting'

const PAGE_SIZE = 50
const RECONNECT_DELAY_MS = 5_000
const READ_DEBOUNCE_MS = 1_000

const byTime = (a: ChatMessage, b: ChatMessage) =>
  a.createdAt === b.createdAt ? a.id.localeCompare(b.id) : a.createdAt < b.createdAt ? -1 : 1

const merge = (current: ChatMessage[], incoming: ChatMessage[]) => {
  if (incoming.length === 0) return current
  const byId = new Map(current.map((message) => [message.id, message]))
  for (const message of incoming) byId.set(message.id, message)
  return [...byId.values()].sort(byTime)
}

export const useChatChannel = (channelId: string) => {
  const queryClient = useQueryClient()
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [hasOlder, setHasOlder] = useState(false)
  const [loading, setLoading] = useState(true)
  const [loadingOlder, setLoadingOlder] = useState(false)
  const [error, setError] = useState<unknown>(null)
  const [connection, setConnection] = useState<ConnectionState>('connecting')

  const messagesRef = useRef<ChatMessage[]>([])
  const readTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    messagesRef.current = messages
  }, [messages])

  const apply = useCallback((incoming: ChatMessage[]) => setMessages((current) => merge(current, incoming)), [])

  const scheduleRead = useCallback(() => {
    if (document.visibilityState !== 'visible') return
    if (readTimer.current) clearTimeout(readTimer.current)
    readTimer.current = setTimeout(() => {
      clearChannelUnread(queryClient, channelId)
      markChannelRead(channelId)
        .then(() => queryClient.invalidateQueries({ queryKey: CHAT_UNREAD_KEY }))
        .catch(() => undefined)
    }, READ_DEBOUNCE_MS)
  }, [channelId, queryClient])

  useEffect(() => {
    let cancelled = false

    fetchMessages(channelId, { limit: PAGE_SIZE })
      .then((page) => {
        if (cancelled) return
        apply(page.items)
        setHasOlder(page.hasMore)
        scheduleRead()
      })
      .catch((err) => !cancelled && setError(err))
      .finally(() => !cancelled && setLoading(false))

    return () => {
      cancelled = true
    }
  }, [channelId, apply, scheduleRead])

  useEffect(() => {
    let source: EventSource | null = null
    let retry: ReturnType<typeof setTimeout> | null = null
    let disposed = false
    let dropped = false

    const catchUp = async () => {
      let after = messagesRef.current.at(-1)?.id
      if (!after) return
      for (;;) {
        const page = await fetchMessages(channelId, { after, limit: PAGE_SIZE })
        if (disposed) return
        apply(page.items)
        if (!page.hasMore || page.items.length === 0) return
        after = page.items[page.items.length - 1].id
      }
    }

    const connect = () => {
      setConnection(dropped ? 'reconnecting' : 'connecting')
      source = new EventSource(channelEventsUrl(channelId), { withCredentials: true })

      source.onopen = () => {
        setConnection('live')
        if (dropped) {
          dropped = false
          catchUp().catch(() => undefined)
        }
      }

      source.onerror = () => {
        dropped = true
        setConnection('reconnecting')
        if (source?.readyState === EventSource.CLOSED && !disposed) {
          source.close()
          retry = setTimeout(connect, RECONNECT_DELAY_MS)
        }
      }

      for (const type of CHAT_EVENT_TYPES) {
        source.addEventListener(type, (event) => {
          const message = JSON.parse((event as MessageEvent<string>).data) as ChatMessage
          apply([message])
          if (type === 'message.created') scheduleRead()
        })
      }
    }

    connect()

    return () => {
      disposed = true
      if (retry) clearTimeout(retry)
      source?.close()
    }
  }, [channelId, apply, scheduleRead])

  useEffect(() => {
    const onVisible = () => document.visibilityState === 'visible' && scheduleRead()
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      document.removeEventListener('visibilitychange', onVisible)
      if (readTimer.current) clearTimeout(readTimer.current)
    }
  }, [scheduleRead])

  const loadOlder = useCallback(async () => {
    const oldest = messagesRef.current[0]
    if (!oldest || loadingOlder) return
    setLoadingOlder(true)
    try {
      const page = await fetchMessages(channelId, { before: oldest.id, limit: PAGE_SIZE })
      apply(page.items)
      setHasOlder(page.hasMore)
    } finally {
      setLoadingOlder(false)
    }
  }, [channelId, loadingOlder, apply])

  const send = useCallback(
    async (body: string) => {
      apply([await sendMessage(channelId, body)])
    },
    [channelId, apply],
  )

  const edit = useCallback(
    async (messageId: string, body: string) => apply([await editMessage(messageId, body)]),
    [apply],
  )

  const remove = useCallback(async (messageId: string) => apply([await deleteMessage(messageId)]), [apply])

  return { messages, hasOlder, loading, loadingOlder, error, connection, loadOlder, send, edit, remove }
}
