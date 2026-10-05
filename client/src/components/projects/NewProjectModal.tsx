import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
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
  status: z.enum(STATUSES).optional(),
  priority: z.enum(PRIORITIES).optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  clientId: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

const inputClass =
  'w-full rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const Field = ({
  label,
  required,
  error,
  children,
}: {
  label: string
  required?: boolean
  error?: string
  children: React.ReactNode
}) => (
  <label className="block">
    <span className="mb-1 block text-body-semibold text-on-surface">
      {label}
      {required && <span className="text-danger-text"> *</span>}
    </span>
    {children}
    {error && <span className="mt-1 block text-caption text-danger-text">{error}</span>}
  </label>
)

const NewProjectModal = ({ onClose }: { onClose: () => void }) => {
  const navigate = useNavigate()
  const { canLink, clients } = useProjectClientOptions()
  const queryClient = useQueryClient()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const createMutation = useMutation({
    mutationFn: async ({ clientId, ...values }: FormValues) =>
      (
        await api.post<Project>('/projects', {
          ...values,
          startDate: values.startDate || undefined,
          endDate: values.endDate || undefined,
          clientId: canLink && clientId ? clientId : undefined,
        })
      ).data,
    onSuccess: (project) => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      onClose()
      toast.success('Project created')
      navigate(`/projects/${project.id}`)
    },
    onError: (error) => toastApiError(error, 'Could not create the project.'),
  })

  return (
    <Modal title="New Project" onClose={onClose}>
      <form className="space-y-4" onSubmit={handleSubmit((values) => createMutation.mutate(values))}>
        <Field label="Project name" required error={errors.name?.message}>
          <input {...register('name')} className={inputClass} placeholder="HRM Product Development" autoFocus />
        </Field>

        <Field label="Project code" required error={errors.projectCode?.message}>
          <input {...register('projectCode')} className={inputClass} placeholder="HRM-PD" />
        </Field>

        <Field label="Description" error={errors.description?.message}>
          <textarea {...register('description')} rows={3} className={inputClass} />
        </Field>

        {canLink && (
          <Field label="Client (for billing)">
            <select {...register('clientId')} className={inputClass} defaultValue="">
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
            <select {...register('status')} className={inputClass} defaultValue="PLANNING">
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status.replace(/_/g, ' ')}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Priority">
            <select {...register('priority')} className={inputClass} defaultValue="MEDIUM">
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
            {isSubmitting ? 'Creating...' : 'Create Project'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default NewProjectModal
