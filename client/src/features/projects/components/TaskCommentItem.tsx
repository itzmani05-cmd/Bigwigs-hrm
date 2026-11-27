import { useTaskComments } from '@/features/projects/hooks/useTaskComments'
import { initials, personName } from '@/features/projects/utils/taskDisplay'
import AvatarPhoto from '@/shared/components/ui/AvatarPhoto'
import { inputClass } from '@/shared/components/ui/formStyles'
import type { TaskComment } from '@/shared/types/api'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import { formatDateTime } from '@/shared/utils/format'
import { Check, Pencil, Trash2 } from 'lucide-react'

type Props = {
  comment: TaskComment
  isOwnComment: boolean
  thread: ReturnType<typeof useTaskComments>
}

const TaskCommentItem = ({ comment, isOwnComment, thread }: Props) => {
  const {
    editingCommentId,
    setEditingCommentId,
    editingCommentText,
    setEditingCommentText,
    editCommentMutation,
    deleteCommentMutation,
  } = thread
  const isEditing = editingCommentId === comment.id

  return (
    <div className="flex gap-2">
      <div className="relative flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary-container text-[11px] font-bold text-on-primary">
        {initials(personName(comment.author))}
        <AvatarPhoto src={employeePhotoSrc(comment.author.id, comment.author.profilePhotoUrl)} />
      </div>
      <div className="flex-1 rounded-control bg-surface-container-low px-3 py-2">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold text-on-surface">{personName(comment.author)}</p>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-on-surface-variant">
              {formatDateTime(comment.createdAt)}
              {comment.updatedAt !== comment.createdAt && ' (edited)'}
            </span>
            {isOwnComment && !isEditing && (
              <button
                type="button"
                onClick={() => {
                  setEditingCommentId(comment.id)
                  setEditingCommentText(comment.content)
                }}
                className="text-on-surface-variant hover:text-primary"
                aria-label="Edit comment"
              >
                <Pencil size={12} />
              </button>
            )}
            <button
              type="button"
              onClick={() => deleteCommentMutation.mutate(comment.id)}
              className="text-on-surface-variant hover:text-danger-text"
              aria-label="Delete comment"
            >
              <Trash2 size={12} />
            </button>
          </div>
        </div>
        {isEditing ? (
          <form
            className="mt-1 flex items-center gap-2"
            onSubmit={(event) => {
              event.preventDefault()
              if (editingCommentText.trim()) {
                editCommentMutation.mutate({ commentId: comment.id, content: editingCommentText.trim() })
              }
            }}
          >
            <input
              autoFocus
              value={editingCommentText}
              onChange={(event) => setEditingCommentText(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') setEditingCommentId(null)
              }}
              className={`${inputClass} py-1.5`}
            />
            <button
              type="submit"
              disabled={!editingCommentText.trim() || editCommentMutation.isPending}
              className="shrink-0 rounded-control bg-primary p-1.5 text-on-primary transition hover:bg-primary-container disabled:opacity-50"
              aria-label="Save comment"
            >
              <Check size={14} />
            </button>
          </form>
        ) : (
          <p className="mt-1 whitespace-pre-wrap text-sm text-on-surface">{comment.content}</p>
        )}
      </div>
    </div>
  )
}

export default TaskCommentItem
