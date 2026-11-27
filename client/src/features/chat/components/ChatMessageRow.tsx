import { Pencil, Trash2 } from 'lucide-react'
import { memo, useState } from 'react'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import { MESSAGE_MAX_LENGTH, type ChatMessage } from '@/features/chat/api/chat'
import { formatTime } from '@/shared/utils/format'
import Avatar from '@/shared/components/ui/Avatar'

const seedFor = (id: string) => [...id].reduce((sum, char) => sum + char.charCodeAt(0), 0)

interface ChatMessageRowProps {
  message: ChatMessage
  /** First message of a new calendar day: the day separator is drawn by the parent. */
  continued: boolean
  mine: boolean
  canEdit: boolean
  canDelete: boolean
  editing: boolean
  onStartEdit: (messageId: string) => void
  onStopEdit: () => void
  onSaveEdit: (message: ChatMessage, text: string) => Promise<void>
  onRemove: (message: ChatMessage) => void
}

/**
 * One chat message. Memoized, and it owns its own edit draft, so typing in the
 * composer or editing one message never re-renders the rest of a long thread.
 */
const ChatMessageRow = memo(function ChatMessageRow({
  message,
  continued,
  mine,
  canEdit,
  canDelete,
  editing,
  onStartEdit,
  onStopEdit,
  onSaveEdit,
  onRemove,
}: ChatMessageRowProps) {
  const [editDraft, setEditDraft] = useState('')
  const [savingEdit, setSavingEdit] = useState(false)
  const sentAt = new Date(message.createdAt)
  const deleted = Boolean(message.deletedAt)

  const startEdit = () => {
    setEditDraft(message.body ?? '')
    onStartEdit(message.id)
  }

  const saveEdit = async () => {
    const text = editDraft.trim()
    if (!text || savingEdit) return
    setSavingEdit(true)
    try {
      await onSaveEdit(message, text)
    } finally {
      setSavingEdit(false)
    }
  }

  return (
    <div className={`group flex gap-2.5 ${mine ? 'flex-row-reverse' : ''} ${continued ? 'mt-1' : 'mt-3'}`}>
      {mine ? null : continued ? (
        <span className="w-9 shrink-0" aria-hidden="true" />
      ) : (
        <Avatar
          name={message.author.name}
          src={employeePhotoSrc(message.author.employeeId, message.author.profilePhotoUrl)}
          seed={seedFor(message.author.id)}
          size="sm"
        />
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
                if (event.key === 'Escape') onStopEdit()
                if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                  event.preventDefault()
                  void saveEdit()
                }
              }}
              className="w-full resize-none rounded-control border border-primary bg-surface px-3 py-2 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
              aria-label="Edit message"
            />
            <div className="mt-1 flex justify-end gap-2 text-caption">
              <button
                type="button"
                onClick={onStopEdit}
                className="rounded-control px-2 py-1 font-semibold text-on-surface-variant hover:bg-surface-container-low"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void saveEdit()}
                disabled={!editDraft.trim() || savingEdit}
                className="rounded-control bg-primary px-2 py-1 font-semibold text-on-primary disabled:opacity-50"
              >
                {savingEdit ? 'Saving…' : 'Save'}
              </button>
            </div>
          </div>
        ) : (
          <div className={`flex items-center gap-1 ${mine ? 'flex-row-reverse' : ''}`}>
            {deleted ? (
              <p className="rounded-bubble border border-dashed border-border-base px-3.5 py-2 text-sm italic text-on-surface-variant">
                This message was deleted
              </p>
            ) : (
              <p
                title={continued ? formatTime(sentAt) : undefined}
                className={`whitespace-pre-wrap break-words rounded-bubble px-3.5 py-2 text-sm ${
                  mine
                    ? 'rounded-tr-md bg-primary text-on-primary'
                    : 'rounded-tl-md bg-surface-container-low text-on-surface'
                }`}
              >
                {message.body}
              </p>
            )}
            {(canEdit || canDelete) && (
              <span className="flex shrink-0 gap-0.5 opacity-0 transition group-hover:opacity-100 focus-within:opacity-100">
                {canEdit && (
                  <button
                    type="button"
                    onClick={startEdit}
                    className="rounded-control p-1 text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                    aria-label="Edit message"
                  >
                    <Pencil size={14} />
                  </button>
                )}
                {canDelete && (
                  <button
                    type="button"
                    onClick={() => onRemove(message)}
                    className="rounded-control p-1 text-on-surface-variant hover:bg-danger/10 hover:text-danger-text"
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
  )
})

export default ChatMessageRow
