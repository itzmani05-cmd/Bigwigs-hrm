import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { KanbanSquare, Plus, Table2, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import BoardGroupColumn from '../../components/projects/BoardGroupColumn'
import BoardTableView from '../../components/projects/BoardTableView'
import TaskDetailModal from '../../components/projects/TaskDetailModal'
import RequirePermission from '../../components/layout/RequirePermission'
import { ErrorState, Spinner } from '../../components/ui/States'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { Board, Task } from '../../types/api'

const BoardPageContent = ({ boardId }: { boardId: string }) => {
  const { hasPermission } = useAuth()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null)
  const [addingGroup, setAddingGroup] = useState(false)
  const [groupName, setGroupName] = useState('')
  const [view, setView] = useState<'kanban' | 'table'>('kanban')
  const [renamingBoard, setRenamingBoard] = useState(false)

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }))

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

  const moveGroup = (groupId: string, direction: -1 | 1) => {
    const ids = groups.map((group) => group.id)
    const index = ids.indexOf(groupId)
    const newIndex = index + direction
    if (index < 0 || newIndex < 0 || newIndex >= ids.length) return
    ;[ids[index], ids[newIndex]] = [ids[newIndex], ids[index]]
    reorderGroupsMutation.mutate(ids)
  }

  const handleDragEnd = (event: DragEndEvent) => {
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

  return (
    <div className="flex h-full flex-col gap-4">
      <nav className="flex items-center gap-2 text-caption text-on-surface-variant">
        <Link to={`/projects/${board.projectId}`} className="transition-colors hover:text-primary">
          Project
        </Link>
        <span>/</span>
        <span className="font-semibold text-on-surface">{board.name}</span>
      </nav>

      <div className="flex items-center justify-between gap-3">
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
            className="rounded-lg border border-border-base bg-surface-container-lowest px-2 py-1 text-section-heading text-on-surface focus:border-primary focus:outline-none"
          />
        ) : (
          <h1
            className={`text-section-heading text-on-surface ${hasPermission('boards:update') ? 'cursor-pointer hover:text-primary' : ''}`}
            onClick={() => hasPermission('boards:update') && setRenamingBoard(true)}
          >
            {board.name}
          </h1>
        )}
        <div className="flex items-center gap-2">
          {hasPermission('boards:delete') && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm(`Delete "${board.name}"? This removes all its groups and tasks.`)) {
                  deleteBoardMutation.mutate()
                }
              }}
              disabled={deleteBoardMutation.isPending}
              className="rounded-lg p-2 text-on-surface-variant transition hover:bg-danger/10 hover:text-danger disabled:opacity-60"
              aria-label="Delete board"
            >
              <Trash2 size={16} />
            </button>
          )}
          <div className="flex items-center rounded-lg border border-border-base bg-surface-container-lowest p-0.5">
            <button
              type="button"
              onClick={() => setView('kanban')}
              aria-pressed={view === 'kanban'}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-body-semibold transition ${
                view === 'kanban'
                  ? 'bg-primary text-white'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <KanbanSquare size={16} /> Kanban
            </button>
            <button
              type="button"
              onClick={() => setView('table')}
              aria-pressed={view === 'table'}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-body-semibold transition ${
                view === 'table'
                  ? 'bg-primary text-white'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Table2 size={16} /> Table
            </button>
          </div>
          {hasPermission('board-groups:manage') &&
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
              placeholder="Group name"
              className="rounded-lg border border-border-base bg-surface-container-lowest px-3 py-1.5 text-sm focus:border-primary focus:outline-none"
            />
          ) : (
            <button
              type="button"
              onClick={() => setAddingGroup(true)}
              className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white transition hover:bg-primary-container"
            >
              <Plus size={16} />
              Add Group
            </button>
          ))}
        </div>
      </div>

      {view === 'kanban' ? (
        <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
          <div className="flex flex-1 gap-4 overflow-x-auto pb-4">
            {groups.map((group, index) => (
              <BoardGroupColumn
                key={group.id}
                group={group}
                tasks={tasksByGroup.get(group.id) ?? []}
                onTaskClick={(task) => setActiveTaskId(task.id)}
                onAddTask={(groupId, title) => createTaskMutation.mutate({ groupId, title })}
                canCreateTask={hasPermission('tasks:create')}
                canManageGroup={hasPermission('board-groups:manage')}
                onRenameGroup={(name) => renameGroupMutation.mutate({ groupId: group.id, name })}
                onDeleteGroup={() => {
                  if (window.confirm(`Delete "${group.name}"? This removes all its tasks.`)) {
                    deleteGroupMutation.mutate(group.id)
                  }
                }}
                onMoveGroup={(direction) => moveGroup(group.id, direction)}
                isFirst={index === 0}
                isLast={index === groups.length - 1}
              />
            ))}
          </div>
        </DndContext>
      ) : (
        <BoardTableView
          groups={groups}
          tasksByGroup={tasksByGroup}
          onTaskClick={(task) => setActiveTaskId(task.id)}
          onAddTask={(groupId, title) => createTaskMutation.mutate({ groupId, title })}
          canCreateTask={hasPermission('tasks:create')}
          canManageGroup={hasPermission('board-groups:manage')}
          onRenameGroup={(groupId, name) => renameGroupMutation.mutate({ groupId, name })}
          onDeleteGroup={(groupId, name) => {
            if (window.confirm(`Delete "${name}"? This removes all its tasks.`)) {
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
