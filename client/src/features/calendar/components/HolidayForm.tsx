import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import { toastApiError } from '@/shared/api/client'
import { createHoliday, invalidateCalendar, updateHoliday, type HolidayInput } from '@/features/calendar/api/calendar'
import type { Holiday } from '@/shared/types/api'
import { inputClass } from '@/features/calendar/utils/formStyles'

const holidaySchema = z.object({
  name: z.string().trim().min(2, 'Name is required').max(150),
  holidayDate: z.string().min(1, 'Date is required'),
  holidayType: z.string().min(1, 'Select a type'),
  description: z.string().max(2000).optional(),
  isOptional: z.boolean().optional(),
})
type HolidayFormValues = z.infer<typeof holidaySchema>

interface HolidayFormProps {
  holiday?: Holiday
  onSaved: (holiday: Holiday) => void
  onCancel: () => void
}

const toInput = (values: HolidayFormValues): HolidayInput => ({
  name: values.name.trim(),
  holidayDate: values.holidayDate,
  holidayType: values.holidayType,
  isOptional: Boolean(values.isOptional),
  description: values.description?.trim() || null,
})

const HolidayForm = ({ holiday, onSaved, onCancel }: HolidayFormProps) => {
  const queryClient = useQueryClient()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<HolidayFormValues>({
    resolver: zodResolver(holidaySchema),
    defaultValues: holiday
      ? {
          name: holiday.name,
          holidayDate: holiday.holidayDate.slice(0, 10),
          holidayType: holiday.holidayType,
          isOptional: holiday.isOptional,
          description: holiday.description ?? '',
        }
      : undefined,
  })

  const mutation = useMutation({
    mutationFn: (values: HolidayFormValues) =>
      holiday ? updateHoliday(holiday.id, toInput(values)) : createHoliday(toInput(values)),
    onSuccess: (saved) => {
      invalidateCalendar(queryClient)
      toast.success(holiday ? 'Holiday updated' : 'Holiday added')
      onSaved(saved)
    },
    onError: (error) => toastApiError(error, holiday ? 'Could not update the holiday.' : 'Could not add the holiday.'),
  })

  return (
    <form
      className="flex flex-col gap-3 rounded-control border border-border-base p-4"
      onSubmit={handleSubmit((values) => mutation.mutate(values))}
    >
      <input className={inputClass} placeholder="e.g. New Year's Day" {...register('name')} />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <input type="date" className={inputClass} {...register('holidayDate')} />
        <select className={inputClass} {...register('holidayType')}>
          <option value="">Select type</option>
          <option value="NATIONAL">National</option>
          <option value="PUBLIC">Public</option>
          <option value="RESTRICTED">Restricted</option>
          <option value="COMPANY">Company</option>
        </select>
      </div>
      <label className="flex items-center gap-2 text-sm text-on-surface-variant">
        <input type="checkbox" {...register('isOptional')} />
        Optional holiday (not counted as a day off for leave and attendance)
      </label>
      <textarea
        className={`${inputClass} resize-none`}
        rows={2}
        placeholder="Description (optional)"
        {...register('description')}
      />
      {(errors.name || errors.holidayDate || errors.holidayType) && (
        <p className="text-sm text-danger-text">
          {errors.name?.message || errors.holidayDate?.message || errors.holidayType?.message}
        </p>
      )}
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={mutation.isPending}
          className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary hover:bg-primary-container disabled:opacity-50"
        >
          {mutation.isPending ? 'Saving...' : holiday ? 'Save Changes' : 'Save Holiday'}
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

export default HolidayForm
