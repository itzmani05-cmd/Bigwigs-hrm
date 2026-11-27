import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Plus, Table2, UserRound } from 'lucide-react'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import BoardTableView from './BoardTableView'
import NewTaskModal, { type NewTaskInput } from './NewTaskModal'
import TaskDetailModal from './TaskDetailModal'
import FilterBar, { filterFieldClass, type FilterChip } from '@/shared/components/ui/FilterBar'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import { useAuth } from '@/shared/context/AuthContext'
import { useConfirm } from '@/shared/context/confirmContext'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import type { Board, Task } from '@/shared/types/api'

const PRIORITY_OPTIONS = ['URGENT', 'HIGH', 'MEDIUM', 'LOW']

const toolbarInput =
  'h-9 rounded-control border border-border-base bg-surface-container-lowest px-3 text-sm text-on-surface shadow-sm transition duration-150 placeholder:text-outline hover:border-outline-variant focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

/**
 * A project's tasks as a grouped table. Boards are hidden from
 * the UI: the server hands back the project's one task board (creating a
 * default one on first open), and its groups are the columns.
 */
const ProjectTasksTab = ({
  projectId,
  startCreating = false,
  onCreatingStarted,
}: {
  projectId: string
  /** The page header's "Add task" button opens the New task dialog straight away. */
  startCreating?: boolean
  onCreatingStarted?: () => void
}) => {
  const { hasPermission, profile } = useAuth()
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null)
  const [creatingTask, setCreatingTask] = useState(false)
  useEffect(() => {
    if (!startCreating) return
    setCreatingTask(true)
    onCreatingStarted?.()
  }, [startCreating, onCreatingStarted])
  const [addingGroup, setAddingGroup] = useState(false)
  const [groupName, setGroupName] = useState('')
  const [search, setSearch] = useState('')
  const [priority, setPriority] = useState('')
  const [mineOnly, setMineOnly] = useState(false)
  const [assigneeId, setAssigneeId] = useState('')

  const boardKey = ['project-task-board', projectId]
  const {
    data: board,
    isLoading: boardLoading,
    error: boardError,
  } = useQuery({
    queryKey: boardKey,
    queryFn: async () => (await api.get<Board>(`/projects/${projectId}/task-board`)).data,
  })
  const boardId = board?.id

  const tasksKey = ['board-tasks', boardId]
  const {
    data: tasks,
    isLoading: tasksLoading,
    error: tasksError,
  } = useQuery({
    queryKey: tasksKey,
    queryFn: async () => (await api.get<Task[]>(`/boards/${boardId}/tasks`)).data,
    enabled: Boolean(boardId),
  })

  const refreshBoard = () => queryClient.invalidateQueries({ queryKey: boardKey })
  const refreshTasks = () => queryClient.invalidateQueries({ queryKey: tasksKey })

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

  // The checkbox moves a task into the board's done column, or back to the first open one.
  const toggleDoneMutation = useMutation({
    mutationFn: async ({ taskId, groupId }: { taskId: string; groupId: string }) =>
      (await api.patch(`/tasks/${taskId}/move`, { groupId })).data,
    onSuccess: refreshTasks,
    onError: (error) => toastApiError(error, 'Could not update task.'),
  })

  const dueDateMutation = useMutation({
    mutationFn: async ({ taskId, dueDate }: { taskId: string; dueDate: string | null }) =>
      (await api.patch(`/tasks/${taskId}`, { dueDate })).data,
    onSuccess: refreshTasks,
    onError: (error) => toastApiError(error, 'Could not set the due date.'),
  })

  const deleteTaskMutation = useMutation({
    mutationFn: async (taskId: string) => api.delete(`/tasks/${taskId}`),
    onSuccess: () => {
      refreshTasks()
      toast.success('Task deleted')
    },
    onError: (error) => toastApiError(error, 'Could not delete task.'),
  })

  const reorderGroupsMutation = useMutation({
    mutationFn: async (orderedIds: string[]) =>
      (await api.patch(`/boards/${boardId}/groups/reorder`, { groups: orderedIds.map((id) => ({ id })) })).data,
    onSuccess: refreshBoard,
    onError: (error) => toastApiError(error, 'Could not reorder columns.'),
  })

  if (boardLoading || tasksLoading) {
    return (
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

  // Filters only change what is shown; hidden tasks keep their order.
  const query = search.trim().toLowerCase()
  const isFiltered = Boolean(query || priority || mineOnly || assigneeId)
  const matches = (task: Task) =>
    (!query || task.title.toLowerCase().includes(query) || task.description?.toLowerCase().includes(query)) &&
    (!priority || task.priority === priority) &&
    (!assigneeId || task.assignees.some((assignee) => assignee.employeeId === assigneeId)) &&
    (!mineOnly || task.assignees.some((assignee) => assignee.employeeId === profile?.employeeId))

  // People who actually have tasks here, for the Assignee filter.
  const assigneeOptions = new Map<string, string>()
  for (const task of allTasks) {
    for (const assignee of task.assignees) {
      const { employee } = assignee
      assigneeOptions.set(
        assignee.employeeId,
        employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' '),
      )
    }
  }
  const visibleByGroup = new Map<string, Task[]>()
  for (const [groupId, groupTasks] of tasksByGroup) {
    visibleByGroup.set(groupId, isFiltered ? groupTasks.filter(matches) : groupTasks)
  }

  const canCreateTask = hasPermission('tasks:create')
  const canUpdateTask = hasPermission('tasks:update')
  const canDeleteTask = hasPermission('tasks:delete')
  const canManageGroup = hasPermission('board-groups:manage')

  const toggleDone = (task: Task) => {
    const target =
      (task.group?.isDone ?? groups.find((group) => group.id === task.groupId)?.isDone)
        ? groups.find((group) => !group.isDone)
        : groups.find((group) => group.isDone)
    if (!target) {
      toast.info('Add a done column to mark tasks as finished.')
      return
    }
    toggleDoneMutation.mutate({ taskId: task.id, groupId: target.id })
  }

  const deleteTask = async (task: Task) => {
    if (
      await confirm({
        title: `Delete "${task.title}"?`,
        message: 'The task, its comments and attachments are removed permanently.',
        confirmLabel: 'Delete',
      })
    ) {
      deleteTaskMutation.mutate(task.id)
    }
  }

  const filterChips: FilterChip[] = []
  if (assigneeId)
    filterChips.push({
      label: `Assignee: ${assigneeOptions.get(assigneeId) ?? 'Selected'}`,
      onRemove: () => setAssigneeId(''),
    })
  if (priority)
    filterChips.push({
      label: `Priority: ${priority.charAt(0) + priority.slice(1).toLowerCase()}`,
      onRemove: () => setPriority(''),
    })
  if (mineOnly) filterChips.push({ label: 'My tasks', onRemove: () => setMineOnly(false) })
  if (query) filterChips.push({ label: `Search: ${search.trim()}`, onRemove: () => setSearch('') })

  const clearFilters = () => {
    setSearch('')
    setPriority('')
    setMineOnly(false)
    setAssigneeId('')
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

  return (
    <div className="flex flex-col gap-4">
      <FilterBar
        search={{ value: search, onChange: setSearch, placeholder: 'Search tasks...' }}
        onReset={clearFilters}
        hasFilters={isFiltered}
        chips={filterChips.length > 1 ? filterChips : undefined}
        compact
      >
        <select
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
          aria-label="Priority"
          className={filterFieldClass}
        >
          <option value="">Priority</option>
          {PRIORITY_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option.charAt(0) + option.slice(1).toLowerCase()}
            </option>
          ))}
        </select>
        <select
          value={assigneeId}
          onChange={(event) => setAssigneeId(event.target.value)}
          aria-label="Assignee"
          className={filterFieldClass}
        >
          <option value="">Assignee</option>
          {[...assigneeOptions].map(([id, name]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
        {profile?.employeeId && (
          <button
            type="button"
            onClick={() => setMineOnly((value) => !value)}
            aria-pressed={mineOnly}
            className={`flex h-9 items-center justify-center gap-2 rounded-control border px-3 text-[13px] font-semibold transition max-sm:w-full ${
              mineOnly
                ? 'border-primary/40 bg-primary/10 text-primary'
                : 'border-border-base bg-surface-container-lowest text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <UserRound size={16} />
            My tasks
          </button>
        )}
      </FilterBar>

      {groups.length === 0 ? (
        <div className="rounded-surface border border-dashed border-border-base bg-surface-container-lowest">
          <EmptyState
            icon={Table2}
            message="No columns on this board yet"
            hint={
              canManageGroup
                ? 'Add a column such as To do, In progress or Done, then start adding tasks.'
                : 'A column must be added before tasks can be created.'
            }
            action={canManageGroup ? <div className="w-56">{addGroupControl}</div> : undefined}
          />
        </div>
      ) : (
        <>
          <BoardTableView
            groups={groups}
            tasksByGroup={visibleByGroup}
            onTaskClick={(task) => setActiveTaskId(task.id)}
            onAddTask={(groupId, title) => createTaskMutation.mutate({ groupId, title })}
            canCreateTask={canCreateTask}
            canUpdateTask={canUpdateTask}
            canDeleteTask={canDeleteTask}
            canManageGroup={canManageGroup}
            onToggleDone={toggleDone}
            onSetDueDate={(task, dueDate) => dueDateMutation.mutate({ taskId: task.id, dueDate })}
            onDeleteTask={deleteTask}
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
