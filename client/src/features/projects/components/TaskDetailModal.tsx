import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Check, Download, Paperclip, Pencil, Send, Trash2, UserPlus, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { toast } from 'sonner'
import Modal from '@/shared/components/ui/Modal'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { DetailRowsSkeleton, ListSkeleton } from '@/shared/components/ui/Skeleton'
import { useAuth } from '@/shared/context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import type { ProjectMember, Task, TaskAttachment, TaskComment } from '@/shared/types/api'
import { formatDate, formatDateTime } from '@/shared/utils/format'
import { useConfirm } from '@/shared/context/confirmContext'
import AvatarPhoto from '@/shared/components/ui/AvatarPhoto'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import { MAX_UPLOAD_LABEL, uploadSizeError } from '@/shared/utils/uploads'
import { inputClass } from '@/shared/components/ui/formStyles'

const PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'URGENT']


const personName = (person: { displayName: string | null; firstName: string; lastName: string | null }) =>
  person.displayName || [person.firstName, person.lastName].filter(Boolean).join(' ')

const initials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

const formatBytes = (bytes: number | null) => {
  if (bytes === null) return ''
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

const TaskDetailModal = ({ taskId, onClose }: { taskId: string; onClose: () => void }) => {
  const { hasPermission, profile } = useAuth()
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [commentText, setCommentText] = useState('')
  const [newAssigneeId, setNewAssigneeId] = useState('')
  const [renamingTitle, setRenamingTitle] = useState(false)
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null)
  const [editingCommentText, setEditingCommentText] = useState('')

  const { data: task, isLoading, error } = useQuery({
    queryKey: ['task', taskId],
    queryFn: async () => (await api.get<Task>(`/tasks/${taskId}`)).data,
  })

  const { data: comments } = useQuery({
    queryKey: ['task-comments', taskId],
    queryFn: async () => (await api.get<TaskComment[]>(`/tasks/${taskId}/comments`)).data,
  })

  const { data: attachments } = useQuery({
    queryKey: ['task-attachments', taskId],
    queryFn: async () => (await api.get<TaskAttachment[]>(`/tasks/${taskId}/attachments`)).data,
  })

  const { data: members } = useQuery({
    queryKey: ['project-members', task?.board?.projectId],
    queryFn: async () => (await api.get<ProjectMember[]>(`/projects/${task?.board?.projectId}/members`)).data,
    enabled: Boolean(task?.board?.projectId),
  })

  const invalidateTask = () => {
    queryClient.invalidateQueries({ queryKey: ['task', taskId] })
    queryClient.invalidateQueries({ queryKey: ['board-tasks'] })
  }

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
      onClose()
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

  const canUpdate = hasPermission('tasks:update')
  const canManageAssignees = hasPermission('task-assignees:manage')
  const assignedIds = new Set((task?.assignees ?? []).map((assignee) => assignee.employeeId))
  const availableMembers = (members ?? []).filter((member) => !assignedIds.has(member.employeeId))

  return (
    <Modal
      title={
        task && renamingTitle ? (
          <input
            autoFocus
            defaultValue={task.title}
            onBlur={(event) => {
              const value = event.target.value.trim()
              if (value && value !== task.title) updateMutation.mutate({ title: value })
              setRenamingTitle(false)
            }}
            onKeyDown={(event) => {
              const value = event.currentTarget.value.trim()
              if (event.key === 'Enter' && value) {
                updateMutation.mutate({ title: value })
                setRenamingTitle(false)
              }
              if (event.key === 'Escape') setRenamingTitle(false)
            }}
            className="w-full rounded-control border border-border-base bg-surface-container-lowest px-2 py-1 text-base font-bold text-on-surface focus:border-primary focus:outline-none"
          />
        ) : (
          <span
            className={canUpdate ? 'cursor-pointer hover:text-primary' : undefined}
            onClick={() => canUpdate && setRenamingTitle(true)}
          >
            {task?.title ?? 'Task'}
          </span>
        )
      }
      subtitle={task?.board ? `${task.board.name} · ${task.group?.name ?? ''}` : undefined}
      headerActions={
        task &&
        hasPermission('tasks:delete') && (
          <button
            type="button"
            onClick={async () => {
              if (await confirm({ title: `Delete "${task.title}"?`, message: 'This removes its comments and attachments too.', confirmLabel: 'Delete' })) {
                deleteTaskMutation.mutate()
              }
            }}
            disabled={deleteTaskMutation.isPending}
            className="rounded-control p-1.5 text-on-surface-variant transition hover:bg-danger/10 hover:text-danger-text disabled:opacity-60"
            aria-label="Delete task"
          >
            <Trash2 size={16} />
          </button>
        )
      }
      onClose={onClose}
      widthClassName="max-w-3xl"
    >
      {isLoading ? (
        <div className="p-5"><DetailRowsSkeleton label="Loading task" /></div>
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

            <div>
              <p className="mb-2 text-label-caps uppercase text-on-surface-variant">Comments</p>
              <div className="space-y-3">
                {!comments ? (
                  <ListSkeleton rows={2} label="Loading comments" />
                ) : comments.length === 0 ? (
                  <EmptyState message="No comments yet." />
                ) : (
                  comments.map((comment) => {
                    const isOwnComment = Boolean(profile?.employeeId) && comment.author.id === profile?.employeeId
                    const isEditing = editingCommentId === comment.id
                    return (
                      <div key={comment.id} className="flex gap-2">
                        <div className="relative flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary-container text-[11px] font-bold text-on-primary">
                          {initials(personName(comment.author))}
                          <AvatarPhoto src={employeePhotoSrc(comment.author.id, comment.author.profilePhotoUrl)} />
                        </div>
                        <div className="flex-1 rounded-control bg-surface-container-low px-3 py-2">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-semibold text-on-surface">{personName(comment.author)}</p>
                            <div className="flex items-center gap-2">
                              <span className="text-[11px] text-on-surface-variant">
                                {formatDateTime(comment.createdAt)}
                                {comment.updatedAt !== comment.createdAt && ' (edited)'}
                              </span>
                              {isOwnComment && !isEditing && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingCommentId(comment.id)
                                    setEditingCommentText(comment.content)
                                  }}
                                  className="text-on-surface-variant hover:text-primary"
                                  aria-label="Edit comment"
                                >
                                  <Pencil size={12} />
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => deleteCommentMutation.mutate(comment.id)}
                                className="text-on-surface-variant hover:text-danger-text"
                                aria-label="Delete comment"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>
                          {isEditing ? (
                            <form
                              className="mt-1 flex items-center gap-2"
                              onSubmit={(event) => {
                                event.preventDefault()
                                if (editingCommentText.trim()) {
                                  editCommentMutation.mutate({ commentId: comment.id, content: editingCommentText.trim() })
                                }
                              }}
                            >
                              <input
                                autoFocus
                                value={editingCommentText}
                                onChange={(event) => setEditingCommentText(event.target.value)}
                                onKeyDown={(event) => {
                                  if (event.key === 'Escape') setEditingCommentId(null)
                                }}
                                className={`${inputClass} py-1.5`}
                              />
                              <button
                                type="submit"
                                disabled={!editingCommentText.trim() || editCommentMutation.isPending}
                                className="shrink-0 rounded-control bg-primary p-1.5 text-on-primary transition hover:bg-primary-container disabled:opacity-50"
                                aria-label="Save comment"
                              >
                                <Check size={14} />
                              </button>
                            </form>
                          ) : (
                            <p className="mt-1 whitespace-pre-wrap text-sm text-on-surface">{comment.content}</p>
                          )}
                        </div>
                      </div>
                    )
                  })
                )}
              </div>
              <form
                className="mt-3 flex items-center gap-2"
                onSubmit={(event) => {
                  event.preventDefault()
                  if (commentText.trim()) addCommentMutation.mutate(commentText.trim())
                }}
              >
                <input
                  value={commentText}
                  onChange={(event) => setCommentText(event.target.value)}
                  placeholder="Add a comment..."
                  className={inputClass}
                />
                <button
                  type="submit"
                  disabled={!commentText.trim() || addCommentMutation.isPending}
                  className="shrink-0 rounded-control bg-primary p-2 text-on-primary transition hover:bg-primary-container disabled:opacity-50"
                  aria-label="Send comment"
                >
                  <Send size={16} />
                </button>
              </form>
            </div>

            <div>
              <p className="mb-2 text-label-caps uppercase text-on-surface-variant">Attachments</p>
              {!attachments ? (
                <ListSkeleton rows={2} avatar={false} trailing label="Loading attachments" />
              ) : attachments.length === 0 ? (
                <EmptyState message="No attachments yet." />
              ) : (
                <div className="space-y-2">
                  {attachments.map((attachment) => (
                    <div
                      key={attachment.id}
                      className="flex items-center justify-between gap-2 rounded-control border border-border-base px-3 py-2"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <Paperclip size={14} className="shrink-0 text-on-surface-variant" />
                        <div className="min-w-0">
                          <p className="truncate text-sm text-on-surface">{attachment.fileName}</p>
                          <p className="text-xs text-on-surface-variant">
                            {formatBytes(attachment.fileSize)} · {personName(attachment.uploader)} ·{' '}
                            {formatDate(attachment.createdAt)}
                          </p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-1">
                        <a
                          href={`${api.defaults.baseURL}/attachments/${attachment.id}/download`}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-control p-1.5 text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                          aria-label="Download"
                        >
                          <Download size={14} />
                        </a>
                        <button
                          type="button"
                          onClick={() => deleteAttachmentMutation.mutate(attachment.id)}
                          className="rounded-control p-1.5 text-on-surface-variant hover:bg-danger/10 hover:text-danger-text"
                          aria-label="Delete attachment"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0]
                  event.target.value = ''
                  if (!file) return
                  const tooLarge = uploadSizeError(file)
                  if (tooLarge) toast.error(tooLarge)
                  else uploadMutation.mutate(file)
                }}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadMutation.isPending}
                className="mt-2 flex items-center gap-1.5 rounded-control border border-dashed border-border-base px-3 py-2 text-xs font-semibold text-on-surface-variant transition hover:border-primary hover:text-primary disabled:opacity-60"
              >
                <Paperclip size={14} />
                {uploadMutation.isPending ? 'Uploading...' : `Upload file (max ${MAX_UPLOAD_LABEL})`}
              </button>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <p className="mb-1 text-label-caps uppercase text-on-surface-variant">Priority</p>
              <select
                defaultValue={task.priority}
                disabled={!canUpdate}
                className={inputClass}
                onChange={(event) => updateMutation.mutate({ priority: event.target.value })}
              >
                {PRIORITIES.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <p className="mb-1 text-label-caps uppercase text-on-surface-variant">Due date</p>
              <input
                type="date"
                defaultValue={task.dueDate ? task.dueDate.slice(0, 10) : ''}
                disabled={!canUpdate}
                className={inputClass}
                onChange={(event) => updateMutation.mutate({ dueDate: event.target.value || undefined })}
              />
            </div>

            <div>
              <p className="mb-2 text-label-caps uppercase text-on-surface-variant">Assignees</p>
              <div className="space-y-2">
                {task.assignees.length === 0 && (
                  <p className="text-xs text-on-surface-variant">No one assigned yet.</p>
                )}
                {task.assignees.map((assignee) => (
                  <div key={assignee.id} className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="relative flex h-6 w-6 items-center justify-center overflow-hidden rounded-full bg-primary-container text-[11px] font-bold text-on-primary">
                        {initials(personName(assignee.employee))}
                        <AvatarPhoto src={employeePhotoSrc(assignee.employee.id, assignee.employee.profilePhotoUrl)} />
                      </div>
                      <span className="text-sm text-on-surface">{personName(assignee.employee)}</span>
                    </div>
                    {canManageAssignees && (
                      <button
                        type="button"
                        onClick={() => removeAssigneeMutation.mutate(assignee.employeeId)}
                        className="text-on-surface-variant hover:text-danger-text"
                        aria-label="Remove assignee"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
              {canManageAssignees && (
                <div className="mt-2 flex items-center gap-2">
                  <select
                    value={newAssigneeId}
                    onChange={(event) => setNewAssigneeId(event.target.value)}
                    className={inputClass}
                  >
                    <option value="">Add assignee...</option>
                    {availableMembers.map((member) => (
                      <option key={member.employeeId} value={member.employeeId}>
                        {personName(member.employee)}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    disabled={!newAssigneeId}
                    onClick={() => addAssigneeMutation.mutate(newAssigneeId)}
                    className="shrink-0 rounded-control bg-primary p-2 text-on-primary transition hover:bg-primary-container disabled:opacity-50"
                    aria-label="Assign"
                  >
                    <UserPlus size={16} />
                  </button>
                </div>
              )}
            </div>

            {profile && (
              <p className="text-[11px] text-on-surface-variant">
                Created {formatDate(task.createdAt)} · Updated{' '}
                {formatDate(task.updatedAt)}
              </p>
            )}
          </div>
        </div>
      )}
    </Modal>
  )
}

export default TaskDetailModal
