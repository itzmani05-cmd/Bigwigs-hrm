import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import Modal from '../ui/Modal'
import { api, toastApiError } from '../../lib/api'
import type { Project } from '../../types/api'
import { useProjectClientOptions } from './useProjectClientOptions'

const STATUSES = ['PLANNING', 'ACTIVE', 'ON_HOLD', 'COMPLETED', 'CANCELLED'] as const
const PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'] as const

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  projectCode: z.string().min(2, 'Project code is required'),
  description: z.string().optional(),
  status: z.enum(STATUSES),
  priority: z.enum(PRIORITIES),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  clientId: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

const inputClass =
  'w-full rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const Field = ({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) => (
  <label className="block">
    <span className="mb-1 block text-body-semibold text-on-surface">{label}</span>
    {children}
    {error && <span className="mt-1 block text-caption text-danger-text">{error}</span>}
  </label>
)

const EditProjectModal = ({ project, onClose }: { project: Project; onClose: () => void }) => {
  const queryClient = useQueryClient()
  const { canLink, clients } = useProjectClientOptions(project.client)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: project.name,
      projectCode: project.projectCode,
      description: project.description ?? '',
      status: project.status as (typeof STATUSES)[number],
      priority: project.priority as (typeof PRIORITIES)[number],
      startDate: project.startDate ? project.startDate.slice(0, 10) : '',
      endDate: project.endDate ? project.endDate.slice(0, 10) : '',
      clientId: project.clientId ?? '',
    },
  })

  const updateMutation = useMutation({
    mutationFn: async ({ clientId, ...values }: FormValues) =>
      (
        await api.patch<Project>(`/projects/${project.id}`, {
          ...values,
          startDate: values.startDate || undefined,
          endDate: values.endDate || undefined,
          // null unlinks; users who can't see clients leave the link untouched.
          ...(canLink ? { clientId: clientId || null } : {}),
        })
      ).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['project', project.id] })
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      queryClient.invalidateQueries({ queryKey: ['clients'] })
      onClose()
      toast.success('Project updated')
    },
    onError: (error) => toastApiError(error, 'Could not update the project.'),
  })

  return (
    <Modal title="Edit Project" onClose={onClose}>
      <form className="space-y-4" onSubmit={handleSubmit((values) => updateMutation.mutate(values))}>
        <Field label="Project name" error={errors.name?.message}>
          <input {...register('name')} className={inputClass} />
        </Field>

        <Field label="Project code" error={errors.projectCode?.message}>
          <input {...register('projectCode')} className={inputClass} />
        </Field>

        <Field label="Description" error={errors.description?.message}>
          <textarea {...register('description')} rows={2} className={inputClass} />
        </Field>

        {canLink && (
          <Field label="Client (for billing)">
            <select {...register('clientId')} className={inputClass}>
              <option value="">No client (internal project)</option>
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
          </Field>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Status">
            <select {...register('status')} className={inputClass}>
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status.replace(/_/g, ' ')}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Priority">
            <select {...register('priority')} className={inputClass}>
              {PRIORITIES.map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Start date" error={errors.startDate?.message}>
            <input type="date" {...register('startDate')} className={inputClass} />
          </Field>
          <Field label="End date" error={errors.endDate?.message}>
            <input type="date" {...register('endDate')} className={inputClass} />
          </Field>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:opacity-60"
          >
            {isSubmitting ? 'Saving...' : 'Save changes'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default EditProjectModal
