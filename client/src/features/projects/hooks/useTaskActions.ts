import { api, toastApiError } from '@/shared/api/client'
import type { Task } from '@/shared/types/api'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'

type Options = {
  taskId: string
  invalidateTask: () => void
  onDeleted: () => void
}

/** Changing a task's fields and assignees, and deleting it. */
export const useTaskActions = ({ taskId, invalidateTask, onDeleted }: Options) => {
  const queryClient = useQueryClient()
  const [newAssigneeId, setNewAssigneeId] = useState('')

  const updateMutation = useMutation({
    mutationFn: async (data: Partial<Pick<Task, 'title' | 'description' | 'priority' | 'dueDate'>>) =>
      (await api.patch(`/tasks/${taskId}`, data)).data,
    onSuccess: invalidateTask,
    onError: (error) => toastApiError(error, 'Could not update task.'),
  })

  const deleteTaskMutation = useMutation({
    mutationFn: async () => api.delete(`/tasks/${taskId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['board-tasks'] })
      onDeleted()
      toast.success('Task deleted')
    },
    onError: (error) => toastApiError(error, 'Could not delete task.'),
  })

  const addAssigneeMutation = useMutation({
    mutationFn: async (employeeId: string) => api.post(`/tasks/${taskId}/assignees`, { employeeId }),
    onSuccess: () => {
      setNewAssigneeId('')
      invalidateTask()
      toast.success('Assignee added')
    },
    onError: (error) => toastApiError(error, 'Could not add assignee.'),
  })

  const removeAssigneeMutation = useMutation({
    mutationFn: async (employeeId: string) => api.delete(`/tasks/${taskId}/assignees/${employeeId}`),
    onSuccess: () => {
      invalidateTask()
      toast.success('Assignee removed')
    },
    onError: (error) => toastApiError(error, 'Could not remove assignee.'),
  })

  return {
    newAssigneeId,
    setNewAssigneeId,
    updateMutation,
    deleteTaskMutation,
    addAssigneeMutation,
    removeAssigneeMutation,
  }
}
