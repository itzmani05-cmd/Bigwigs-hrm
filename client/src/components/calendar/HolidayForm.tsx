import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import { api, toastApiError } from '../../lib/api'
import { inputClass } from './formStyles'

const holidaySchema = z.object({
  name: z.string().min(2, 'Name is required'),
  holidayDate: z.string().min(1, 'Date is required'),
  holidayType: z.string().min(1, 'Select a type'),
  description: z.string().optional(),
  isOptional: z.boolean().optional(),
})
type HolidayFormValues = z.infer<typeof holidaySchema>

const HolidayForm = ({ onSaved, onCancel }: { onSaved: () => void; onCancel: () => void }) => {
  const queryClient = useQueryClient()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<HolidayFormValues>({ resolver: zodResolver(holidaySchema) })

  const createMutation = useMutation({
    mutationFn: async (values: HolidayFormValues) => (await api.post('/holidays', values)).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['holidays'] })
      reset()
      onSaved()
      toast.success('Holiday added')
    },
    onError: (error) => toastApiError(error, 'Could not add holiday.'),
  })

  return (
    <form
      className="flex flex-col gap-3 rounded-lg border border-border-base p-4"
      onSubmit={handleSubmit((values) => createMutation.mutate(values))}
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
        Optional holiday
      </label>
      <textarea className={`${inputClass} resize-none`} rows={2} placeholder="Description (optional)" {...register('description')} />
      {(errors.name || errors.holidayDate || errors.holidayType) && (
        <p className="text-sm text-danger-text">
          {errors.name?.message || errors.holidayDate?.message || errors.holidayType?.message}
        </p>
      )}
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={createMutation.isPending}
          className="rounded-lg bg-primary px-4 py-2 text-body-semibold text-on-primary hover:bg-primary-container disabled:opacity-60"
        >
          {createMutation.isPending ? 'Saving...' : 'Save Holiday'}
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

export default HolidayForm
