import { ChevronDown, ChevronRight, ChevronUp, Pencil, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import type { BoardGroup, Task } from '../../types/api'
import AvatarPhoto from '../ui/AvatarPhoto'
import { employeePhotoSrc } from '../../lib/employeePhoto'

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

const PRIORITY_STYLES: Record<string, { label: string; className: string }> = {
  LOW: { label: 'Low', className: 'bg-surface-dim text-on-surface' },
  MEDIUM: { label: 'Med', className: 'bg-primary-container text-on-primary-container' },
  HIGH: { label: 'High', className: 'bg-warning/15 text-warning-text' },
  URGENT: { label: 'Urgent', className: 'bg-danger-text text-on-primary' },
}

const priorityStyle = (priority: string) =>
  PRIORITY_STYLES[priority] ?? { label: priority, className: 'bg-surface-dim text-on-surface' }

// Status is the task's column; "done" columns read as complete.
const taskStatus = (group: BoardGroup) =>
  group.isDone
    ? { label: group.name, className: 'bg-success/15 text-success-text' }
    : { label: group.name, className: 'bg-surface-container-high text-on-surface-variant' }

const timelineInfo = (task: Task) => {
  if (task.completedAt) return { percent: 100, className: 'bg-success' }
  if (!task.startDate || !task.dueDate) return { percent: 8, className: 'bg-outline-variant' }

  const start = new Date(task.startDate).getTime()
  const due = new Date(task.dueDate).getTime()
  const now = Date.now()
  if (due <= start) return { percent: 100, className: 'bg-danger' }

  const elapsed = Math.min(Math.max((now - start) / (due - start), 0), 1)
  const percent = Math.round(elapsed * 100)
  return { percent: Math.max(percent, 4), className: now > due ? 'bg-danger' : 'bg-info' }
}

const formatDueDate = (task: Task) =>
  task.dueDate
    ? new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: '2-digit' })
    : '—'

const GroupTable = ({
  group,
  tasks,
  onTaskClick,
  onAddTask,
  canCreateTask,
  canManageGroup,
  onRenameGroup,
  onDeleteGroup,
  onMoveGroup,
  isFirst,
  isLast,
}: {
  group: BoardGroup
  tasks: Task[]
  onTaskClick: (task: Task) => void
  onAddTask: (groupId: string, title: string) => void
  canCreateTask: boolean
  canManageGroup: boolean
  onRenameGroup: (name: string) => void
  onDeleteGroup: () => void
  onMoveGroup: (direction: -1 | 1) => void
  isFirst: boolean
  isLast: boolean
}) => {
  const [expanded, setExpanded] = useState(true)
  const [adding, setAdding] = useState(false)
  const [title, setTitle] = useState('')
  const [renaming, setRenaming] = useState(false)

  const submit = () => {
    const trimmed = title.trim()
    if (trimmed) onAddTask(group.id, trimmed)
    setTitle('')
    setAdding(false)
  }

  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          className="text-on-surface-variant transition-transform hover:text-on-surface"
        >
          {expanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
        </button>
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
            className="rounded-control border border-border-base bg-surface px-2 py-1 text-section-heading text-on-surface focus:border-primary focus:outline-none"
          />
        ) : (
          <h3
            className={`text-section-heading ${canManageGroup ? 'cursor-pointer' : ''}`}
            style={{ color: group.color ?? 'var(--color-info)' }}
            onClick={() => canManageGroup && setRenaming(true)}
          >
            {group.name}
          </h3>
        )}
        <span className="text-caption text-outline">
          {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
        </span>
        {canManageGroup && !renaming && (
          <div className="ml-auto flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => onMoveGroup(-1)}
              disabled={isFirst}
              className="rounded-control p-1 text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface disabled:opacity-30"
              aria-label="Move group up"
            >
              <ChevronUp size={14} />
            </button>
            <button
              type="button"
              onClick={() => onMoveGroup(1)}
              disabled={isLast}
              className="rounded-control p-1 text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface disabled:opacity-30"
              aria-label="Move group down"
            >
              <ChevronDown size={14} />
            </button>
            <button
              type="button"
              onClick={() => setRenaming(true)}
              className="rounded-control p-1 text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
              aria-label="Rename group"
            >
              <Pencil size={12} />
            </button>
            <button
              type="button"
              onClick={onDeleteGroup}
              className="rounded-control p-1 text-on-surface-variant transition hover:bg-danger/10 hover:text-danger-text"
              aria-label="Delete group"
            >
              <Trash2 size={12} />
            </button>
          </div>
        )}
      </div>

      {expanded && (
        <div className="overflow-hidden rounded-surface border border-border-base bg-surface">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-border-base bg-surface-container-lowest">
                <th className="w-[30%] px-4 py-2 text-label-caps uppercase text-on-surface-variant">
                  Task Name
                </th>
                <th className="w-32 border-l border-border-base px-4 py-2 text-label-caps uppercase text-on-surface-variant">
                  Assignee
                </th>
                <th className="w-40 border-l border-border-base px-4 py-2 text-center text-label-caps uppercase text-on-surface-variant">
                  Status
                </th>
                <th className="w-32 border-l border-border-base px-4 py-2 text-center text-label-caps uppercase text-on-surface-variant">
                  Priority
                </th>
                <th className="w-32 border-l border-border-base px-4 py-2 text-label-caps uppercase text-on-surface-variant">
                  Due Date
                </th>
                <th className="border-l border-border-base px-4 py-2 text-label-caps uppercase text-on-surface-variant">
                  Timeline
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-base">
              {tasks.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-6 text-center text-sm text-on-surface-variant">
                    No tasks in this group yet.
                  </td>
                </tr>
              ) : (
                tasks.map((task) => {
                  const status = taskStatus(group)
                  const priority = priorityStyle(task.priority)
                  const timeline = timelineInfo(task)
                  return (
                    <tr key={task.id} className="group transition-colors hover:bg-surface-container-low">
                      <td className="px-4 py-2">
                        <button
                          type="button"
                          onClick={() => onTaskClick(task)}
                          className={`w-full truncate rounded-control p-1 text-left text-sm text-on-surface hover:bg-surface-container-high ${
                            task.completedAt ? 'text-outline line-through' : ''
                          }`}
                        >
                          {task.title}
                        </button>
                      </td>
                      <td className="h-12 border-l border-border-base px-4 py-2">
                        <div className="flex -space-x-2">
                          {task.assignees.length === 0 ? (
                            <span className="text-caption text-outline">—</span>
                          ) : (
                            task.assignees.slice(0, 3).map((assignee) => (
                              <div
                                key={assignee.id}
                                title={assigneeName(assignee.employee)}
                                className="relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-full border-2 border-surface bg-primary-container text-[11px] font-bold text-on-primary-container"
                              >
                                {initials(assigneeName(assignee.employee))}
                                <AvatarPhoto src={employeePhotoSrc(assignee.employee.id, assignee.employee.profilePhotoUrl)} />
                              </div>
                            ))
                          )}
                        </div>
                      </td>
                      <td className="border-l border-border-base p-1">
                        <div
                          className={`flex h-8 w-full items-center justify-center rounded-control text-xs font-semibold ${status.className}`}
                        >
                          {status.label}
                        </div>
                      </td>
                      <td className="border-l border-border-base p-1">
                        <div
                          className={`flex h-8 w-full items-center justify-center rounded-control text-xs font-semibold ${priority.className}`}
                        >
                          {priority.label}
                        </div>
                      </td>
                      <td className="border-l border-border-base px-4 py-2 text-center text-sm text-on-surface-variant">
                        {formatDueDate(task)}
                      </td>
                      <td className="border-l border-border-base px-4 py-2">
                        <div className="flex h-2 w-full overflow-hidden rounded-full bg-surface-container-high">
                          <div className={`h-full ${timeline.className}`} style={{ width: `${timeline.percent}%` }} />
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
          {canCreateTask && (
            <div className="border-t border-border-base bg-surface-container-lowest px-2 py-2">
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
                  placeholder="Task title"
                  className="w-full rounded-control border border-border-base bg-surface px-2 py-1.5 text-sm focus:border-primary focus:outline-none"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setAdding(true)}
                  className="flex items-center gap-2 px-2 py-1 text-sm text-outline transition-colors hover:text-on-surface"
                >
                  <Plus size={16} /> Add Item
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

const BoardTableView = ({
  groups,
  tasksByGroup,
  onTaskClick,
  onAddTask,
  canCreateTask,
  canManageGroup,
  onRenameGroup,
  onDeleteGroup,
  onMoveGroup,
}: {
  groups: BoardGroup[]
  tasksByGroup: Map<string, Task[]>
  onTaskClick: (task: Task) => void
  onAddTask: (groupId: string, title: string) => void
  canCreateTask: boolean
  canManageGroup: boolean
  onRenameGroup: (groupId: string, name: string) => void
  onDeleteGroup: (groupId: string, name: string) => void
  onMoveGroup: (groupId: string, direction: -1 | 1) => void
}) => (
  <div className="slim-scrollbar flex-1 space-y-8 overflow-y-auto pb-4">
    {groups.map((group, index) => (
      <GroupTable
        key={group.id}
        group={group}
        tasks={tasksByGroup.get(group.id) ?? []}
        onTaskClick={onTaskClick}
        onAddTask={onAddTask}
        canCreateTask={canCreateTask}
        canManageGroup={canManageGroup}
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
