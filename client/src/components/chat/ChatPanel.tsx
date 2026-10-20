import { differenceInMinutes, format, isToday, isYesterday } from 'date-fns'
import { MessageSquare, Paperclip, Pencil, SendHorizontal, Trash2 } from 'lucide-react'
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { useConfirm } from '../../context/confirmContext'
import { toastApiError } from '../../lib/api'
import { MESSAGE_MAX_LENGTH, type ChatMessage } from '../../lib/chatApi'
import { formatDate, formatTime } from '../../lib/format'
import Avatar from '../ui/Avatar'
import { ChatSkeleton } from '../ui/Skeleton'
import type { ConnectionState } from './useChatChannel'
import { employeePhotoSrc } from '../../lib/employeePhoto'

const GROUP_WINDOW_MINUTES = 5
const NEAR_BOTTOM_PX = 120
const LOAD_OLDER_THRESHOLD_PX = 80
const COUNTER_FROM = MESSAGE_MAX_LENGTH - 500

const dayLabel = (date: Date) => (isToday(date) ? 'Today' : isYesterday(date) ? 'Yesterday' : formatDate(date))

const seedFor = (id: string) => [...id].reduce((sum, char) => sum + char.charCodeAt(0), 0)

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
  const [draft, setDraft] = useState('')
  const [sending, setSending] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editDraft, setEditDraft] = useState('')
  const [savingEdit, setSavingEdit] = useState(false)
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
    } else if (lastId !== previous.lastId && (previous.nearBottom || last?.author.id === currentUserId || !previous.lastId)) {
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

  const send = async () => {
    const text = draft.trim()
    if (!text || sending) return
    setSending(true)
    try {
      await onSend(text)
      setDraft('')
    } catch (error) {
      toastApiError(error, 'Message not sent. Please try again.')
    } finally {
      setSending(false)
    }
  }

  const startEdit = (message: ChatMessage) => {
    setEditingId(message.id)
    setEditDraft(message.body ?? '')
  }

  const saveEdit = async (message: ChatMessage) => {
    const text = editDraft.trim()
    if (!onEdit || !text || savingEdit) return
    if (text === message.body) {
      setEditingId(null)
      return
    }
    setSavingEdit(true)
    try {
      await onEdit(message.id, text)
      setEditingId(null)
    } catch (error) {
      toastApiError(error, 'Could not edit the message.')
    } finally {
      setSavingEdit(false)
    }
  }

  const remove = async (message: ChatMessage) => {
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
  }

  const rows = Math.min(5, Math.max(1, draft.split('\n').length))
  const connectionLabel = CONNECTION_LABEL[connection]
  const tooLong = draft.length > MESSAGE_MAX_LENGTH

  return (
    <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-border-base bg-surface-container-lowest shadow-sm">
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

      <div ref={listRef} onScroll={onScroll} className="min-h-0 flex-1 overflow-y-auto px-4 py-4" aria-live="polite">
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
                const sentAt = new Date(message.createdAt)
                const previous = messages[index - 1]
                const previousAt = previous ? new Date(previous.createdAt) : null
                const newDay = !previousAt || format(previousAt, 'yyyy-MM-dd') !== format(sentAt, 'yyyy-MM-dd')
                const continued =
                  !newDay &&
                  previous?.author.id === message.author.id &&
                  previousAt !== null &&
                  differenceInMinutes(sentAt, previousAt) < GROUP_WINDOW_MINUTES
                const mine = message.author.id === currentUserId
                const deleted = Boolean(message.deletedAt)
                const editing = editingId === message.id
                const canEditThis = mine && !deleted && canPost && Boolean(onEdit)
                const canDeleteThis = !deleted && Boolean(onDelete) && (mine || canModerate)

                return (
                  <li key={message.id}>
                    {newDay && (
                      <div className="my-4 flex items-center gap-3 first:mt-0" role="separator">
                        <span className="h-px flex-1 bg-border-base" />
                        <span className="text-caption font-semibold text-on-surface-variant">{dayLabel(sentAt)}</span>
                        <span className="h-px flex-1 bg-border-base" />
                      </div>
                    )}
                    <div className={`group flex gap-2.5 ${mine ? 'flex-row-reverse' : ''} ${continued ? 'mt-1' : 'mt-3'}`}>
                      {mine ? null : continued ? (
                        <span className="w-9 shrink-0" aria-hidden="true" />
                      ) : (
                        <Avatar name={message.author.name} src={employeePhotoSrc(message.author.employeeId, message.author.profilePhotoUrl)} seed={seedFor(message.author.id)} size="sm" />
                      )}
                      <div className={`flex min-w-0 max-w-[75%] flex-col ${mine ? 'items-end' : 'items-start'}`}>
                        {!continued && (
                          <p className="mb-1 flex items-baseline gap-2 text-caption">
                            <span className="font-semibold text-on-surface">{mine ? 'You' : message.author.name}</span>
                            <span className="text-on-surface-variant">{formatTime(sentAt)}</span>
                          </p>
                        )}

                        {editing ? (
                          <div className="w-full min-w-64">
                            <textarea
                              value={editDraft}
                              autoFocus
                              rows={Math.min(6, Math.max(2, editDraft.split('\n').length))}
                              maxLength={MESSAGE_MAX_LENGTH}
                              onChange={(event) => setEditDraft(event.target.value)}
                              onKeyDown={(event) => {
                                if (event.key === 'Escape') setEditingId(null)
                                if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                                  event.preventDefault()
                                  void saveEdit(message)
                                }
                              }}
                              className="w-full resize-none rounded-lg border border-primary bg-surface px-3 py-2 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
                              aria-label="Edit message"
                            />
                            <div className="mt-1 flex justify-end gap-2 text-caption">
                              <button
                                type="button"
                                onClick={() => setEditingId(null)}
                                className="rounded-md px-2 py-1 font-semibold text-on-surface-variant hover:bg-surface-container-low"
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                onClick={() => void saveEdit(message)}
                                disabled={!editDraft.trim() || savingEdit}
                                className="rounded-lg bg-primary px-2 py-1 font-semibold text-on-primary disabled:opacity-50"
                              >
                                {savingEdit ? 'Saving…' : 'Save'}
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className={`flex items-center gap-1 ${mine ? 'flex-row-reverse' : ''}`}>
                            {deleted ? (
                              <p className="rounded-2xl border border-dashed border-border-base px-3.5 py-2 text-sm italic text-on-surface-variant">
                                This message was deleted
                              </p>
                            ) : (
                              <p
                                title={continued ? formatTime(sentAt) : undefined}
                                className={`whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2 text-sm ${
                                  mine ? 'rounded-tr-md bg-primary text-on-primary' : 'rounded-tl-md bg-surface-container-low text-on-surface'
                                }`}
                              >
                                {message.body}
                              </p>
                            )}
                            {(canEditThis || canDeleteThis) && (
                              <span className="flex shrink-0 gap-0.5 opacity-0 transition group-hover:opacity-100 focus-within:opacity-100">
                                {canEditThis && (
                                  <button
                                    type="button"
                                    onClick={() => startEdit(message)}
                                    className="rounded-md p-1 text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                                    aria-label="Edit message"
                                  >
                                    <Pencil size={14} />
                                  </button>
                                )}
                                {canDeleteThis && (
                                  <button
                                    type="button"
                                    onClick={() => void remove(message)}
                                    className="rounded-md p-1 text-on-surface-variant hover:bg-danger/10 hover:text-danger-text"
                                    aria-label="Delete message"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                )}
                              </span>
                            )}
                          </div>
                        )}

                        {message.editedAt && !deleted && !editing && (
                          <span className="mt-0.5 text-[11px] text-on-surface-variant">edited</span>
                        )}
                      </div>
                    </div>
                  </li>
                )
              })}
            </ol>
          </>
        )}
      </div>

      {canPost ? (
        <form
          className="flex shrink-0 items-end gap-2 border-t border-border-base p-3"
          onSubmit={(event) => {
            event.preventDefault()
            void send()
          }}
        >
          <button
            type="button"
            disabled
            title="Attachments are coming soon"
            aria-label="Attach a file (coming soon)"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-on-surface-variant disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Paperclip size={18} />
          </button>
          <div className="flex min-w-0 flex-1 flex-col">
            <label className="sr-only" htmlFor="chat-composer">
              Message
            </label>
            <textarea
              id="chat-composer"
              value={draft}
              rows={rows}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                  event.preventDefault()
                  void send()
                }
              }}
              placeholder={placeholder}
              className="max-h-32 min-h-10 resize-none rounded-lg border border-border-base bg-surface px-3 py-2 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            {draft.length > COUNTER_FROM && (
              <span className={`mt-1 self-end text-caption ${tooLong ? 'text-danger-text' : 'text-on-surface-variant'}`}>
                {draft.length}/{MESSAGE_MAX_LENGTH}
              </span>
            )}
          </div>
          <button
            type="submit"
            disabled={!draft.trim() || sending || tooLong}
            aria-label="Send message"
            className="flex h-10 shrink-0 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
          >
            <SendHorizontal size={16} />
            <span className="hidden sm:inline">{sending ? 'Sending…' : 'Send'}</span>
          </button>
        </form>
      ) : (
        <p className="shrink-0 border-t border-border-base p-3 text-center text-sm text-on-surface-variant">
          You can read this conversation but don't have permission to post.
        </p>
      )}
    </section>
  )
}

export default ChatPanel
