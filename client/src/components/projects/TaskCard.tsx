import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { CalendarDays, CheckCircle2, Flag, MessageSquare, Paperclip } from 'lucide-react'
import { daysFromToday, formatShortDate } from '../team/teamFormat'
import Avatar from '../ui/Avatar'
import type { Task } from '../../types/api'
import { employeePhotoSrc } from '../../lib/employeePhoto'

const assigneeName = (employee: Task['assignees'][number]['employee']) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

/** Left accent + flag color per priority. */
const PRIORITY_STYLE: Record<string, { bar: string; text: string }> = {
  URGENT: { bar: 'bg-danger', text: 'text-danger-text' },
  HIGH: { bar: 'bg-warning', text: 'text-warning-text' },
  MEDIUM: { bar: 'bg-info', text: 'text-info-text' },
  LOW: { bar: 'bg-outline-variant', text: 'text-on-surface-variant' },
}

const DueChip = ({ dueDate, done }: { dueDate: string; done: boolean }) => {
  const key = dueDate.slice(0, 10)
  const days = daysFromToday(key)
  const tone = done
    ? 'bg-surface-container-high text-on-surface-variant'
    : days < 0
      ? 'bg-danger/10 text-danger-text'
      : days <= 2
        ? 'bg-warning/10 text-warning-text'
        : 'bg-surface-container-high text-on-surface-variant'
  const label = !done && days < 0 ? `${formatShortDate(key)} · ${-days}d late` : days === 0 && !done ? 'Today' : formatShortDate(key)
  return (
    <span className={`flex items-center gap-1 rounded-control px-1.5 py-0.5 text-[11px] font-semibold ${tone}`}>
      <CalendarDays size={12} />
      {label}
    </span>
  )
}

interface TaskCardViewProps {
  task: Task
  /** Task sits in a "done" column — shown muted with a check. */
  done?: boolean
  /** Rendered in the drag overlay (lifted look). */
  lifted?: boolean
}

/** Presentational card, shared by the sortable card and the drag overlay. */
export const TaskCardView = ({ task, done = false, lifted = false }: TaskCardViewProps) => {
  const priority = PRIORITY_STYLE[task.priority] ?? PRIORITY_STYLE.LOW
  const extraAssignees = task.assignees.length - 3

  return (
    <div
      className={`relative overflow-hidden rounded-control border bg-surface-container-lowest p-3 pl-4 transition ${
        lifted
          ? 'rotate-2 cursor-grabbing border-primary/40 shadow-xl'
          : 'border-outline-variant shadow-sm hover:border-primary/40 hover:shadow-md'
      }`}
    >
      <span className={`absolute inset-y-0 left-0 w-1 ${done ? 'bg-success' : priority.bar}`} aria-hidden="true" />

      <div className="flex items-start gap-1.5">
        {done && <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-success-text" aria-label="Done" />}
        <p
          className={`line-clamp-2 text-sm font-semibold leading-snug ${
            done ? 'text-on-surface-variant line-through decoration-on-surface-variant/40' : 'text-on-surface'
          }`}
        >
          {task.title}
        </p>
      </div>

      {task.description && !done && (
        <p className="mt-1 line-clamp-1 text-xs text-on-surface-variant">{task.description}</p>
      )}

      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
        <span className={`flex items-center gap-1 text-[11px] font-semibold uppercase ${priority.text}`}>
          <Flag size={11} />
          {task.priority.toLowerCase()}
        </span>
        {task.dueDate && <DueChip dueDate={task.dueDate} done={done} />}
      </div>

      {(task.assignees.length > 0 || task._count.comments > 0 || task._count.attachments > 0) && (
        <div className="mt-2.5 flex items-center justify-between border-t border-border-base pt-2.5">
          <div className="flex -space-x-1.5">
            {task.assignees.slice(0, 3).map((assignee, index) => (
              <span
                key={assignee.id}
                title={assigneeName(assignee.employee)}
                className="rounded-full ring-2 ring-surface-container-lowest"
              >
                <Avatar name={assigneeName(assignee.employee)} src={employeePhotoSrc(assignee.employee.id, assignee.employee.profilePhotoUrl)} seed={index} size="sm" className="h-6 w-6 text-[11px]" />
              </span>
            ))}
            {extraAssignees > 0 && (
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-surface-container-high text-[11px] font-bold text-on-surface-variant ring-2 ring-surface-container-lowest">
                +{extraAssignees}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2.5 text-xs text-on-surface-variant">
            {task._count.comments > 0 && (
              <span className="flex items-center gap-0.5" title="Comments">
                <MessageSquare size={12} />
                {task._count.comments}
              </span>
            )}
            {task._count.attachments > 0 && (
              <span className="flex items-center gap-0.5" title="Attachments">
                <Paperclip size={12} />
                {task._count.attachments}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

const TaskCard = ({ task, done, onClick }: { task: Task; done?: boolean; onClick: () => void }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
  })

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      {...attributes}
      {...listeners}
      onClick={onClick}
      className={`cursor-grab rounded-control focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 active:cursor-grabbing ${
        isDragging ? 'opacity-40 [&>div]:border-dashed [&>div]:border-primary/50 [&>div]:shadow-none' : ''
      }`}
    >
      <TaskCardView task={task} done={done} />
    </div>
  )
}

export default TaskCard
