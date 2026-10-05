import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import EditProjectTargetModal from './EditProjectTargetModal'
import Badge from '../ui/Badge'
import { Card, CardHeader } from '../ui/Card'
import ProgressBar from '../ui/ProgressBar'
import { EmptyState, ErrorState } from '../ui/States'
import { Skeleton, SkeletonRegion } from '../ui/Skeleton'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { ProjectTarget } from '../../types/api'

const inputClass =
  'rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const schema = z.object({
  title: z.string().min(2, 'Title is required'),
  targetValue: z.number().positive('Must be greater than zero'),
  unit: z.string().optional(),
  dueDate: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

const ProjectTargetsTab = ({ projectId }: { projectId: string }) => {
  const { hasPermission } = useAuth()
  const queryClient = useQueryClient()
  const [editingTarget, setEditingTarget] = useState<ProjectTarget | null>(null)
  const canManage = hasPermission('project-targets:create')
  const canEdit = hasPermission('project-targets:update')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const { data: targets, isLoading, error } = useQuery({
    queryKey: ['project-targets', projectId],
    queryFn: async () => (await api.get<ProjectTarget[]>(`/projects/${projectId}/targets`)).data,
  })

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['project-targets', projectId] })

  const createMutation = useMutation({
    mutationFn: async (values: FormValues) =>
      (await api.post(`/projects/${projectId}/targets`, { ...values, dueDate: values.dueDate || undefined })).data,
    onSuccess: () => {
      reset()
      invalidate()
      toast.success('Target created')
    },
    onError: (err) => toastApiError(err, 'Could not create target.'),
  })

  const progressMutation = useMutation({
    mutationFn: async ({ targetId, currentValue }: { targetId: string; currentValue: number }) =>
      (await api.patch(`/projects/${projectId}/targets/${targetId}`, { currentValue })).data,
    onSuccess: () => {
      invalidate()
      toast.success('Progress updated')
    },
    onError: (err) => toastApiError(err, 'Could not update progress.'),
  })

  const deleteMutation = useMutation({
    mutationFn: async (targetId: string) => api.delete(`/projects/${projectId}/targets/${targetId}`),
    onSuccess: () => {
      invalidate()
      toast.success('Target deleted')
    },
    onError: (err) => toastApiError(err, 'Could not delete target.'),
  })

  return (
    <div className="space-y-6">
      {canManage && (
        <Card>
          <CardHeader title="New target" />
          <form
            className="grid grid-cols-1 gap-3 sm:grid-cols-4 sm:items-end"
            onSubmit={handleSubmit((values) => createMutation.mutate(values))}
          >
            <label className="sm:col-span-2">
              <span className="mb-1 block text-body-semibold text-on-surface-variant">Title</span>
              <input {...register('title')} className={`${inputClass} w-full`} placeholder="Complete 100 tasks" />
              {errors.title && <span className="text-caption text-danger-text">{errors.title.message}</span>}
            </label>
            <label>
              <span className="mb-1 block text-body-semibold text-on-surface-variant">Target value</span>
              <input
                type="number"
                step="any"
                {...register('targetValue', { valueAsNumber: true })}
                className={`${inputClass} w-full`}
              />
              {errors.targetValue && <span className="text-caption text-danger-text">{errors.targetValue.message}</span>}
            </label>
            <label>
              <span className="mb-1 block text-body-semibold text-on-surface-variant">Unit</span>
              <input {...register('unit')} className={`${inputClass} w-full`} placeholder="tasks, %, modules" />
            </label>
            <label>
              <span className="mb-1 block text-body-semibold text-on-surface-variant">Due date</span>
              <input type="date" {...register('dueDate')} className={`${inputClass} w-full`} />
            </label>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:opacity-60 sm:col-span-4"
            >
              <Plus size={16} />
              Add target
            </button>
          </form>
        </Card>
      )}

      <Card className={targets && targets.length > 0 ? 'space-y-5' : undefined}>
        <CardHeader title="Targets" />
        {isLoading ? (
          <SkeletonRegion label="Loading targets" className="flex flex-col gap-5">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className="space-y-2">
                <Skeleton className="h-4 w-48" />
                <Skeleton className="h-3 w-32" />
                <Skeleton className="h-2 w-full rounded-full" />
              </div>
            ))}
          </SkeletonRegion>
        ) : error ? (
          <ErrorState message={getApiErrorMessage(error, 'Could not load targets.')} />
        ) : !targets || targets.length === 0 ? (
          <EmptyState message="No targets set for this project yet." />
        ) : (
          targets.map((target) => (
            <div key={target.id} className="border-b border-border-base pb-4 last:border-0 last:pb-0">
              <div className="mb-2 flex items-start justify-between gap-2">
                <div>
                  <p className="text-body-semibold text-on-surface">{target.title}</p>
                  {target.description && <p className="text-caption text-on-surface-variant">{target.description}</p>}
                </div>
                <div className="flex items-center gap-2">
                  <Badge status={target.status} />
                  {canEdit && (
                    <button
                      type="button"
                      onClick={() => setEditingTarget(target)}
                      className="rounded-lg p-1.5 text-on-surface-variant transition hover:bg-surface-container-low hover:text-on-surface"
                      aria-label="Edit target"
                    >
                      <Pencil size={14} />
                    </button>
                  )}
                  {canManage && (
                    <button
                      type="button"
                      onClick={() => deleteMutation.mutate(target.id)}
                      className="rounded-lg p-1.5 text-on-surface-variant transition hover:bg-danger/10 hover:text-danger-text"
                      aria-label="Delete target"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
              <ProgressBar
                percent={target.percentComplete}
                label={`${target.currentValue}/${target.targetValue}${target.unit ? ` ${target.unit}` : ''}`}
              />
              {canManage && (
                <div className="mt-2 flex items-center gap-2">
                  <input
                    type="number"
                    step="any"
                    defaultValue={target.currentValue}
                    className={`${inputClass} w-32`}
                    onBlur={(event) => {
                      const value = Number(event.target.value)
                      if (!Number.isNaN(value) && value !== target.currentValue) {
                        progressMutation.mutate({ targetId: target.id, currentValue: value })
                      }
                    }}
                  />
                  <span className="text-caption text-on-surface-variant">Update progress</span>
                </div>
              )}
            </div>
          ))
        )}
      </Card>

      {editingTarget && (
        <EditProjectTargetModal
          target={editingTarget}
          projectId={projectId}
          onClose={() => setEditingTarget(null)}
        />
      )}
    </div>
  )
}

export default ProjectTargetsTab
