import { Paperclip, SendHorizontal } from 'lucide-react'
import { useState } from 'react'
import { toastApiError } from '@/shared/api/client'
import { MESSAGE_MAX_LENGTH } from '@/features/chat/api/chat'

const COUNTER_FROM = MESSAGE_MAX_LENGTH - 500

/**
 * The message box. It owns the draft so each keystroke re-renders only this
 * form, not the (possibly long) message list above it.
 */
const ChatComposer = ({ onSend, placeholder }: { onSend: (text: string) => Promise<void>; placeholder: string }) => {
  const [draft, setDraft] = useState('')
  const [sending, setSending] = useState(false)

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

  const rows = Math.min(5, Math.max(1, draft.split('\n').length))
  const tooLong = draft.length > MESSAGE_MAX_LENGTH

  return (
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
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control text-on-surface-variant disabled:cursor-not-allowed disabled:opacity-50"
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
          className="max-h-32 min-h-10 resize-none rounded-control border border-border-base bg-surface px-3 py-2 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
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
        className="flex h-10 shrink-0 items-center gap-1.5 rounded-control bg-primary px-4 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
      >
        <SendHorizontal size={16} />
        <span className="hidden sm:inline">{sending ? 'Sending…' : 'Send'}</span>
      </button>
    </form>
  )
}

export default ChatComposer
