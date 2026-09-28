import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { LayoutGrid, Pencil, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { z } from 'zod'
import EditBoardModal from './EditBoardModal'
import { Card } from '../ui/Card'
import { EmptyState, ErrorState, Spinner } from '../ui/States'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { Board } from '../../types/api'

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  description: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

const inputClass =
  'w-full rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const ProjectBoardsTab = ({ projectId }: { projectId: string }) => {
  const { hasPermission } = useAuth()
  const queryClient = useQueryClient()
  const [showForm, setShowForm] = useState(false)
  const [editingBoard, setEditingBoard] = useState<Board | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const { data: boards, isLoading, error } = useQuery({
    queryKey: ['boards', projectId],
    queryFn: async () => (await api.get<Board[]>(`/projects/${projectId}/boards`)).data,
  })

  const createMutation = useMutation({
    mutationFn: async (values: FormValues) => (await api.post(`/projects/${projectId}/boards`, values)).data,
    onSuccess: () => {
      reset()
      setShowForm(false)
      queryClient.invalidateQueries({ queryKey: ['boards', projectId] })
      toast.success('Board created')
    },
    onError: (err) => toastApiError(err, 'Could not create board.'),
  })

  const deleteMutation = useMutation({
    mutationFn: async (boardId: string) => api.delete(`/boards/${boardId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['boards', projectId] })
      toast.success('Board deleted')
    },
    onError: (err) => toastApiError(err, 'Could not delete board.'),
  })

  const canManage = hasPermission('boards:update')
  const canDelete = hasPermission('boards:delete')

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-section-heading text-on-surface">Boards</h2>
        {hasPermission('boards:create') && (
          <button
            type="button"
            onClick={() => setShowForm((value) => !value)}
            className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
          >
            <Plus size={16} />
            New Board
          </button>
        )}
      </div>

      {showForm && (
        <Card>
          <form
            className="flex flex-col gap-3 sm:flex-row sm:items-end"
            onSubmit={handleSubmit((values) => createMutation.mutate(values))}
          >
            <label className="flex-1">
              <span className="mb-1 block text-body-semibold text-on-surface-variant">Board name</span>
              <input {...register('name')} className={inputClass} placeholder="Development" />
              {errors.name && <span className="text-caption text-danger-text">{errors.name.message}</span>}
            </label>
            <label className="flex-1">
              <span className="mb-1 block text-body-semibold text-on-surface-variant">Description</span>
              <input {...register('description')} className={inputClass} />
            </label>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:opacity-60"
            >
              Create
            </button>
          </form>
        </Card>
      )}

      {isLoading ? (
        <Card>
          <Spinner label="Loading boards..." />
        </Card>
      ) : error ? (
        <Card>
          <ErrorState message={getApiErrorMessage(error, 'Could not load boards.')} />
        </Card>
      ) : !boards || boards.length === 0 ? (
        <Card>
          <EmptyState message="No boards yet. Create one to start organizing tasks." />
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {boards.map((board) => (
            <Card key={board.id} className="relative flex h-full flex-col gap-2 transition hover:border-primary/40 hover:shadow-md">
              {(canManage || canDelete) && (
                <div className="absolute right-3 top-3 z-10 flex items-center gap-1">
                  {canManage && (
                    <button
                      type="button"
                      onClick={(event) => {
                        event.preventDefault()
                        setEditingBoard(board)
                      }}
                      className="rounded-lg bg-surface p-1.5 text-on-surface-variant shadow-sm transition hover:bg-surface-container-low hover:text-on-surface"
                      aria-label="Edit board"
                    >
                      <Pencil size={14} />
                    </button>
                  )}
                  {canDelete && (
                    <button
                      type="button"
                      onClick={(event) => {
                        event.preventDefault()
                        if (window.confirm(`Delete "${board.name}"? This removes all its groups and tasks.`)) {
                          deleteMutation.mutate(board.id)
                        }
                      }}
                      className="rounded-lg bg-surface p-1.5 text-on-surface-variant shadow-sm transition hover:bg-danger/10 hover:text-danger-text"
                      aria-label="Delete board"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              )}
              <Link to={`/projects/${projectId}/boards/${board.id}`} className="flex h-full flex-col gap-2">
                <div className="flex items-center gap-2 pr-14 text-primary">
                  <LayoutGrid size={18} />
                  <h3 className="text-body-semibold text-on-surface">{board.name}</h3>
                </div>
                {board.description && <p className="text-sm text-on-surface-variant">{board.description}</p>}
                <p className="mt-auto pt-2 text-caption text-on-surface-variant">
                  {board._count.groups} groups · {board._count.tasks} tasks
                </p>
              </Link>
            </Card>
          ))}
        </div>
      )}

      {editingBoard && (
        <EditBoardModal board={editingBoard} projectId={projectId} onClose={() => setEditingBoard(null)} />
      )}
    </div>
  )
}

export default ProjectBoardsTab
