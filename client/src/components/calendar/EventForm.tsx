import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import { api, toastApiError } from '../../lib/api'
import { inputClass } from './formStyles'

const eventSchema = z
  .object({
    title: z.string().min(2, 'Title is required'),
    startAt: z.string().min(1, 'Start date/time is required'),
    endAt: z.string().optional(),
    description: z.string().optional(),
  })
  .refine((values) => !values.endAt || values.endAt >= values.startAt, {
    message: 'End must be after start',
    path: ['endAt'],
  })
type EventFormValues = z.infer<typeof eventSchema>

const EventForm = ({ onSaved, onCancel }: { onSaved: () => void; onCancel: () => void }) => {
  const queryClient = useQueryClient()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EventFormValues>({ resolver: zodResolver(eventSchema) })

  const createMutation = useMutation({
    mutationFn: async (values: EventFormValues) => (await api.post('/events', values)).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] })
      reset()
      onSaved()
      toast.success('Event added')
    },
    onError: (error) => toastApiError(error, 'Could not add event.'),
  })

  return (
    <form
      className="flex flex-col gap-3 rounded-lg border border-border-base p-4"
      onSubmit={handleSubmit((values) => createMutation.mutate(values))}
    >
      <input className={inputClass} placeholder="Event title" {...register('title')} />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="text-caption mb-1 block text-on-surface-variant">Starts</span>
          <input type="datetime-local" className={inputClass} {...register('startAt')} />
        </label>
        <label className="block">
          <span className="text-caption mb-1 block text-on-surface-variant">Ends (optional)</span>
          <input type="datetime-local" className={inputClass} {...register('endAt')} />
        </label>
      </div>
      <textarea
        className={`${inputClass} resize-none`}
        rows={2}
        placeholder="Add details for team leads, emergency cover protocols, or event links..."
        {...register('description')}
      />
      {(errors.title || errors.startAt || errors.endAt) && (
        <p className="text-sm text-danger-text">
          {errors.title?.message || errors.startAt?.message || errors.endAt?.message}
        </p>
      )}
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={createMutation.isPending}
          className="rounded-lg bg-primary px-4 py-2 text-body-semibold text-on-primary hover:bg-primary-container disabled:opacity-60"
        >
          {createMutation.isPending ? 'Saving...' : 'Save Event'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg px-4 py-2 text-body-semibold text-on-surface-variant hover:bg-surface-container"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}

export default EventForm
