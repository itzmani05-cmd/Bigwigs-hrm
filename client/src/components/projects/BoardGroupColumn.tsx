import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { ChevronLeft, ChevronRight, Pencil, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import TaskCard from './TaskCard'
import type { BoardGroup, Task } from '../../types/api'

const BoardGroupColumn = ({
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
  const { setNodeRef } = useDroppable({ id: group.id })
  const [adding, setAdding] = useState(false)
  const [title, setTitle] = useState('')
  const [renaming, setRenaming] = useState(false)

  const submit = () => {
    const trimmed = title.trim()
    if (trimmed) {
      onAddTask(group.id, trimmed)
    }
    setTitle('')
    setAdding(false)
  }

  return (
    <div className="flex h-full w-72 shrink-0 flex-col rounded-xl bg-surface-container-low">
      <div className="flex items-center justify-between gap-1 px-3 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          {group.color && <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: group.color }} />}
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
              className="w-full min-w-0 rounded border border-border-base bg-surface px-1.5 py-0.5 text-body-semibold text-on-surface focus:border-primary focus:outline-none"
            />
          ) : (
            <span
              className={`truncate text-body-semibold text-on-surface ${canManageGroup ? 'cursor-pointer hover:text-primary' : ''}`}
              onClick={() => canManageGroup && setRenaming(true)}
            >
              {group.name}
            </span>
          )}
          <span className="shrink-0 rounded-full bg-surface-container-high px-2 py-0.5 text-caption text-on-surface-variant">
            {tasks.length}
          </span>
        </div>
        {canManageGroup && !renaming && (
          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={() => onMoveGroup(-1)}
              disabled={isFirst}
              className="rounded p-1 text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface disabled:opacity-30"
              aria-label="Move group left"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              type="button"
              onClick={() => onMoveGroup(1)}
              disabled={isLast}
              className="rounded p-1 text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface disabled:opacity-30"
              aria-label="Move group right"
            >
              <ChevronRight size={14} />
            </button>
            <button
              type="button"
              onClick={() => setRenaming(true)}
              className="rounded p-1 text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
              aria-label="Rename group"
            >
              <Pencil size={12} />
            </button>
            <button
              type="button"
              onClick={onDeleteGroup}
              className="rounded p-1 text-on-surface-variant transition hover:bg-danger/10 hover:text-danger"
              aria-label="Delete group"
            >
              <Trash2 size={12} />
            </button>
          </div>
        )}
      </div>
      <div ref={setNodeRef} className="min-h-[40px] flex-1 space-y-2 overflow-y-auto px-2 pb-2">
        <SortableContext items={tasks.map((task) => task.id)} strategy={verticalListSortingStrategy}>
          {tasks.length === 0 ? (
            <p className="px-1 py-4 text-center text-caption text-on-surface-variant">No tasks in this group yet.</p>
          ) : (
            tasks.map((task) => <TaskCard key={task.id} task={task} onClick={() => onTaskClick(task)} />)
          )}
        </SortableContext>
      </div>
      {canCreateTask && (
        <div className="px-2 pb-2">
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
              className="w-full rounded-lg border border-border-base bg-surface px-2 py-1.5 text-sm focus:border-primary focus:outline-none"
            />
          ) : (
            <button
              type="button"
              onClick={() => setAdding(true)}
              className="flex w-full items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-semibold text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
            >
              <Plus size={14} /> Add task
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default BoardGroupColumn
