import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import { toastApiError } from '@/shared/api/client'
import {
  createEvent,
  invalidateCalendar,
  toIsoFromLocalInput,
  toLocalInput,
  updateEvent,
  type EventInput,
} from '@/features/calendar/api/calendar'
import type { CompanyEvent } from '@/shared/types/api'
import { inputClass } from '@/features/calendar/utils/formStyles'

const eventSchema = z
  .object({
    title: z.string().trim().min(2, 'Title is required').max(200),
    startAt: z.string().min(1, 'Start date/time is required'),
    endAt: z.string().optional(),
    location: z.string().max(200).optional(),
    description: z.string().max(5000).optional(),
  })
  .refine((values) => !values.endAt || values.endAt >= values.startAt, {
    message: 'End must be after start',
    path: ['endAt'],
  })
type EventFormValues = z.infer<typeof eventSchema>

interface EventFormProps {
  event?: CompanyEvent
  onSaved: (event: CompanyEvent) => void
  onCancel: () => void
}

const toInput = (values: EventFormValues): EventInput => ({
  title: values.title.trim(),
  startAt: toIsoFromLocalInput(values.startAt),
  endAt: values.endAt ? toIsoFromLocalInput(values.endAt) : null,
  location: values.location?.trim() || null,
  description: values.description?.trim() || null,
})

const EventForm = ({ event, onSaved, onCancel }: EventFormProps) => {
  const queryClient = useQueryClient()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EventFormValues>({
    resolver: zodResolver(eventSchema),
    defaultValues: event
      ? {
          title: event.title,
          startAt: toLocalInput(event.startAt),
          endAt: event.endAt ? toLocalInput(event.endAt) : '',
          location: event.location ?? '',
          description: event.description ?? '',
        }
      : undefined,
  })

  const mutation = useMutation({
    mutationFn: (values: EventFormValues) =>
      event ? updateEvent(event.id, toInput(values)) : createEvent(toInput(values)),
    onSuccess: (saved) => {
      invalidateCalendar(queryClient)
      toast.success(event ? 'Event updated' : 'Event added')
      onSaved(saved)
    },
    onError: (error) => toastApiError(error, event ? 'Could not update the event.' : 'Could not add the event.'),
  })

  const firstError =
    errors.title?.message || errors.startAt?.message || errors.endAt?.message || errors.location?.message

  return (
    <form
      className="flex flex-col gap-3 rounded-control border border-border-base p-4"
      onSubmit={handleSubmit((values) => mutation.mutate(values))}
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
      <input
        className={inputClass}
        placeholder="Location (optional) — e.g. Cafeteria, Zoom link"
        {...register('location')}
      />
      <textarea
        className={`${inputClass} resize-none`}
        rows={2}
        placeholder="Add details for team leads, emergency cover protocols, or event links..."
        {...register('description')}
      />
      {firstError && <p className="text-sm text-danger-text">{firstError}</p>}
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={mutation.isPending}
          className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary hover:bg-primary-container disabled:opacity-50"
        >
          {mutation.isPending ? 'Saving...' : event ? 'Save Changes' : 'Save Event'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-control px-4 py-2 text-body-semibold text-on-surface-variant hover:bg-surface-container"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}

export default EventForm
