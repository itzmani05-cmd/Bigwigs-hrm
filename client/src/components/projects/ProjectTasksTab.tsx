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
import { AlertTriangle, BrushCleaning, CheckCircle2, ChevronDown, KanbanSquare, ListChecks, Plus, Search, Table2, UserRound } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import BoardGroupColumn from './BoardGroupColumn'
import BoardTableView from './BoardTableView'
import NewTaskModal, { type NewTaskInput } from './NewTaskModal'
import { TaskCardView } from './TaskCard'
import TaskDetailModal from './TaskDetailModal'
import { daysFromToday } from '../team/teamFormat'
import { buttonClass } from '../ui/Button'
import { EmptyState, ErrorState } from '../ui/States'
import { Skeleton, SkeletonRegion, TableSkeleton } from '../ui/Skeleton'
import { useAuth } from '../../context/AuthContext'
import { useConfirm } from '../../context/confirmContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { Board, Task } from '../../types/api'

type TaskView = 'kanban' | 'table'

const PRIORITY_OPTIONS = ['URGENT', 'HIGH', 'MEDIUM', 'LOW']
const VIEW_STORAGE_KEY = 'bigwigs-task-view'

const toolbarInput =
  'h-9 rounded-control border border-border-base bg-surface-container-lowest px-3 text-sm text-on-surface shadow-sm transition duration-150 placeholder:text-outline hover:border-outline-variant focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const readView = (): TaskView => {
  try {
    return localStorage.getItem(VIEW_STORAGE_KEY) === 'table' ? 'table' : 'kanban'
  } catch {
    return 'kanban'
  }
}

const StatPill = ({ icon: Icon, label, tone }: { icon: typeof ListChecks; label: string; tone: string }) => (
  <span className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${tone}`}>
    <Icon size={13} />
    {label}
  </span>
)

const KanbanSkeleton = () => (
  <SkeletonRegion label="Loading tasks" className="flex gap-3 overflow-hidden">
    {Array.from({ length: 4 }, (_, column) => (
      <div key={column} className="w-[18.5rem] shrink-0 space-y-2 rounded-surface border border-border-base bg-surface-container-low p-3">
        <Skeleton className="mb-3 h-4 w-24" />
        {Array.from({ length: 3 - (column % 2) }, (_, card) => (
          <Skeleton key={card} className="h-20 w-full rounded-control" />
        ))}
      </div>
    ))}
  </SkeletonRegion>
)

/**
 * A project's tasks as a kanban board or grouped table. Boards are hidden from
 * the UI: the server hands back the project's one task board (creating a
 * default one on first open), and its groups are the columns.
 */
const ProjectTasksTab = ({ projectId }: { projectId: string }) => {
  const { hasPermission, profile } = useAuth()
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const [view, setViewState] = useState<TaskView>(readView)
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null)
  const [creatingTask, setCreatingTask] = useState(false)
  const [addingGroup, setAddingGroup] = useState(false)
  const [groupName, setGroupName] = useState('')
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [priority, setPriority] = useState('')
  const [mineOnly, setMineOnly] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const setView = (next: TaskView) => {
    setViewState(next)
    try {
      localStorage.setItem(VIEW_STORAGE_KEY, next)
    } catch {
      // ignore write failures (private browsing, storage disabled, etc.)
    }
  }

  const boardKey = ['project-task-board', projectId]
  const { data: board, isLoading: boardLoading, error: boardError } = useQuery({
    queryKey: boardKey,
    queryFn: async () => (await api.get<Board>(`/projects/${projectId}/task-board`)).data,
  })
  const boardId = board?.id

  const tasksKey = ['board-tasks', boardId]
  const { data: tasks, isLoading: tasksLoading, error: tasksError } = useQuery({
    queryKey: tasksKey,
    queryFn: async () => (await api.get<Task[]>(`/boards/${boardId}/tasks`)).data,
    enabled: Boolean(boardId),
  })

  const refreshBoard = () => queryClient.invalidateQueries({ queryKey: boardKey })
  const refreshTasks = () => queryClient.invalidateQueries({ queryKey: tasksKey })

  const moveMutation = useMutation({
    mutationFn: async ({ taskId, groupId, position, sameGroup }: { taskId: string; groupId: string; position: number; sameGroup: boolean }) =>
      // Within a column it's a reorder; across columns it's a move.
      sameGroup
        ? (await api.patch(`/tasks/${taskId}/reorder`, { position })).data
        : (await api.patch(`/tasks/${taskId}/move`, { groupId, position })).data,
    onMutate: async ({ taskId, groupId, position }) => {
      await queryClient.cancelQueries({ queryKey: tasksKey })
      const previous = queryClient.getQueryData<Task[]>(tasksKey)
      queryClient.setQueryData<Task[]>(tasksKey, (old) =>
        old?.map((task) => (task.id === taskId ? { ...task, groupId, position: position - 0.5 } : task)),
      )
      return { previous }
    },
    onError: (error, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(tasksKey, context.previous)
      toastApiError(error, 'Could not move task.')
    },
    onSettled: refreshTasks,
  })

  const createTaskMutation = useMutation({
    mutationFn: async (input: Pick<NewTaskInput, 'groupId' | 'title'> & Partial<NewTaskInput>) =>
      (await api.post(`/boards/${boardId}/tasks`, input)).data,
    onSuccess: () => {
      refreshTasks()
      setCreatingTask(false)
      toast.success('Task created')
    },
    onError: (error) => toastApiError(error, 'Could not create task.'),
  })

  const createGroupMutation = useMutation({
    mutationFn: async (name: string) => (await api.post(`/boards/${boardId}/groups`, { name })).data,
    onSuccess: () => {
      setGroupName('')
      setAddingGroup(false)
      refreshBoard()
    },
    onError: (error) => toastApiError(error, 'Could not add column.'),
  })

  const renameGroupMutation = useMutation({
    mutationFn: async ({ groupId, name }: { groupId: string; name: string }) =>
      (await api.patch(`/groups/${groupId}`, { name })).data,
    onSuccess: refreshBoard,
    onError: (error) => toastApiError(error, 'Could not rename column.'),
  })

  const deleteGroupMutation = useMutation({
    mutationFn: async (groupId: string) => api.delete(`/groups/${groupId}`),
    onSuccess: () => {
      refreshBoard()
      refreshTasks()
      toast.success('Column deleted')
    },
    onError: (error) => toastApiError(error, 'Could not delete column.'),
  })

  const reorderGroupsMutation = useMutation({
    mutationFn: async (orderedIds: string[]) =>
      (await api.patch(`/boards/${boardId}/groups/reorder`, { groups: orderedIds.map((id) => ({ id })) })).data,
    onSuccess: refreshBoard,
    onError: (error) => toastApiError(error, 'Could not reorder columns.'),
  })

  if (boardLoading || tasksLoading) {
    return view === 'kanban' ? (
      <KanbanSkeleton />
    ) : (
      <div className="rounded-surface border border-border-base bg-surface-container-lowest shadow-sm">
        <TableSkeleton columns={6} rows={6} label="Loading tasks" />
      </div>
    )
  }
  if (boardError || !board) return <ErrorState message={getApiErrorMessage(boardError, 'Could not load tasks.')} />
  if (tasksError) return <ErrorState message={getApiErrorMessage(tasksError, 'Could not load tasks.')} />

  const groups = board.groups ?? []
  const allTasks = tasks ?? []
  const tasksByGroup = new Map<string, Task[]>()
  for (const group of groups) {
    tasksByGroup.set(
      group.id,
      allTasks.filter((task) => task.groupId === group.id).sort((a, b) => a.position - b.position),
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
  const doneCount = allTasks.filter((task) => doneGroupIds.has(task.groupId)).length
  const overdueCount = allTasks.filter(
    (task) => !doneGroupIds.has(task.groupId) && task.dueDate && daysFromToday(task.dueDate.slice(0, 10)) < 0,
  ).length
  const draggingTask = draggingId ? allTasks.find((task) => task.id === draggingId) : undefined

  const canCreateTask = hasPermission('tasks:create')
  const canManageGroup = hasPermission('board-groups:manage')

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

  const deleteGroup = async (groupId: string, name: string) => {
    const count = tasksByGroup.get(groupId)?.length ?? 0
    const message = count > 0 ? `This also deletes its ${count} task${count === 1 ? '' : 's'}.` : 'The column is empty.'
    if (await confirm({ title: `Delete "${name}"?`, message, confirmLabel: 'Delete' })) {
      deleteGroupMutation.mutate(groupId)
    }
  }

  const handleDragStart = (event: DragStartEvent) => setDraggingId(String(event.active.id))

  const handleDragEnd = (event: DragEndEvent) => {
    setDraggingId(null)
    const activeId = String(event.active.id)
    const overId = event.over ? String(event.over.id) : undefined
    if (!overId || activeId === overId) return

    const activeTask = allTasks.find((task) => task.id === activeId)
    if (!activeTask) return

    const overTask = allTasks.find((task) => task.id === overId)
    const targetGroupId = overTask ? overTask.groupId : overId
    if (!groups.some((group) => group.id === targetGroupId)) return

    const destination = (tasksByGroup.get(targetGroupId) ?? []).filter((task) => task.id !== activeId)
    const newIndex = overTask ? destination.findIndex((task) => task.id === overId) : destination.length

    moveMutation.mutate({
      taskId: activeId,
      groupId: targetGroupId,
      position: newIndex < 0 ? destination.length : newIndex,
      sameGroup: activeTask.groupId === targetGroupId,
    })
  }

  const addGroupControl =
    canManageGroup &&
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
        aria-label="New column name"
        className={`${toolbarInput} w-full`}
      />
    ) : (
      <button
        type="button"
        onClick={() => setAddingGroup(true)}
        className="flex w-full items-center justify-center gap-1.5 rounded-control border-2 border-dashed border-outline bg-surface-container-lowest/60 px-3 py-2.5 text-sm font-semibold text-on-surface-variant transition hover:border-primary hover:bg-primary/5 hover:text-primary"
      >
        <Plus size={16} />
        Add column
      </button>
    ))

  const viewButton = (value: TaskView, Icon: typeof KanbanSquare, label: string) => (
    <button
      type="button"
      onClick={() => setView(value)}
      aria-pressed={view === value}
      className={`flex items-center gap-1.5 rounded-control px-3 py-1.5 text-sm font-semibold transition ${
        view === value
          ? 'bg-surface-container-lowest text-primary shadow-sm'
          : 'text-on-surface-variant hover:text-on-surface'
      }`}
    >
      <Icon size={16} /> {label}
    </button>
  )

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2.5 rounded-surface border border-border-base bg-surface-container-lowest p-3 shadow-sm">
        <div className="flex flex-wrap items-center gap-1.5 border-r border-border-base pr-3">
          <StatPill icon={ListChecks} label={`${allTasks.length} tasks`} tone="bg-surface-container-high text-on-surface-variant" />
          <StatPill icon={CheckCircle2} label={`${doneCount} done`} tone="bg-success/10 text-success-text" />
          {overdueCount > 0 && (
            <StatPill icon={AlertTriangle} label={`${overdueCount} overdue`} tone="bg-danger/10 text-danger-text" />
          )}
        </div>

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
        <div className="relative">
          <select
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
            aria-label="Filter by priority"
            className={`${toolbarInput} appearance-none pr-8`}
          >
            <option value="">All priorities</option>
            {PRIORITY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option.charAt(0) + option.slice(1).toLowerCase()}
              </option>
            ))}
          </select>
          <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-outline" />
        </div>
        {profile?.employeeId && (
          <button
            type="button"
            onClick={() => setMineOnly((value) => !value)}
            aria-pressed={mineOnly}
            className={`flex h-9 items-center gap-1.5 rounded-control border px-3 text-sm font-semibold transition ${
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
            className="flex h-9 items-center gap-1.5 rounded-control px-2 text-sm font-semibold text-on-surface-variant transition hover:text-primary"
          >
            <BrushCleaning size={15} />
            Clear
          </button>
        )}
        <div className="ml-auto flex items-center gap-2">
          <div className="flex items-center gap-0.5 rounded-control bg-surface-container p-0.5">
            {viewButton('kanban', KanbanSquare, 'Kanban')}
            {viewButton('table', Table2, 'Table')}
          </div>
          {canCreateTask && groups.length > 0 && (
            <button type="button" onClick={() => setCreatingTask(true)} className={`${buttonClass('primary')} h-9`}>
              <Plus size={16} />
              Add task
            </button>
          )}
        </div>
      </div>

      {groups.length === 0 ? (
        <div className="rounded-surface border border-dashed border-border-base bg-surface-container-lowest">
          <EmptyState
            icon={KanbanSquare}
            message="No columns on this board yet"
            hint={canManageGroup ? 'Add a column such as To do, In progress or Done, then start adding tasks.' : 'A column must be added before tasks can be created.'}
            action={canManageGroup ? <div className="w-56">{addGroupControl}</div> : undefined}
          />
        </div>
      ) : view === 'kanban' ? (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDragCancel={() => setDraggingId(null)}
        >
          {/* Fixed-height lane so each column scrolls on its own and the board scrolls sideways. */}
          <div className="slim-scrollbar -mx-1 flex h-[calc(var(--app-vh)*100-22rem)] min-h-[26rem] items-stretch gap-3 overflow-x-auto px-1 pb-3">
            {groups.map((group, index) => (
              <BoardGroupColumn
                key={group.id}
                group={group}
                tasks={visibleByGroup.get(group.id) ?? []}
                isFiltered={isFiltered}
                onTaskClick={(task) => setActiveTaskId(task.id)}
                onAddTask={(groupId, title) => createTaskMutation.mutate({ groupId, title })}
                canCreateTask={canCreateTask}
                canManageGroup={canManageGroup}
                onRenameGroup={(name) => renameGroupMutation.mutate({ groupId: group.id, name })}
                onDeleteGroup={() => deleteGroup(group.id, group.name)}
                onMoveGroup={(direction) => moveGroup(group.id, direction)}
                isFirst={index === 0}
                isLast={index === groups.length - 1}
              />
            ))}
            {canManageGroup && <div className="w-[18.5rem] shrink-0">{addGroupControl}</div>}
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
        <>
        <BoardTableView
          groups={groups}
          tasksByGroup={visibleByGroup}
          onTaskClick={(task) => setActiveTaskId(task.id)}
          onAddTask={(groupId, title) => createTaskMutation.mutate({ groupId, title })}
          canCreateTask={canCreateTask}
          canManageGroup={canManageGroup}
          onRenameGroup={(groupId, name) => renameGroupMutation.mutate({ groupId, name })}
          onDeleteGroup={deleteGroup}
          onMoveGroup={moveGroup}
        />
        {canManageGroup && <div className="w-full sm:w-56">{addGroupControl}</div>}
        </>
      )}

      {creatingTask && (
        <NewTaskModal
          groups={groups}
          submitting={createTaskMutation.isPending}
          onSubmit={(input) => createTaskMutation.mutate(input)}
          onClose={() => setCreatingTask(false)}
        />
      )}
      {activeTaskId && <TaskDetailModal taskId={activeTaskId} onClose={() => setActiveTaskId(null)} />}
    </div>
  )
}

export default ProjectTasksTab
