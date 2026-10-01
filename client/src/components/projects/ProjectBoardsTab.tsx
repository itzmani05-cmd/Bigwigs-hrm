import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { AlertTriangle, ArrowRight, CheckCircle2, LayoutGrid, MoreHorizontal, Pencil, Plus, Trash2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import EditBoardModal from './EditBoardModal'
import { daysFromToday } from '../team/teamFormat'
import { Card } from '../ui/Card'
import Modal from '../ui/Modal'
import { ErrorState, Spinner } from '../ui/States'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import { formatDate } from '../../lib/format'
import type { Board, Task } from '../../types/api'

const inputClass =
  'w-full rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

/** Categorical colours for open columns; done columns are always green. */
const COLUMN_FILLS = ['bg-primary', 'bg-secondary', 'bg-tertiary', 'bg-info', 'bg-outline']

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`

/** "..." menu with Edit / Delete, so the actions don't crowd the card title. */
const BoardMenu = ({ name, onEdit, onDelete }: { name: string; onEdit?: () => void; onDelete?: () => void }) => {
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
        aria-label={`Actions for ${name}`}
        aria-expanded={open}
        className="rounded-lg p-1.5 text-on-surface-variant transition hover:bg-surface-container-high hover:text-on-surface"
      >
        <MoreHorizontal size={16} />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-20 mt-1 w-36 rounded-lg border border-border-base bg-surface py-1 shadow-lg">
          {onEdit && (
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                onEdit()
              }}
              className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-sm text-on-surface hover:bg-surface-container-low"
            >
              <Pencil size={14} />
              Edit
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                onDelete()
              }}
              className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-sm text-danger-text hover:bg-danger/10"
            >
              <Trash2 size={14} />
              Delete
            </button>
          )}
        </div>
      )}
    </div>
  )
}

/**
 * One board as a card with real progress. The list endpoint has no per-column data, so each
 * card loads its board + tasks under the same query keys BoardPage uses (opening it is instant).
 */
const BoardCard = ({
  board,
  projectId,
  onEdit,
  onDelete,
}: {
  board: Board
  projectId: string
  onEdit?: () => void
  onDelete?: () => void
}) => {
  const { data: detail } = useQuery({
    queryKey: ['board', board.id],
    queryFn: async () => (await api.get<Board>(`/boards/${board.id}`)).data,
  })
  const { data: tasks } = useQuery({
    queryKey: ['board-tasks', board.id],
    queryFn: async () => (await api.get<Task[]>(`/boards/${board.id}/tasks`)).data,
  })

  const groups = detail?.groups ?? []
  const allTasks = tasks ?? []
  const loaded = Boolean(detail && tasks)
  const doneIds = new Set(groups.filter((group) => group.isDone).map((group) => group.id))
  const done = allTasks.filter((task) => doneIds.has(task.groupId)).length
  const overdue = allTasks.filter(
    (task) => !doneIds.has(task.groupId) && task.dueDate && daysFromToday(task.dueDate.slice(0, 10)) < 0,
  ).length
  const total = board._count.tasks
  const percent = total ? Math.round((done / total) * 100) : 0
  // Colour by column name so "To Do" is the same colour on every board.
  const fillFor = (group: (typeof groups)[number]) =>
    group.isDone
      ? 'bg-success'
      : COLUMN_FILLS[[...group.name.toLowerCase()].reduce((sum, char) => sum + char.charCodeAt(0), 0) % COLUMN_FILLS.length]
  const countIn = (groupId: string) => allTasks.filter((task) => task.groupId === groupId).length

  return (
    <Card className="group relative flex h-full flex-col gap-4 p-0 transition hover:border-primary/40 hover:shadow-md">
      <div className="flex items-start gap-3 px-5 pt-5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <LayoutGrid size={18} />
        </span>
        <div className="min-w-0 flex-1">
          {/* The title link covers the whole card (after:inset-0) so the card is one click target. */}
          <Link
            to={`/projects/${projectId}/boards/${board.id}`}
            className="block truncate text-body-semibold text-on-surface after:absolute after:inset-0 after:content-[''] hover:text-primary focus:outline-none focus-visible:after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-primary/40"
          >
            {board.name}
          </Link>
          <p className="text-caption text-on-surface-variant">
            {plural(board._count.groups, 'column')} · {plural(total, 'task')}
          </p>
        </div>
        {(onEdit || onDelete) && (
          <div className="relative z-10 -mr-1.5 -mt-1">
            <BoardMenu name={board.name} onEdit={onEdit} onDelete={onDelete} />
          </div>
        )}
      </div>

      <div className="px-5">
        {total === 0 ? (
          <p className="rounded-lg bg-surface-container-low px-3 py-2.5 text-center text-xs text-on-surface-variant">
            No tasks yet — open the board to add some.
          </p>
        ) : !loaded ? (
          <div className="h-2 animate-pulse rounded-full bg-surface-container-high" />
        ) : (
          <>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="text-on-surface-variant">
                {done} of {total} done
              </span>
              <span className="font-semibold text-on-surface">{percent}%</span>
            </div>
            <div className="flex h-2 overflow-hidden rounded-full bg-surface-container-high" aria-hidden="true">
              {groups.map((group) => {
                const count = countIn(group.id)
                return count ? (
                  <span key={group.id} className={`h-full ${fillFor(group)}`} style={{ width: `${(count / total) * 100}%` }} />
                ) : null
              })}
            </div>
            <ul className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-on-surface-variant">
              {groups.map((group) => (
                <li key={group.id} className="flex items-center gap-1">
                  <span className={`h-2 w-2 rounded-full ${fillFor(group)}`} aria-hidden="true" />
                  {group.name}
                  <span className="font-semibold text-on-surface">{countIn(group.id)}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-border-base px-5 py-3 text-xs">
        <span className="flex items-center gap-3 text-on-surface-variant">
          {overdue > 0 ? (
            <span className="flex items-center gap-1 font-semibold text-danger-text">
              <AlertTriangle size={13} />
              {overdue} overdue
            </span>
          ) : total > 0 && done === total ? (
            <span className="flex items-center gap-1 font-semibold text-success-text">
              <CheckCircle2 size={13} />
              All done
            </span>
          ) : null}
          <span>Updated {formatDate(board.updatedAt)}</span>
        </span>
        <span className="flex items-center gap-1 font-semibold text-primary">
          Open
          <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Card>
  )
}

const NewBoardModal = ({ projectId, onClose }: { projectId: string; onClose: () => void }) => {
  const queryClient = useQueryClient()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  const createMutation = useMutation({
    mutationFn: async () =>
      (await api.post(`/projects/${projectId}/boards`, { name: name.trim(), description: description.trim() || undefined })).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['boards', projectId] })
      queryClient.invalidateQueries({ queryKey: ['project', projectId] })
      toast.success('Board created')
      onClose()
    },
    onError: (err) => toastApiError(err, 'Could not create board.'),
  })

  const valid = name.trim().length >= 2

  return (
    <Modal title="New board" subtitle="Boards hold columns of tasks, e.g. one per team or workstream." onClose={onClose}>
      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          if (valid) createMutation.mutate()
        }}
      >
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-on-surface">
            Board name <span className="text-danger-text">*</span>
          </span>
          <input
            autoFocus
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Development"
            className={inputClass}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-on-surface">Description</span>
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={3}
            placeholder="What is this board for? (optional)"
            className={`${inputClass} resize-none`}
          />
        </label>
        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!valid || createMutation.isPending}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
          >
            {createMutation.isPending ? 'Creating...' : 'Create board'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

const ProjectBoardsTab = ({ projectId }: { projectId: string }) => {
  const { hasPermission } = useAuth()
  const queryClient = useQueryClient()
  const [creating, setCreating] = useState(false)
  const [editingBoard, setEditingBoard] = useState<Board | null>(null)
  const [deletingBoard, setDeletingBoard] = useState<Board | null>(null)

  const canCreate = hasPermission('boards:create')
  const canManage = hasPermission('boards:update')
  const canDelete = hasPermission('boards:delete')

  const { data: boards, isLoading, error } = useQuery({
    queryKey: ['boards', projectId],
    queryFn: async () => (await api.get<Board[]>(`/projects/${projectId}/boards`)).data,
  })

  const deleteMutation = useMutation({
    mutationFn: async (boardId: string) => api.delete(`/boards/${boardId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['boards', projectId] })
      queryClient.invalidateQueries({ queryKey: ['project', projectId] })
      setDeletingBoard(null)
      toast.success('Board deleted')
    },
    onError: (err) => toastApiError(err, 'Could not delete board.'),
  })

  const list = (boards ?? []).filter((board) => !board.isArchived).sort((a, b) => a.position - b.position)
  const totalTasks = list.reduce((sum, board) => sum + board._count.tasks, 0)

  return (
    <div className="space-y-gutter">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-bold text-on-surface">
            Boards <span className="font-normal text-on-surface-variant">({list.length})</span>
          </h2>
          <p className="text-sm text-on-surface-variant">
            {list.length ? `${plural(totalTasks, 'task')} across all boards.` : 'Organise the project’s work into boards.'}
          </p>
        </div>
        {canCreate && list.length > 0 && (
          <button
            type="button"
            onClick={() => setCreating(true)}
            className="flex items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
          >
            <Plus size={16} />
            New board
          </button>
        )}
      </div>

      {isLoading ? (
        <Card>
          <Spinner label="Loading boards..." />
        </Card>
      ) : error ? (
        <Card>
          <ErrorState message={getApiErrorMessage(error, 'Could not load boards.')} />
        </Card>
      ) : list.length === 0 ? (
        <Card className="flex flex-col items-center gap-3 px-6 py-14 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <LayoutGrid size={22} />
          </span>
          <div>
            <p className="text-body-semibold text-on-surface">No boards yet</p>
            <p className="mt-1 max-w-sm text-sm text-on-surface-variant">
              Create a board to start planning tasks in columns like To Do, In Progress and Done.
            </p>
          </div>
          {canCreate ? (
            <button
              type="button"
              onClick={() => setCreating(true)}
              className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
            >
              <Plus size={16} />
              Create the first board
            </button>
          ) : (
            <p className="text-sm text-on-surface-variant">Ask a project manager to create one.</p>
          )}
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 xl:grid-cols-3">
          {list.map((board) => (
            <BoardCard
              key={board.id}
              board={board}
              projectId={projectId}
              onEdit={canManage ? () => setEditingBoard(board) : undefined}
              onDelete={canDelete ? () => setDeletingBoard(board) : undefined}
            />
          ))}
        </div>
      )}

      {creating && <NewBoardModal projectId={projectId} onClose={() => setCreating(false)} />}

      {editingBoard && (
        <EditBoardModal board={editingBoard} projectId={projectId} onClose={() => setEditingBoard(null)} />
      )}

      {deletingBoard && (
        <Modal title="Delete board" onClose={() => setDeletingBoard(null)} widthClassName="max-w-sm">
          <div className="flex flex-col gap-4">
            <p className="text-sm text-on-surface-variant">
              Delete <span className="font-semibold text-on-surface">{deletingBoard.name}</span>? This permanently removes its{' '}
              {plural(deletingBoard._count.groups, 'column')} and {plural(deletingBoard._count.tasks, 'task')}.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeletingBoard(null)}
                className="rounded-lg px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleteMutation.isPending}
                onClick={() => deleteMutation.mutate(deletingBoard.id)}
                className="rounded-lg bg-danger-text px-4 py-2 text-sm font-semibold text-on-primary transition hover:opacity-90 disabled:opacity-60"
              >
                {deleteMutation.isPending ? 'Deleting...' : 'Delete board'}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}

export default ProjectBoardsTab
