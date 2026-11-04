import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { ArrowLeft, ArrowRight, CheckCircle2, MoreHorizontal, Pencil, Plus, Trash2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import TaskCard from './TaskCard'
import type { BoardGroup, Task } from '../../types/api'

interface MenuItem {
  label: string
  icon: typeof Pencil
  onSelect: () => void
  disabled?: boolean
  danger?: boolean
}

/** Small "⋯" dropdown for column actions; closes on outside click or Escape. */
const ColumnMenu = ({ items }: { items: MenuItem[] }) => {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label="Column actions"
        aria-expanded={open}
        className="rounded-control p-1 text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
      >
        <MoreHorizontal size={16} />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-20 mt-1 w-40 rounded-control border border-border-base bg-surface py-1 shadow-lg">
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              disabled={item.disabled}
              onClick={() => {
                setOpen(false)
                item.onSelect()
              }}
              className={`flex w-full items-center gap-2 px-3 py-1.5 text-left text-sm transition disabled:cursor-not-allowed disabled:opacity-40 ${
                item.danger
                  ? 'text-danger-text hover:bg-danger/10'
                  : 'text-on-surface hover:bg-surface-container-low'
              }`}
            >
              <item.icon size={14} />
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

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
  isFiltered = false,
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
  /** Search/filters are hiding some tasks — changes the empty-state wording. */
  isFiltered?: boolean
}) => {
  const { setNodeRef, isOver } = useDroppable({ id: group.id })
  const [adding, setAdding] = useState(false)
  const [title, setTitle] = useState('')
  const [renaming, setRenaming] = useState(false)

  const accent = group.color ?? (group.isDone ? 'var(--color-success)' : 'var(--color-primary)')

  const submit = (keepOpen: boolean) => {
    const trimmed = title.trim()
    if (trimmed) onAddTask(group.id, trimmed)
    setTitle('')
    if (!keepOpen || !trimmed) setAdding(false)
  }

  return (
    <section
      aria-label={group.name}
      className={`flex max-h-full w-[18.5rem] shrink-0 flex-col overflow-hidden rounded-surface border bg-surface-container-low transition-colors ${
        isOver ? 'border-primary/50 bg-primary/5' : 'border-outline-variant shadow-sm'
      }`}
    >
      <div className="h-1 shrink-0" style={{ backgroundColor: accent }} aria-hidden="true" />

      <header className="flex items-center justify-between gap-2 px-3 pb-2 pt-2.5">
        <div className="flex min-w-0 items-center gap-2">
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
              className="w-full min-w-0 rounded-control border border-border-base bg-surface px-1.5 py-0.5 text-sm font-semibold text-on-surface focus:border-primary focus:outline-none"
            />
          ) : (
            <h2 className="truncate text-xs font-bold uppercase tracking-wider text-on-surface">{group.name}</h2>
          )}
          {group.isDone && !renaming && (
            <CheckCircle2 size={14} className="shrink-0 text-success-text" aria-label="Done column" />
          )}
          <span className="shrink-0 rounded-full bg-surface-container-high px-2 py-0.5 text-xs font-semibold text-on-surface-variant">
            {tasks.length}
          </span>
        </div>
        <div className="flex shrink-0 items-center">
          {canCreateTask && (
            <button
              type="button"
              onClick={() => setAdding(true)}
              aria-label={`Add task to ${group.name}`}
              className="rounded-control p-1 text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
            >
              <Plus size={16} />
            </button>
          )}
          {canManageGroup && !renaming && (
            <ColumnMenu
              items={[
                { label: 'Rename', icon: Pencil, onSelect: () => setRenaming(true) },
                { label: 'Move left', icon: ArrowLeft, onSelect: () => onMoveGroup(-1), disabled: isFirst },
                { label: 'Move right', icon: ArrowRight, onSelect: () => onMoveGroup(1), disabled: isLast },
                { label: 'Delete column', icon: Trash2, onSelect: onDeleteGroup, danger: true },
              ]}
            />
          )}
        </div>
      </header>

      <div ref={setNodeRef} className="slim-scrollbar min-h-24 flex-1 space-y-2 overflow-y-auto px-2 pb-2">
        <SortableContext items={tasks.map((task) => task.id)} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} done={group.isDone} onClick={() => onTaskClick(task)} />
          ))}
        </SortableContext>
        {tasks.length === 0 && !adding && (
          <div
            className={`flex h-20 items-center justify-center rounded-control border-2 border-dashed text-xs ${
              isOver ? 'border-primary/50 text-primary' : 'border-border-base text-on-surface-variant'
            }`}
          >
            {isFiltered ? 'No matching tasks' : 'Drop tasks here'}
          </div>
        )}
      </div>

      {canCreateTask && (
        <div className="shrink-0 px-2 pb-2">
          {adding ? (
            <div className="rounded-control border border-primary/40 bg-surface-container-lowest p-2 shadow-sm">
              <textarea
                autoFocus
                rows={2}
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && !event.shiftKey) {
                    event.preventDefault()
                    submit(true)
                  }
                  if (event.key === 'Escape') {
                    setTitle('')
                    setAdding(false)
                  }
                }}
                placeholder="What needs to be done?"
                className="w-full resize-none bg-transparent text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none"
              />
              <div className="mt-1 flex items-center justify-between">
                <span className="text-[11px] text-on-surface-variant">Enter to add · Esc to cancel</span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setTitle('')
                      setAdding(false)
                    }}
                    className="rounded-control px-2 py-1 text-xs font-semibold text-on-surface-variant hover:bg-surface-container-low"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => submit(false)}
                    disabled={!title.trim()}
                    className="rounded-control bg-gradient-to-b from-primary-container to-primary px-2.5 py-1 text-xs font-bold text-on-primary shadow-sm hover:brightness-110 disabled:opacity-50"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setAdding(true)}
              className="flex w-full items-center gap-1.5 rounded-control px-2 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
            >
              <Plus size={15} /> Add task
            </button>
          )}
        </div>
      )}
    </section>
  )
}

export default BoardGroupColumn
