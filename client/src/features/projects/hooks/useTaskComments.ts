import { api, toastApiError } from '@/shared/api/client'
import type { TaskComment } from '@/shared/types/api'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'

/** A task's comments, with the new-comment draft and the comment being edited. */
export const useTaskComments = (taskId: string, invalidateTask: () => void) => {
  const queryClient = useQueryClient()
  const [commentText, setCommentText] = useState('')
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null)
  const [editingCommentText, setEditingCommentText] = useState('')

  const { data: comments } = useQuery({
    queryKey: ['task-comments', taskId],
    queryFn: async () => (await api.get<TaskComment[]>(`/tasks/${taskId}/comments`)).data,
  })

  const addCommentMutation = useMutation({
    mutationFn: async (content: string) => (await api.post(`/tasks/${taskId}/comments`, { content })).data,
    onSuccess: () => {
      setCommentText('')
      queryClient.invalidateQueries({ queryKey: ['task-comments', taskId] })
      invalidateTask()
    },
    onError: (error) => toastApiError(error, 'Could not add comment.'),
  })

  const deleteCommentMutation = useMutation({
    mutationFn: async (commentId: string) => api.delete(`/comments/${commentId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['task-comments', taskId] })
      invalidateTask()
      toast.success('Comment deleted')
    },
    onError: (error) => toastApiError(error, 'Could not delete comment.'),
  })

  const editCommentMutation = useMutation({
    mutationFn: async ({ commentId, content }: { commentId: string; content: string }) =>
      (await api.patch(`/comments/${commentId}`, { content })).data,
    onSuccess: () => {
      setEditingCommentId(null)
      queryClient.invalidateQueries({ queryKey: ['task-comments', taskId] })
    },
    onError: (error) => toastApiError(error, 'Could not update comment.'),
  })

  return {
    comments,
    commentText,
    setCommentText,
    editingCommentId,
    setEditingCommentId,
    editingCommentText,
    setEditingCommentText,
    addCommentMutation,
    deleteCommentMutation,
    editCommentMutation,
  }
}
