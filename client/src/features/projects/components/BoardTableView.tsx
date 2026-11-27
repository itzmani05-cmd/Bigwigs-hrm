import { AnimatePresence, m } from 'motion/react'
import { CalendarDays, ChevronRight, MessageSquare, Plus } from 'lucide-react'
import { useRef, useState } from 'react'
import type { BoardGroup, Task } from '@/shared/types/api'
import AvatarPhoto from '@/shared/components/ui/AvatarPhoto'
import { duration, ease } from '@/shared/utils/motion'
import RowMenu from '@/shared/components/ui/RowMenu'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'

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

const PRIORITY_STYLES: Record<string, { label: string; pill: string; dot: string }> = {
  LOW: { label: 'Low', pill: 'bg-on-surface-variant/10 text-on-surface-variant', dot: 'bg-outline' },
  MEDIUM: { label: 'Medium', pill: 'bg-primary/10 text-primary', dot: 'bg-primary' },
  HIGH: { label: 'High', pill: 'bg-warning/15 text-warning-text', dot: 'bg-warning' },
  URGENT: { label: 'Urgent', pill: 'bg-danger/10 text-danger-text', dot: 'bg-danger' },
}
const priorityStyle = (priority: string) =>
  PRIORITY_STYLES[priority] ?? {
    label: priority,
    pill: 'bg-on-surface-variant/10 text-on-surface-variant',
    dot: 'bg-outline',
  }

const FALLBACK_DOT = ['var(--chart-2)', 'var(--accent)', 'var(--warning-dot)', 'var(--success-dot)']
const groupDot = (group: BoardGroup, index: number) =>
  group.color ?? (group.isDone ? 'var(--success-dot)' : FALLBACK_DOT[index % FALLBACK_DOT.length])

const shortDate = (value: string) => new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
const dateInputValue = (value: string | null) => (value ? value.slice(0, 10) : '')

const COLUMNS = 'grid grid-cols-[minmax(220px,1fr)_110px_110px_140px_190px_44px] items-center gap-x-4'

const AssigneeStack = ({ assignees }: { assignees: Task['assignees'] }) =>
  assignees.length === 0 ? (
    <span className="text-xs text-outline">—</span>
  ) : (
    <div className="flex -space-x-2">
      {assignees.slice(0, 3).map((assignee) => (
        <div
          key={assignee.id}
          title={assigneeName(assignee.employee)}
          className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border-2 border-surface-container-lowest bg-primary/15 text-[11px] font-bold text-primary"
        >
          {initials(assigneeName(assignee.employee))}
          <AvatarPhoto src={employeePhotoSrc(assignee.employee.id, assignee.employee.profilePhotoUrl)} />
        </div>
      ))}
      {assignees.length > 3 && (
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-surface-container-lowest bg-page text-[11px] font-semibold text-on-surface-variant">
          +{assignees.length - 3}
        </span>
      )}
    </div>
  )

const DueDate = ({
  task,
  done,
  canEdit,
  onChange,
}: {
  task: Task
  done: boolean
  canEdit: boolean
  onChange: (date: string | null) => void
}) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const open = () => {
    try {
      inputRef.current?.showPicker()
    } catch {
      inputRef.current?.focus()
    }
  }
  const overdue =
    Boolean(task.dueDate) && !done && new Date(task.dueDate as string).getTime() < new Date().setHours(0, 0, 0, 0)

  const chip = task.dueDate ? (
    <span className={`text-sm ${overdue ? 'font-medium text-danger-text' : 'text-on-surface'}`}>
      {overdue ? `Overdue · ${shortDate(task.dueDate)}` : shortDate(task.dueDate)}
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 rounded-control border border-dashed border-outline-variant px-2.5 py-1 text-xs font-medium text-on-surface-variant">
      <CalendarDays size={13} /> Set date
    </span>
  )

  if (!canEdit) return task.dueDate ? chip : <span className="text-sm text-outline">—</span>
  return (
    <span className="relative inline-block">
      <button
        type="button"
        onClick={open}
        className="rounded-control transition hover:opacity-80"
        aria-label={task.dueDate ? 'Change due date' : 'Set due date'}
      >
        {chip}
      </button>
      <input
        ref={inputRef}
        type="date"
        tabIndex={-1}
        aria-hidden="true"
        value={dateInputValue(task.dueDate)}
        onChange={(event) => onChange(event.target.value || null)}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
      />
    </span>
  )
}

const Timeline = ({ task, done }: { task: Task; done: boolean }) => {
  if (!task.startDate || !task.dueDate) return <span className="text-sm text-on-surface-variant">Not scheduled</span>
  const start = new Date(task.startDate).getTime()
  const due = new Date(task.dueDate).getTime()
  const span = Math.max(due - start, 1)
  const elapsed = Math.min(Math.max((Date.now() - start) / span, 0), 1)
  const late = !done && Date.now() > due
  return (
    <div>
      <div className="relative h-1.5 overflow-hidden rounded-full bg-page">
        <div
          className={`absolute inset-y-0 rounded-full ${done ? 'bg-success' : late ? 'bg-danger' : 'bg-accent'}`}
          style={{ left: '0%', width: `${done ? 100 : Math.max(elapsed * 100, 6)}%` }}
        />
      </div>
      <p className="mt-1 text-[11px] text-on-surface-variant">
        {shortDate(task.startDate)} → {shortDate(task.dueDate)}
      </p>
    </div>
  )
}

const GroupCard = ({
  group,
  index,
  tasks,
  onTaskClick,
  onAddTask,
  canCreateTask,
  canUpdateTask,
  canDeleteTask,
  canManageGroup,
  onToggleDone,
  onSetDueDate,
  onDeleteTask,
  onRenameGroup,
  onDeleteGroup,
  onMoveGroup,
  isFirst,
  isLast,
}: {
  group: BoardGroup
  index: number
  tasks: Task[]
  onTaskClick: (task: Task) => void
  onAddTask: (groupId: string, title: string) => void
  canCreateTask: boolean
  canUpdateTask: boolean
  canDeleteTask: boolean
  canManageGroup: boolean
  onToggleDone: (task: Task) => void
  onSetDueDate: (task: Task, date: string | null) => void
  onDeleteTask: (task: Task) => void
  onRenameGroup: (name: string) => void
  onDeleteGroup: () => void
  onMoveGroup: (direction: -1 | 1) => void
  isFirst: boolean
  isLast: boolean
}) => {
  // Finished work stays out of the way until asked for.
  const [expanded, setExpanded] = useState(!group.isDone)
  const [adding, setAdding] = useState(false)
  const [title, setTitle] = useState('')
  const [renaming, setRenaming] = useState(false)

  const submit = () => {
    const trimmed = title.trim()
    if (trimmed) onAddTask(group.id, trimmed)
    setTitle('')
    setAdding(false)
  }
  const startAdding = () => {
    setExpanded(true)
    setAdding(true)
  }

  const groupMenu = [
    ...(canManageGroup
      ? [
          { label: 'Rename', onSelect: () => setRenaming(true) },
          { label: 'Move up', onSelect: () => onMoveGroup(-1), disabled: isFirst },
          { label: 'Move down', onSelect: () => onMoveGroup(1), disabled: isLast },
          { label: 'Delete column', onSelect: onDeleteGroup, danger: true },
        ]
      : []),
  ]

  const addRow = canCreateTask && (
    <div className="border-t border-border-base px-4 py-2">
      {adding ? (
        <input
          autoFocus
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          onBlur={submit}
          onKeyDown={(event) => {
            if (event.key === 'Enter') submit()
            if (event.key === 'Escape') {
              setTitle('')
              setAdding(false)
            }
          }}
          placeholder="Task title, then Enter"
          aria-label="New task title"
          className="w-full rounded-control border border-border-base bg-surface px-2.5 py-1.5 text-sm focus:border-primary focus:outline-none"
        />
      ) : (
        <button
          type="button"
          onClick={startAdding}
          className="flex items-center gap-2 py-1 text-sm text-on-surface-variant transition-colors hover:text-primary"
        >
          <Plus size={15} /> Add task
        </button>
      )}
    </div>
  )

  return (
    <section className="overflow-hidden rounded-surface border border-border-base bg-surface-container-lowest shadow-sm">
      <header className="flex items-center gap-2.5 px-4 py-3">
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          aria-label={`${expanded ? 'Collapse' : 'Expand'} ${group.name}`}
          className="text-on-surface-variant hover:text-on-surface"
        >
          <ChevronRight size={16} className={`transition-transform duration-150 ${expanded ? 'rotate-90' : ''}`} />
        </button>
        <span
          className="h-2.5 w-2.5 shrink-0 rounded-full"
          style={{ backgroundColor: groupDot(group, index) }}
          aria-hidden="true"
        />
        {renaming ? (
          <input
            autoFocus
            defaultValue={group.name}
            onBlur={(event) => {
              const value = event.target.value.trim()
              if (value && value !== group.name) onRenameGroup(value)
              setRenaming(false)
            }}
            onKeyDown={(event) => {
              const value = event.currentTarget.value.trim()
              if (event.key === 'Enter' && value) {
                onRenameGroup(value)
                setRenaming(false)
              }
              if (event.key === 'Escape') setRenaming(false)
            }}
            className="rounded-control border border-border-base bg-surface px-2 py-0.5 text-sm font-semibold text-on-surface focus:border-primary focus:outline-none"
          />
        ) : (
          <h3 className="text-sm font-semibold text-on-surface">{group.name}</h3>
        )}
        <span className="rounded-full bg-page px-2 py-0.5 text-xs font-semibold text-on-surface-variant">
          {tasks.length}
        </span>
        <div className="ml-auto flex items-center gap-1">
          {canCreateTask && (
            <button
              type="button"
              onClick={startAdding}
              aria-label={`Add task to ${group.name}`}
              title="Add task"
              className="rounded-control p-1.5 text-on-surface-variant transition hover:bg-page hover:text-on-surface"
            >
              <Plus size={16} />
            </button>
          )}
          {groupMenu.length > 0 && <RowMenu items={groupMenu} label={`${group.name} column actions`} />}
        </div>
      </header>

      <AnimatePresence initial={false}>
        {expanded && (
          <m.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: duration.base, ease: ease.out }}
            className="overflow-hidden"
          >
            {tasks.length === 0 ? (
              <div className="flex items-center justify-between border-t border-border-base px-4 py-3 text-sm text-on-surface-variant">
                {adding ? (
                  <div className="w-full">{addRow}</div>
                ) : (
                  <>
                    <span>No tasks here yet</span>
                    {canCreateTask && (
                      <button
                        type="button"
                        onClick={startAdding}
                        className="font-semibold text-primary hover:underline"
                      >
                        + Add task
                      </button>
                    )}
                  </>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <div className="min-w-[820px]">
                  <div
                    className={`${COLUMNS} border-y border-border-base bg-page/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant`}
                  >
                    <span className="pl-8">Task</span>
                    <span>Assignees</span>
                    <span>Priority</span>
                    <span>Due</span>
                    <span>Timeline</span>
                    <span className="sr-only">Actions</span>
                  </div>
                  <ul className="divide-y divide-border-base">
                    {tasks.map((task) => {
                      const priority = priorityStyle(task.priority)
                      const rowMenu = [
                        { label: 'Open task', onSelect: () => onTaskClick(task) },
                        ...(canDeleteTask
                          ? [{ label: 'Delete task', onSelect: () => onDeleteTask(task), danger: true }]
                          : []),
                      ]
                      return (
                        <li key={task.id} className={`${COLUMNS} px-4 py-3 transition-colors hover:bg-page/50`}>
                          <div className="flex min-w-0 items-start gap-3">
                            <input
                              type="checkbox"
                              checked={group.isDone}
                              disabled={!canUpdateTask}
                              onChange={() => onToggleDone(task)}
                              aria-label={group.isDone ? `Reopen ${task.title}` : `Mark ${task.title} done`}
                              className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-border-base accent-accent disabled:cursor-not-allowed"
                            />
                            <div className="min-w-0">
                              <button
                                type="button"
                                onClick={() => onTaskClick(task)}
                                className={`block max-w-full truncate text-left text-sm font-medium hover:text-primary ${group.isDone ? 'text-outline line-through' : 'text-on-surface'}`}
                              >
                                {task.title}
                              </button>
                              <span className="mt-0.5 inline-flex items-center gap-1 text-xs text-on-surface-variant">
                                <MessageSquare size={12} /> {task._count?.comments ?? 0}
                              </span>
                            </div>
                          </div>
                          <AssigneeStack assignees={task.assignees} />
                          <span
                            className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${priority.pill}`}
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${priority.dot}`} aria-hidden="true" />
                            {priority.label}
                          </span>
                          <DueDate
                            task={task}
                            done={group.isDone}
                            canEdit={canUpdateTask}
                            onChange={(date) => onSetDueDate(task, date)}
                          />
                          <Timeline task={task} done={group.isDone} />
                          <div className="flex justify-end">
                            <RowMenu items={rowMenu} label={`Actions for ${task.title}`} />
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                  {addRow}
                </div>
              </div>
            )}
          </m.div>
        )}
      </AnimatePresence>
    </section>
  )
}

const BoardTableView = ({
  groups,
  tasksByGroup,
  onTaskClick,
  onAddTask,
  canCreateTask,
  canUpdateTask,
  canDeleteTask,
  canManageGroup,
  onToggleDone,
  onSetDueDate,
  onDeleteTask,
  onRenameGroup,
  onDeleteGroup,
  onMoveGroup,
}: {
  groups: BoardGroup[]
  tasksByGroup: Map<string, Task[]>
  onTaskClick: (task: Task) => void
  onAddTask: (groupId: string, title: string) => void
  canCreateTask: boolean
  canUpdateTask: boolean
  canDeleteTask: boolean
  canManageGroup: boolean
  onToggleDone: (task: Task) => void
  onSetDueDate: (task: Task, date: string | null) => void
  onDeleteTask: (task: Task) => void
  onRenameGroup: (groupId: string, name: string) => void
  onDeleteGroup: (groupId: string, name: string) => void
  onMoveGroup: (groupId: string, direction: -1 | 1) => void
}) => (
  <div className="space-y-4">
    {groups.map((group, index) => (
      <GroupCard
        key={group.id}
        group={group}
        index={index}
        tasks={tasksByGroup.get(group.id) ?? []}
        onTaskClick={onTaskClick}
        onAddTask={onAddTask}
        canCreateTask={canCreateTask}
        canUpdateTask={canUpdateTask}
        canDeleteTask={canDeleteTask}
        canManageGroup={canManageGroup}
        onToggleDone={onToggleDone}
        onSetDueDate={onSetDueDate}
        onDeleteTask={onDeleteTask}
        onRenameGroup={(name) => onRenameGroup(group.id, name)}
        onDeleteGroup={() => onDeleteGroup(group.id, group.name)}
        onMoveGroup={(direction) => onMoveGroup(group.id, direction)}
        isFirst={index === 0}
        isLast={index === groups.length - 1}
      />
    ))}
  </div>
)

export default BoardTableView
