import { differenceInMinutes, format, isToday, isYesterday } from 'date-fns'
import { MessageSquare, Paperclip, SendHorizontal } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { formatDate, formatTime } from '../../lib/format'
import type { ChatMessage } from '../../lib/chatMockData'
import Avatar from '../ui/Avatar'

/** Messages from the same person within this window stack under one name. */
const GROUP_WINDOW_MINUTES = 5

const dayLabel = (date: Date) => (isToday(date) ? 'Today' : isYesterday(date) ? 'Yesterday' : formatDate(date))

/** Stable avatar colour per person (not per list position). */
const seedFor = (id: string) => [...id].reduce((sum, char) => sum + char.charCodeAt(0), 0)

interface ChatPanelProps {
  title: string
  subtitle?: string
  /** Icon or avatar shown before the title. */
  leading?: ReactNode
  /** Extra controls on the left of the header, e.g. a "back" button on phones. */
  headerStart?: ReactNode
  messages: ChatMessage[]
  currentUserId: string
  onSend: (text: string) => void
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
  onSend,
  placeholder = 'Write a message…',
  emptyTitle = 'No messages yet',
  emptyHint = 'Start the conversation.',
}: ChatPanelProps) => {
  const [draft, setDraft] = useState('')
  const listRef = useRef<HTMLDivElement>(null)

  // Keep the newest message in view.
  useEffect(() => {
    const list = listRef.current
    if (list) list.scrollTop = list.scrollHeight
  }, [messages])

  const send = () => {
    const text = draft.trim()
    if (!text) return
    onSend(text)
    setDraft('')
  }

  const rows = Math.min(5, Math.max(1, draft.split('\n').length))

  return (
    <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-border-base bg-surface-container-lowest shadow-sm">
      <header className="flex shrink-0 items-center gap-3 border-b border-border-base px-4 py-3">
        {headerStart}
        {leading}
        <div className="min-w-0">
          <h2 className="truncate text-body-semibold text-on-surface">{title}</h2>
          {subtitle && <p className="truncate text-caption text-on-surface-variant">{subtitle}</p>}
        </div>
      </header>

      <div ref={listRef} className="min-h-0 flex-1 overflow-y-auto px-4 py-4" aria-live="polite">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <MessageSquare size={22} />
            </span>
            <p className="text-body-semibold text-on-surface">{emptyTitle}</p>
            <p className="max-w-xs text-sm text-on-surface-variant">{emptyHint}</p>
          </div>
        ) : (
          <ol className="flex flex-col">
            {messages.map((message, index) => {
              const sentAt = new Date(message.sentAt)
              const previous = messages[index - 1]
              const previousAt = previous ? new Date(previous.sentAt) : null
              const newDay = !previousAt || format(previousAt, 'yyyy-MM-dd') !== format(sentAt, 'yyyy-MM-dd')
              const continued =
                !newDay &&
                previous?.authorId === message.authorId &&
                previousAt !== null &&
                differenceInMinutes(sentAt, previousAt) < GROUP_WINDOW_MINUTES
              const mine = message.authorId === currentUserId

              return (
                <li key={message.id}>
                  {newDay && (
                    <div className="my-4 flex items-center gap-3 first:mt-0" role="separator">
                      <span className="h-px flex-1 bg-border-base" />
                      <span className="text-caption font-semibold text-on-surface-variant">{dayLabel(sentAt)}</span>
                      <span className="h-px flex-1 bg-border-base" />
                    </div>
                  )}
                  <div className={`flex gap-2.5 ${mine ? 'flex-row-reverse' : ''} ${continued ? 'mt-1' : 'mt-3'}`}>
                    {mine ? null : continued ? (
                      <span className="w-9 shrink-0" aria-hidden="true" />
                    ) : (
                      <Avatar name={message.authorName} seed={seedFor(message.authorId)} size="sm" />
                    )}
                    <div className={`flex min-w-0 max-w-[75%] flex-col ${mine ? 'items-end' : 'items-start'}`}>
                      {!continued && (
                        <p className="mb-1 flex items-baseline gap-2 text-caption">
                          <span className="font-semibold text-on-surface">{mine ? 'You' : message.authorName}</span>
                          <span className="text-on-surface-variant">{formatTime(sentAt)}</span>
                        </p>
                      )}
                      <p
                        title={continued ? formatTime(sentAt) : undefined}
                        className={`whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2 text-sm ${
                          mine
                            ? 'rounded-tr-md bg-primary text-on-primary'
                            : 'rounded-tl-md bg-surface-container-low text-on-surface'
                        }`}
                      >
                        {message.text}
                      </p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
        )}
      </div>

      <form
        className="flex shrink-0 items-end gap-2 border-t border-border-base p-3"
        onSubmit={(event) => {
          event.preventDefault()
          send()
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
        <label className="sr-only" htmlFor="chat-composer">
          Message
        </label>
        <textarea
          id="chat-composer"
          value={draft}
          rows={rows}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            // Enter sends; Shift+Enter adds a new line.
            if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault()
              send()
            }
          }}
          placeholder={placeholder}
          className="max-h-32 min-h-10 flex-1 resize-none rounded-lg border border-border-base bg-surface px-3 py-2 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          aria-label="Send message"
          className="flex h-10 shrink-0 items-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
        >
          <SendHorizontal size={16} />
          <span className="hidden sm:inline">Send</span>
        </button>
      </form>
    </section>
  )
}

export default ChatPanel
