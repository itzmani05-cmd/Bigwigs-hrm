import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { MessageSquare, Paperclip } from 'lucide-react'
import Badge from '../ui/Badge'
import type { Task } from '../../types/api'

const initials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

const assigneeName = (employee: Task['assignees'][number]['employee']) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

const TaskCard = ({ task, onClick }: { task: Task; onClick: () => void }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
  })
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={onClick}
      className="cursor-pointer rounded-lg border border-border-base bg-surface p-3 shadow-sm transition hover:border-primary/40 hover:shadow-md"
    >
      <p className="text-body-semibold text-on-surface">{task.title}</p>
      <div className="mt-2 flex items-center justify-between">
        <Badge status={task.priority} />
        {task.dueDate && (
          <span className="text-caption text-on-surface-variant">{new Date(task.dueDate).toLocaleDateString()}</span>
        )}
      </div>
      <div className="mt-2 flex items-center justify-between">
        <div className="flex -space-x-2">
          {task.assignees.slice(0, 3).map((assignee) => (
            <div
              key={assignee.id}
              title={assigneeName(assignee.employee)}
              className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-surface bg-primary-container text-[10px] font-bold text-on-primary"
            >
              {initials(assigneeName(assignee.employee))}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 text-caption text-on-surface-variant">
          {task._count.comments > 0 && (
            <span className="flex items-center gap-0.5">
              <MessageSquare size={12} />
              {task._count.comments}
            </span>
          )}
          {task._count.attachments > 0 && (
            <span className="flex items-center gap-0.5">
              <Paperclip size={12} />
              {task._count.attachments}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default TaskCard
