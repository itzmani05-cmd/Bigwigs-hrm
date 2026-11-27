import TaskCommentItem from './TaskCommentItem'
import { useTaskComments } from '@/features/projects/hooks/useTaskComments'
import { inputClass } from '@/shared/components/ui/formStyles'
import { ListSkeleton } from '@/shared/components/ui/Skeleton'
import { EmptyState } from '@/shared/components/ui/States'
import { Send } from 'lucide-react'

type Props = {
  thread: ReturnType<typeof useTaskComments>
  /** The signed-in employee, who may edit their own comments. */
  employeeId: string | null | undefined
}

const TaskComments = ({ thread, employeeId }: Props) => {
  const { comments, commentText, setCommentText, addCommentMutation } = thread

  return (
    <div>
      <p className="mb-2 text-label-caps uppercase text-on-surface-variant">Comments</p>
      <div className="space-y-3">
        {!comments ? (
          <ListSkeleton rows={2} label="Loading comments" />
        ) : comments.length === 0 ? (
          <EmptyState message="No comments yet." />
        ) : (
          comments.map((comment) => (
            <TaskCommentItem
              key={comment.id}
              comment={comment}
              isOwnComment={Boolean(employeeId) && comment.author.id === employeeId}
              thread={thread}
            />
          ))
        )}
      </div>
      <form
        className="mt-3 flex items-center gap-2"
        onSubmit={(event) => {
          event.preventDefault()
          if (commentText.trim()) addCommentMutation.mutate(commentText.trim())
        }}
      >
        <input
          value={commentText}
          onChange={(event) => setCommentText(event.target.value)}
          placeholder="Add a comment..."
          className={inputClass}
        />
        <button
          type="submit"
          disabled={!commentText.trim() || addCommentMutation.isPending}
          className="shrink-0 rounded-control bg-primary p-2 text-on-primary transition hover:bg-primary-container disabled:opacity-50"
          aria-label="Send comment"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  )
}

export default TaskComments
