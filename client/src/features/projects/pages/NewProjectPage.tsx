import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { ArrowLeft } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { z } from 'zod'
import RequirePermission from '@/features/layout/components/RequirePermission'
import { Card } from '@/shared/components/ui/Card'
import PageHeader from '@/shared/components/ui/PageHeader'
import { api, toastApiError } from '@/shared/api/client'
import type { Project } from '@/shared/types/api'
import { useProjectClientOptions } from '@/features/projects/hooks/useProjectClientOptions'
import { inputClass } from '@/shared/components/ui/formStyles'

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

const Field = ({
  label,
  required,
  error,
  hint,
  className = '',
  children,
}: {
  label: string
  required?: boolean
  error?: string
  hint?: string
  className?: string
  children: React.ReactNode
}) => (
  <label className={`block ${className}`}>
    <span className="mb-1 block text-sm font-semibold text-on-surface">
      {label}
      {required && <span className="text-danger-text"> *</span>}
    </span>
    {children}
    {error ? (
      <span role="alert" className="mt-1.5 block text-xs text-danger-text">
        {error}
      </span>
    ) : hint ? (
      <span className="mt-1.5 block text-xs text-on-surface-variant">{hint}</span>
    ) : null}
  </label>
)

const NewProjectPageContent = () => {
  const navigate = useNavigate()
  const { canLink, clients } = useProjectClientOptions()
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })
  const startDate = watch('startDate')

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
      toast.success('Project created')
      navigate(`/projects/${project.id}`)
    },
    onError: (error) => toastApiError(error, 'Could not create the project.'),
  })

  const busy = isSubmitting || createMutation.isPending

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <PageHeader
        breadcrumb={
          <Link
            to="/projects"
            className="inline-flex items-center gap-1 text-sm text-on-surface-variant hover:text-on-surface"
          >
            <ArrowLeft size={14} /> Projects
          </Link>
        }
        title="New project"
        subtitle="Set up a project to organize its team, tasks and chat."
      />

      <form onSubmit={handleSubmit((values) => createMutation.mutate(values))} noValidate>
        <Card className="p-5">
          <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-6">
            <Field label="Project name" required error={errors.name?.message} className="sm:col-span-4">
              <input {...register('name')} className={inputClass} placeholder="HRM Product Development" autoFocus />
            </Field>
            <Field label="Project code" required error={errors.projectCode?.message} className="sm:col-span-2">
              <input {...register('projectCode')} className={inputClass} placeholder="HRM-PD" />
            </Field>
            <Field label="Description" error={errors.description?.message} className="sm:col-span-6">
              <textarea
                {...register('description')}
                rows={2}
                className={`${inputClass} resize-none`}
                placeholder="What is this project about?"
              />
            </Field>
            {canLink && (
              <Field label="Client (for billing)" className="sm:col-span-6">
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
            <Field label="Status" className="sm:col-span-3">
              <select {...register('status')} className={inputClass} defaultValue="PLANNING">
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status.replace(/_/g, ' ')}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Priority" className="sm:col-span-3">
              <select {...register('priority')} className={inputClass} defaultValue="MEDIUM">
                {PRIORITIES.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Start date" error={errors.startDate?.message} className="sm:col-span-3">
              <input type="date" {...register('startDate')} className={inputClass} />
            </Field>
            <Field label="End date" error={errors.endDate?.message} className="sm:col-span-3">
              <input type="date" min={startDate || undefined} {...register('endDate')} className={inputClass} />
            </Field>
          </div>

          <div className="mt-5 flex flex-col-reverse gap-3 border-t border-border-base pt-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => navigate('/projects')}
              className="rounded-control border border-border-base bg-surface-container-lowest px-5 py-2 text-sm font-semibold text-on-surface transition-colors hover:bg-surface-container"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={busy}
              className="rounded-control bg-primary px-5 py-2 text-sm font-semibold text-on-primary shadow-sm transition-colors hover:bg-primary-container disabled:opacity-50"
            >
              {busy ? 'Creating...' : 'Create project'}
            </button>
          </div>
        </Card>
      </form>
    </div>
  )
}

const NewProjectPage = () => (
  <RequirePermission permission="projects:create">
    <NewProjectPageContent />
  </RequirePermission>
)

export default NewProjectPage
