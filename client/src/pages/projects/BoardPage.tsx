import {
  closestCorners,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core'
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { AlertTriangle, BrushCleaning, CheckCircle2, KanbanSquare, ListChecks, Plus, Search, Table2, Trash2, UserRound } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import BoardGroupColumn from '../../components/projects/BoardGroupColumn'
import BoardTableView from '../../components/projects/BoardTableView'
import { TaskCardView } from '../../components/projects/TaskCard'
import TaskDetailModal from '../../components/projects/TaskDetailModal'
import { daysFromToday } from '../../components/team/teamFormat'
import RequirePermission from '../../components/layout/RequirePermission'
import { ErrorState, Spinner } from '../../components/ui/States'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { Board, Task } from '../../types/api'
import { useConfirm } from '../../context/confirmContext'

const PRIORITY_OPTIONS = ['URGENT', 'HIGH', 'MEDIUM', 'LOW']

const toolbarInput =
  'h-9 rounded-lg border border-border-base bg-surface-container-lowest px-3 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const StatPill = ({ icon: Icon, label, tone }: { icon: typeof ListChecks; label: string; tone: string }) => (
  <span className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${tone}`}>
    <Icon size={13} />
    {label}
  </span>
)

const BoardPageContent = ({ boardId }: { boardId: string }) => {
  const { hasPermission, profile } = useAuth()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null)
  const [addingGroup, setAddingGroup] = useState(false)
  const [groupName, setGroupName] = useState('')
  const [view, setView] = useState<'kanban' | 'table'>('kanban')
  const [renamingBoard, setRenamingBoard] = useState(false)
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [priority, setPriority] = useState('')
  const [mineOnly, setMineOnly] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const { data: board, isLoading: boardLoading, error: boardError } = useQuery({
    queryKey: ['board', boardId],
    queryFn: async () => (await api.get<Board>(`/boards/${boardId}`)).data,
  })

  const { data: tasks, isLoading: tasksLoading, error: tasksError } = useQuery({
    queryKey: ['board-tasks', boardId],
    queryFn: async () => (await api.get<Task[]>(`/boards/${boardId}/tasks`)).data,
  })

  const moveMutation = useMutation({
    mutationFn: async ({ taskId, groupId, position }: { taskId: string; groupId: string; position: number }) =>
      (await api.patch(`/tasks/${taskId}/move`, { groupId, position })).data,
    onMutate: async ({ taskId, groupId }) => {
      await queryClient.cancelQueries({ queryKey: ['board-tasks', boardId] })
      const previous = queryClient.getQueryData<Task[]>(['board-tasks', boardId])
      queryClient.setQueryData<Task[]>(['board-tasks', boardId], (old) =>
        old?.map((task) => (task.id === taskId ? { ...task, groupId } : task)),
      )
      return { previous }
    },
    onError: (error, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(['board-tasks', boardId], context.previous)
      toastApiError(error, 'Could not move task.')
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['board-tasks', boardId] }),
  })

  const createTaskMutation = useMutation({
    mutationFn: async ({ groupId, title }: { groupId: string; title: string }) =>
      (await api.post(`/boards/${boardId}/tasks`, { groupId, title })).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['board-tasks', boardId] })
      toast.success('Task created')
    },
    onError: (error) => toastApiError(error, 'Could not create task.'),
  })

  const createGroupMutation = useMutation({
    mutationFn: async (name: string) => (await api.post(`/boards/${boardId}/groups`, { name })).data,
    onSuccess: () => {
      setGroupName('')
      setAddingGroup(false)
      queryClient.invalidateQueries({ queryKey: ['board', boardId] })
      toast.success('Group created')
    },
    onError: (error) => toastApiError(error, 'Could not create group.'),
  })

  const renameBoardMutation = useMutation({
    mutationFn: async (name: string) => (await api.patch(`/boards/${boardId}`, { name })).data,
    onSuccess: () => {
      setRenamingBoard(false)
      queryClient.invalidateQueries({ queryKey: ['board', boardId] })
      queryClient.invalidateQueries({ queryKey: ['boards'] })
    },
    onError: (error) => toastApiError(error, 'Could not rename board.'),
  })

  const deleteBoardMutation = useMutation({
    mutationFn: async () => api.delete(`/boards/${boardId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['boards'] })
      if (board) navigate(`/projects/${board.projectId}`)
      toast.success('Board deleted')
    },
    onError: (error) => toastApiError(error, 'Could not delete board.'),
  })

  const renameGroupMutation = useMutation({
    mutationFn: async ({ groupId, name }: { groupId: string; name: string }) =>
      (await api.patch(`/groups/${groupId}`, { name })).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['board', boardId] }),
    onError: (error) => toastApiError(error, 'Could not rename group.'),
  })

  const deleteGroupMutation = useMutation({
    mutationFn: async (groupId: string) => api.delete(`/groups/${groupId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['board', boardId] })
      queryClient.invalidateQueries({ queryKey: ['board-tasks', boardId] })
      toast.success('Group deleted')
    },
    onError: (error) => toastApiError(error, 'Could not delete group.'),
  })

  const reorderGroupsMutation = useMutation({
    mutationFn: async (orderedIds: string[]) =>
      (await api.patch(`/boards/${boardId}/groups/reorder`, { groups: orderedIds.map((id) => ({ id })) })).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['board', boardId] }),
    onError: (error) => toastApiError(error, 'Could not reorder groups.'),
  })

  if (boardLoading || tasksLoading) return <Spinner label="Loading board..." />
  if (boardError || !board) return <ErrorState message={getApiErrorMessage(boardError, 'Could not load this board.')} />
  if (tasksError) return <ErrorState message={getApiErrorMessage(tasksError, 'Could not load tasks.')} />

  const groups = board.groups ?? []
  const tasksByGroup = new Map<string, Task[]>()
  for (const group of groups) {
    tasksByGroup.set(
      group.id,
      (tasks ?? []).filter((task) => task.groupId === group.id).sort((a, b) => a.position - b.position),
    )
  }

  // Filters only change what's shown; drops still compute positions against
  // the full column (tasksByGroup) so hidden tasks keep their order.
  const query = search.trim().toLowerCase()
  const isFiltered = Boolean(query || priority || mineOnly)
  const matches = (task: Task) =>
    (!query || task.title.toLowerCase().includes(query) || task.description?.toLowerCase().includes(query)) &&
    (!priority || task.priority === priority) &&
    (!mineOnly || task.assignees.some((assignee) => assignee.employeeId === profile?.employeeId))
  const visibleByGroup = new Map<string, Task[]>()
  for (const [groupId, groupTasks] of tasksByGroup) {
    visibleByGroup.set(groupId, isFiltered ? groupTasks.filter(matches) : groupTasks)
  }

  const doneGroupIds = new Set(groups.filter((group) => group.isDone).map((group) => group.id))
  const allTasks = tasks ?? []
  const doneCount = allTasks.filter((task) => doneGroupIds.has(task.groupId)).length
  const overdueCount = allTasks.filter(
    (task) => !doneGroupIds.has(task.groupId) && task.dueDate && daysFromToday(task.dueDate.slice(0, 10)) < 0,
  ).length
  const draggingTask = draggingId ? allTasks.find((task) => task.id === draggingId) : undefined

  const clearFilters = () => {
    setSearch('')
    setPriority('')
    setMineOnly(false)
  }

  const moveGroup = (groupId: string, direction: -1 | 1) => {
    const ids = groups.map((group) => group.id)
    const index = ids.indexOf(groupId)
    const newIndex = index + direction
    if (index < 0 || newIndex < 0 || newIndex >= ids.length) return
    ;[ids[index], ids[newIndex]] = [ids[newIndex], ids[index]]
    reorderGroupsMutation.mutate(ids)
  }

  const handleDragStart = (event: DragStartEvent) => setDraggingId(String(event.active.id))

  const handleDragEnd = (event: DragEndEvent) => {
    setDraggingId(null)
    const activeId = String(event.active.id)
    const overId = event.over ? String(event.over.id) : undefined
    if (!overId || !tasks) return

    const activeTask = tasks.find((task) => task.id === activeId)
    if (!activeTask) return

    const overTask = tasks.find((task) => task.id === overId)
    const targetGroupId = overTask ? overTask.groupId : overId
    if (!groups.some((group) => group.id === targetGroupId)) return

    const destination = (tasksByGroup.get(targetGroupId) ?? []).filter((task) => task.id !== activeId)
    const newIndex = overTask ? destination.findIndex((task) => task.id === overId) : destination.length

    moveMutation.mutate({
      taskId: activeId,
      groupId: targetGroupId,
      position: newIndex < 0 ? destination.length : newIndex,
    })
  }

  const addGroupControl = hasPermission('board-groups:manage') &&
    (addingGroup ? (
      <input
        autoFocus
        value={groupName}
        onChange={(event) => setGroupName(event.target.value)}
        onBlur={() => {
          if (groupName.trim()) createGroupMutation.mutate(groupName.trim())
          else setAddingGroup(false)
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && groupName.trim()) createGroupMutation.mutate(groupName.trim())
          if (event.key === 'Escape') setAddingGroup(false)
        }}
        placeholder="Column name, then Enter"
        className={`${toolbarInput} w-full`}
      />
    ) : (
      <button
        type="button"
        onClick={() => setAddingGroup(true)}
        className="flex w-full items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-border-base px-3 py-2.5 text-sm font-semibold text-on-surface-variant transition hover:border-primary/50 hover:text-primary"
      >
        <Plus size={16} />
        Add column
      </button>
    ))

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex flex-col gap-3">
        <nav className="flex items-center gap-2 text-caption text-on-surface-variant">
          <Link to={`/projects/${board.projectId}`} className="transition-colors hover:text-primary">
            Project
          </Link>
          <span>/</span>
          <span className="font-semibold text-on-surface">{board.name}</span>
        </nav>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 flex-wrap items-center gap-3">
            {renamingBoard ? (
              <input
                autoFocus
                defaultValue={board.name}
                onBlur={(event) => {
                  const value = event.target.value.trim()
                  if (value && value !== board.name) renameBoardMutation.mutate(value)
                  else setRenamingBoard(false)
                }}
                onKeyDown={(event) => {
                  const value = event.currentTarget.value.trim()
                  if (event.key === 'Enter' && value) renameBoardMutation.mutate(value)
                  if (event.key === 'Escape') setRenamingBoard(false)
                }}
                className="rounded-lg border border-border-base bg-surface-container-lowest px-2 py-1 text-page-title text-on-surface focus:border-primary focus:outline-none"
              />
            ) : (
              <h1
                className={`text-page-title text-on-surface ${hasPermission('boards:update') ? 'cursor-pointer hover:text-primary' : ''}`}
                title={hasPermission('boards:update') ? 'Click to rename' : undefined}
                onClick={() => hasPermission('boards:update') && setRenamingBoard(true)}
              >
                {board.name}
              </h1>
            )}
            <div className="flex flex-wrap items-center gap-1.5">
              <StatPill
                icon={ListChecks}
                label={`${allTasks.length} tasks`}
                tone="bg-surface-container-high text-on-surface-variant"
              />
              <StatPill icon={CheckCircle2} label={`${doneCount} done`} tone="bg-success/10 text-success-text" />
              {overdueCount > 0 && (
                <StatPill icon={AlertTriangle} label={`${overdueCount} overdue`} tone="bg-danger/10 text-danger-text" />
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-lg border border-border-base bg-surface-container-lowest p-0.5">
              <button
                type="button"
                onClick={() => setView('kanban')}
                aria-pressed={view === 'kanban'}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-semibold transition ${
                  view === 'kanban' ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <KanbanSquare size={16} /> Kanban
              </button>
              <button
                type="button"
                onClick={() => setView('table')}
                aria-pressed={view === 'table'}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-semibold transition ${
                  view === 'table' ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <Table2 size={16} /> Table
              </button>
            </div>
            {hasPermission('boards:delete') && (
              <button
                type="button"
                onClick={async () => {
                  if (await confirm({ title: `Delete "${board.name}"?`, message: 'This removes all its groups and tasks.', confirmLabel: 'Delete' })) {
                    deleteBoardMutation.mutate()
                  }
                }}
                disabled={deleteBoardMutation.isPending}
                className="rounded-lg border border-border-base p-2 text-on-surface-variant transition hover:border-danger/40 hover:bg-danger/10 hover:text-danger-text disabled:opacity-60"
                aria-label="Delete board"
                title="Delete board"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
          <label className="relative block sm:w-64">
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-outline" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search tasks"
              aria-label="Search tasks"
              className={`${toolbarInput} w-full pl-9`}
            />
          </label>
          <select
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
            aria-label="Filter by priority"
            className={toolbarInput}
          >
            <option value="">All priorities</option>
            {PRIORITY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option.charAt(0) + option.slice(1).toLowerCase()}
              </option>
            ))}
          </select>
          {profile?.employeeId && (
            <button
              type="button"
              onClick={() => setMineOnly((value) => !value)}
              aria-pressed={mineOnly}
              className={`flex h-9 items-center gap-1.5 rounded-lg border px-3 text-sm font-semibold transition ${
                mineOnly
                  ? 'border-primary/40 bg-primary/10 text-primary'
                  : 'border-border-base bg-surface-container-lowest text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <UserRound size={15} />
              My tasks
            </button>
          )}
          {isFiltered && (
            <button
              type="button"
              onClick={clearFilters}
              className="flex h-9 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-on-surface-variant transition hover:text-primary"
            >
              <BrushCleaning size={15} />
              Clear
            </button>
          )}
          {view === 'table' && hasPermission('board-groups:manage') && (
            <div className="sm:ml-auto sm:w-48">{addGroupControl}</div>
          )}
        </div>
      </div>

      {view === 'kanban' ? (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDragCancel={() => setDraggingId(null)}
        >
          {/* Fixed-height lane so each column scrolls on its own and the board scrolls sideways. */}
          <div className="-mx-1 flex h-[calc(var(--app-vh)*100-17rem)] min-h-[26rem] items-stretch gap-3 overflow-x-auto px-1 pb-3">
            {groups.map((group, index) => (
              <BoardGroupColumn
                key={group.id}
                group={group}
                tasks={visibleByGroup.get(group.id) ?? []}
                isFiltered={isFiltered}
                onTaskClick={(task) => setActiveTaskId(task.id)}
                onAddTask={(groupId, title) => createTaskMutation.mutate({ groupId, title })}
                canCreateTask={hasPermission('tasks:create')}
                canManageGroup={hasPermission('board-groups:manage')}
                onRenameGroup={(name) => renameGroupMutation.mutate({ groupId: group.id, name })}
                onDeleteGroup={async () => {
                  if (await confirm({ title: `Delete "${group.name}"?`, message: 'This removes all its tasks.', confirmLabel: 'Delete' })) {
                    deleteGroupMutation.mutate(group.id)
                  }
                }}
                onMoveGroup={(direction) => moveGroup(group.id, direction)}
                isFirst={index === 0}
                isLast={index === groups.length - 1}
              />
            ))}
            {hasPermission('board-groups:manage') && <div className="w-[18.5rem] shrink-0">{addGroupControl}</div>}
          </div>
          <DragOverlay dropAnimation={{ duration: 180, easing: 'ease-out' }}>
            {draggingTask ? (
              <div className="w-[17.5rem]">
                <TaskCardView task={draggingTask} done={doneGroupIds.has(draggingTask.groupId)} lifted />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      ) : (
        <BoardTableView
          groups={groups}
          tasksByGroup={visibleByGroup}
          onTaskClick={(task) => setActiveTaskId(task.id)}
          onAddTask={(groupId, title) => createTaskMutation.mutate({ groupId, title })}
          canCreateTask={hasPermission('tasks:create')}
          canManageGroup={hasPermission('board-groups:manage')}
          onRenameGroup={(groupId, name) => renameGroupMutation.mutate({ groupId, name })}
          onDeleteGroup={async (groupId, name) => {
            if (await confirm({ title: `Delete "${name}"?`, message: 'This removes all its tasks.', confirmLabel: 'Delete' })) {
              deleteGroupMutation.mutate(groupId)
            }
          }}
          onMoveGroup={moveGroup}
        />
      )}

      {activeTaskId && <TaskDetailModal taskId={activeTaskId} onClose={() => setActiveTaskId(null)} />}
    </div>
  )
}

const BoardPage = () => {
  const { boardId } = useParams<{ boardId: string }>()
  if (!boardId) return null

  return (
    <RequirePermission permission="tasks:read">
      <BoardPageContent boardId={boardId} />
    </RequirePermission>
  )
}

export default BoardPage
