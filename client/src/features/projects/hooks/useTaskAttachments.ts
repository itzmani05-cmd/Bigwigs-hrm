import { api, toastApiError } from '@/shared/api/client'
import type { TaskAttachment } from '@/shared/types/api'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

/** A task's files: listing, uploading and removing them. */
export const useTaskAttachments = (taskId: string, invalidateTask: () => void) => {
  const queryClient = useQueryClient()

  const { data: attachments } = useQuery({
    queryKey: ['task-attachments', taskId],
    queryFn: async () => (await api.get<TaskAttachment[]>(`/tasks/${taskId}/attachments`)).data,
  })

  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData()
      formData.append('file', file)
      return api.post(`/tasks/${taskId}/attachments`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['task-attachments', taskId] })
      invalidateTask()
      toast.success('File uploaded')
    },
    onError: (error) => toastApiError(error, 'Could not upload file.'),
  })

  const deleteAttachmentMutation = useMutation({
    mutationFn: async (attachmentId: string) => api.delete(`/attachments/${attachmentId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['task-attachments', taskId] })
      invalidateTask()
      toast.success('Attachment deleted')
    },
    onError: (error) => toastApiError(error, 'Could not delete attachment.'),
  })

  return { attachments, uploadMutation, deleteAttachmentMutation }
}
