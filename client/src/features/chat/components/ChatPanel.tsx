import { differenceInMinutes, format, isToday, isYesterday } from 'date-fns'
import { MessageSquare } from 'lucide-react'
import { useCallback, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useConfirm } from '@/shared/context/confirmContext'
import { toastApiError } from '@/shared/api/client'
import type { ChatMessage } from '@/features/chat/api/chat'
import { formatDate } from '@/shared/utils/format'
import { ChatSkeleton } from '@/shared/components/ui/Skeleton'
import type { ConnectionState } from '@/features/chat/hooks/useChatChannel'
import ChatComposer from './ChatComposer'
import ChatMessageRow from './ChatMessageRow'

const GROUP_WINDOW_MINUTES = 5
const NEAR_BOTTOM_PX = 120
const LOAD_OLDER_THRESHOLD_PX = 80

const dayLabel = (date: Date) => (isToday(date) ? 'Today' : isYesterday(date) ? 'Yesterday' : formatDate(date))

const CONNECTION_LABEL: Record<ConnectionState, string | null> = {
  connecting: 'Connecting…',
  live: null,
  reconnecting: 'Reconnecting…',
}

interface ChatPanelProps {
  title: string
  subtitle?: string
  leading?: ReactNode
  headerStart?: ReactNode
  messages: ChatMessage[]
  currentUserId: string
  loading?: boolean
  hasOlder?: boolean
  loadingOlder?: boolean
  connection?: ConnectionState
  canPost?: boolean
  canModerate?: boolean
  onSend: (text: string) => Promise<void>
  onEdit?: (messageId: string, text: string) => Promise<void>
  onDelete?: (messageId: string) => Promise<void>
  onLoadOlder?: () => void
  placeholder?: string
  emptyTitle?: string
  emptyHint?: string
}

const ChatPanel = ({
  title,
  subtitle,
  leading,
  headerStart,
  messages,
  currentUserId,
  loading = false,
  hasOlder = false,
  loadingOlder = false,
  connection = 'live',
  canPost = true,
  canModerate = false,
  onSend,
  onEdit,
  onDelete,
  onLoadOlder,
  placeholder = 'Write a message…',
  emptyTitle = 'No messages yet',
  emptyHint = 'Start the conversation.',
}: ChatPanelProps) => {
  const confirm = useConfirm()
  const [editingId, setEditingId] = useState<string | null>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const snapshot = useRef({ firstId: '', lastId: '', scrollHeight: 0, nearBottom: true })

  useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return
    const firstId = messages[0]?.id ?? ''
    const last = messages.at(-1)
    const lastId = last?.id ?? ''
    const previous = snapshot.current

    if (previous.firstId && firstId !== previous.firstId && lastId === previous.lastId) {
      list.scrollTop += list.scrollHeight - previous.scrollHeight
    } else if (
      lastId !== previous.lastId &&
      (previous.nearBottom || last?.author.id === currentUserId || !previous.lastId)
    ) {
      list.scrollTop = list.scrollHeight
    }

    snapshot.current = {
      firstId,
      lastId,
      scrollHeight: list.scrollHeight,
      nearBottom: list.scrollHeight - list.scrollTop - list.clientHeight < NEAR_BOTTOM_PX,
    }
  }, [messages, currentUserId])

  const onScroll = () => {
    const list = listRef.current
    if (!list) return
    snapshot.current.nearBottom = list.scrollHeight - list.scrollTop - list.clientHeight < NEAR_BOTTOM_PX
    snapshot.current.scrollHeight = list.scrollHeight
    if (list.scrollTop < LOAD_OLDER_THRESHOLD_PX && hasOlder && !loadingOlder) onLoadOlder?.()
  }

  const saveEdit = useCallback(
    async (message: ChatMessage, text: string) => {
      if (!onEdit) return
      if (text === message.body) {
        setEditingId(null)
        return
      }
      try {
        await onEdit(message.id, text)
        setEditingId(null)
      } catch (error) {
        toastApiError(error, 'Could not edit the message.')
      }
    },
    [onEdit],
  )

  const remove = useCallback(
    async (message: ChatMessage) => {
      if (!onDelete) return
      const mine = message.author.id === currentUserId
      const ok = await confirm({
        title: 'Delete this message?',
        message: mine
          ? 'Everyone in the conversation will see that a message was deleted.'
          : `This removes ${message.author.name}'s message for everyone.`,
        confirmLabel: 'Delete',
      })
      if (!ok) return
      try {
        await onDelete(message.id)
      } catch (error) {
        toastApiError(error, 'Could not delete the message.')
      }
    },
    [onDelete, confirm, currentUserId],
  )

  const stopEdit = useCallback(() => setEditingId(null), [])

  // Day separators and "same author within 5 minutes" grouping, worked out once
  // per message list instead of on every render.
  const layout = useMemo(
    () =>
      messages.map((message, index) => {
        const sentAt = new Date(message.createdAt)
        const previous = messages[index - 1]
        const previousAt = previous ? new Date(previous.createdAt) : null
        const newDay = !previousAt || format(previousAt, 'yyyy-MM-dd') !== format(sentAt, 'yyyy-MM-dd')
        const continued =
          !newDay &&
          previous?.author.id === message.author.id &&
          previousAt !== null &&
          differenceInMinutes(sentAt, previousAt) < GROUP_WINDOW_MINUTES
        return { newDay, continued, sentAt }
      }),
    [messages],
  )

  const connectionLabel = CONNECTION_LABEL[connection]

  return (
    <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-surface border border-border-base bg-surface-container-lowest shadow-sm">
      <header className="flex shrink-0 items-center gap-3 border-b border-border-base px-4 py-3">
        {headerStart}
        {leading}
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-body-semibold text-on-surface">{title}</h2>
          {subtitle && <p className="truncate text-caption text-on-surface-variant">{subtitle}</p>}
        </div>
        {connectionLabel && (
          <span className="flex shrink-0 items-center gap-1.5 text-caption text-on-surface-variant" role="status">
            <span className="h-2 w-2 animate-pulse rounded-full bg-warning" />
            {connectionLabel}
          </span>
        )}
      </header>

      <div
        ref={listRef}
        onScroll={onScroll}
        className="slim-scrollbar min-h-0 flex-1 overflow-y-auto px-4 py-4"
        aria-live="polite"
      >
        {loading ? (
          <ChatSkeleton />
        ) : messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <MessageSquare size={22} />
            </span>
            <p className="text-body-semibold text-on-surface">{emptyTitle}</p>
            <p className="max-w-xs text-sm text-on-surface-variant">{emptyHint}</p>
          </div>
        ) : (
          <>
            {hasOlder && (
              <div className="mb-3 flex justify-center">
                <button
                  type="button"
                  onClick={onLoadOlder}
                  disabled={loadingOlder}
                  className="rounded-full border border-border-base px-3 py-1 text-caption font-semibold text-on-surface-variant transition hover:bg-surface-container-low disabled:opacity-60"
                >
                  {loadingOlder ? 'Loading…' : 'Load older messages'}
                </button>
              </div>
            )}
            <ol className="flex flex-col">
              {messages.map((message, index) => {
                const { newDay, continued, sentAt } = layout[index]
                const mine = message.author.id === currentUserId
                const deleted = Boolean(message.deletedAt)

                return (
                  <li key={message.id}>
                    {newDay && (
                      <div className="my-4 flex items-center gap-3 first:mt-0" role="separator">
                        <span className="h-px flex-1 bg-border-base" />
                        <span className="text-caption font-semibold text-on-surface-variant">{dayLabel(sentAt)}</span>
                        <span className="h-px flex-1 bg-border-base" />
                      </div>
                    )}
                    <ChatMessageRow
                      message={message}
                      continued={continued}
                      mine={mine}
                      canEdit={mine && !deleted && canPost && Boolean(onEdit)}
                      canDelete={!deleted && Boolean(onDelete) && (mine || canModerate)}
                      editing={editingId === message.id}
                      onStartEdit={setEditingId}
                      onStopEdit={stopEdit}
                      onSaveEdit={saveEdit}
                      onRemove={remove}
                    />
                  </li>
                )
              })}
            </ol>
          </>
        )}
      </div>

      {canPost ? (
        <ChatComposer onSend={onSend} placeholder={placeholder} />
      ) : (
        <p className="shrink-0 border-t border-border-base p-3 text-center text-sm text-on-surface-variant">
          You can read this conversation but don't have permission to post.
        </p>
      )}
    </section>
  )
}

export default ChatPanel
