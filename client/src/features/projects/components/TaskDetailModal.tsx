import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import Modal from '@/shared/components/ui/Modal'
import { ErrorState } from '@/shared/components/ui/States'
import { DetailRowsSkeleton } from '@/shared/components/ui/Skeleton'
import { useAuth } from '@/shared/context/AuthContext'
import { api, getApiErrorMessage } from '@/shared/api/client'
import type { ProjectMember, Task } from '@/shared/types/api'
import { inputClass } from '@/shared/components/ui/formStyles'
import DeleteTaskButton from './DeleteTaskButton'
import TaskAttachments from './TaskAttachments'
import TaskComments from './TaskComments'
import TaskSidebar from './TaskSidebar'
import TaskTitle from './TaskTitle'
import { useTaskActions } from '@/features/projects/hooks/useTaskActions'
import { useTaskAttachments } from '@/features/projects/hooks/useTaskAttachments'
import { useTaskComments } from '@/features/projects/hooks/useTaskComments'

const TaskDetailModal = ({ taskId, onClose }: { taskId: string; onClose: () => void }) => {
  const { hasPermission, profile } = useAuth()
  const queryClient = useQueryClient()
  const [renamingTitle, setRenamingTitle] = useState(false)

  const {
    data: task,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['task', taskId],
    queryFn: async () => (await api.get<Task>(`/tasks/${taskId}`)).data,
  })

  const invalidateTask = () => {
    queryClient.invalidateQueries({ queryKey: ['task', taskId] })
    queryClient.invalidateQueries({ queryKey: ['board-tasks'] })
  }

  const thread = useTaskComments(taskId, invalidateTask)
  const files = useTaskAttachments(taskId, invalidateTask)

  const { data: members } = useQuery({
    queryKey: ['project-members', task?.board?.projectId],
    queryFn: async () => (await api.get<ProjectMember[]>(`/projects/${task?.board?.projectId}/members`)).data,
    enabled: Boolean(task?.board?.projectId),
  })

  const actions = useTaskActions({ taskId, invalidateTask, onDeleted: onClose })
  const { updateMutation, deleteTaskMutation } = actions

  const canUpdate = hasPermission('tasks:update')
  const canManageAssignees = hasPermission('task-assignees:manage')

  return (
    <Modal
      title={
        <TaskTitle
          title={task?.title}
          renaming={renamingTitle}
          setRenaming={setRenamingTitle}
          canUpdate={canUpdate}
          onRename={(title) => updateMutation.mutate({ title })}
        />
      }
      subtitle={task?.board ? `${task.board.name} · ${task.group?.name ?? ''}` : undefined}
      headerActions={
        task &&
        hasPermission('tasks:delete') && (
          <DeleteTaskButton
            title={task.title}
            disabled={deleteTaskMutation.isPending}
            onDelete={() => deleteTaskMutation.mutate()}
          />
        )
      }
      onClose={onClose}
      widthClassName="max-w-3xl"
    >
      {isLoading ? (
        <div className="p-5">
          <DetailRowsSkeleton label="Loading task" />
        </div>
      ) : error || !task ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load this task.')} />
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="space-y-5 md:col-span-2">
            <div>
              <p className="mb-1 text-label-caps uppercase text-on-surface-variant">Description</p>
              <textarea
                defaultValue={task.description ?? ''}
                rows={4}
                disabled={!canUpdate}
                className={inputClass}
                onBlur={(event) => {
                  if (event.target.value !== (task.description ?? '')) {
                    updateMutation.mutate({ description: event.target.value })
                  }
                }}
              />
            </div>

            <TaskComments thread={thread} employeeId={profile?.employeeId} />

            <TaskAttachments files={files} />
          </div>

          <TaskSidebar
            task={task}
            members={members}
            canUpdate={canUpdate}
            canManageAssignees={canManageAssignees}
            actions={actions}
            showDates={Boolean(profile)}
          />
        </div>
      )}
    </Modal>
  )
}

export default TaskDetailModal
