import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import { api, toastApiError } from '../../lib/api'
import type { LeaveRequest, LeaveType } from '../../types/api'
import { leaveInputClass } from './leaveTypeIcons'

const applySchema = z
  .object({
    leaveTypeId: z.string().min(1, 'Select a leave type'),
    startDate: z.string().min(1, 'Start date is required'),
    endDate: z.string().min(1, 'End date is required'),
    isHalfDay: z.boolean().optional(),
    halfDayType: z.string().optional(),
    reason: z.string().optional(),
  })
  .refine((values) => values.endDate >= values.startDate, {
    message: 'End date cannot be before start date',
    path: ['endDate'],
  })

type ApplyFormValues = z.infer<typeof applySchema>

const NewLeaveRequestForm = ({ employeeId }: { employeeId: string }) => {
  const queryClient = useQueryClient()

  const { data: leaveTypes } = useQuery({
    queryKey: ['leave-types'],
    queryFn: async () => {
      const { data } = await api.get<LeaveType[]>('/leave-types')
      return data
    },
  })

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<ApplyFormValues>({ resolver: zodResolver(applySchema) })

  const isHalfDay = watch('isHalfDay')

  const mutation = useMutation({
    mutationFn: async (values: ApplyFormValues) => {
      const { data } = await api.post<LeaveRequest>('/leave-requests', {
        ...values,
        halfDayType: values.isHalfDay ? values.halfDayType || 'FIRST_HALF' : undefined,
      })
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leave-requests-mine'] })
      queryClient.invalidateQueries({ queryKey: ['leave-balances', employeeId] })
      reset()
      toast.success('Leave request submitted')
    },
    onError: (error) => toastApiError(error, 'Could not submit leave request.'),
  })

  return (
    <div className="rounded-xl border border-border-base bg-surface-container-lowest p-6">
      <h3 className="mb-6 text-section-heading text-on-surface">New Request</h3>
      <form className="flex flex-col gap-5" onSubmit={handleSubmit((values) => mutation.mutate(values))}>
        <label className="block">
          <span className="text-body-semibold mb-1 flex items-center gap-1 text-on-surface">
            Leave Type
            <span className="block h-1 w-1 rounded-full bg-primary" />
          </span>
          <select className={leaveInputClass} {...register('leaveTypeId')}>
            <option value="">Select type...</option>
            {leaveTypes?.map((type) => (
              <option key={type.id} value={type.id}>
                {type.name}
              </option>
            ))}
          </select>
          {errors.leaveTypeId && <p className="mt-1 text-xs text-danger">{errors.leaveTypeId.message}</p>}
        </label>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-body-semibold mb-1 flex items-center gap-1 text-on-surface">
              Start Date
              <span className="block h-1 w-1 rounded-full bg-primary" />
            </span>
            <input type="date" className={leaveInputClass} {...register('startDate')} />
            {errors.startDate && <p className="mt-1 text-xs text-danger">{errors.startDate.message}</p>}
          </label>
          <label className="block">
            <span className="text-body-semibold mb-1 flex items-center gap-1 text-on-surface">
              End Date
              <span className="block h-1 w-1 rounded-full bg-primary" />
            </span>
            <input type="date" className={leaveInputClass} {...register('endDate')} />
            {errors.endDate && <p className="mt-1 text-xs text-danger">{errors.endDate.message}</p>}
          </label>
        </div>

        <label className="flex items-center gap-2 text-sm text-on-surface-variant">
          <input type="checkbox" {...register('isHalfDay')} />
          This is a half-day request
        </label>
        {isHalfDay && (
          <select className={leaveInputClass} {...register('halfDayType')}>
            <option value="FIRST_HALF">First Half</option>
            <option value="SECOND_HALF">Second Half</option>
          </select>
        )}

        <label className="block">
          <span className="text-body-semibold mb-1 flex items-center gap-1 text-on-surface">
            Reason
            <span className="block h-1 w-1 rounded-full bg-primary" />
          </span>
          <textarea
            className={`${leaveInputClass} resize-none`}
            rows={3}
            placeholder="Briefly describe your request..."
            {...register('reason')}
          />
        </label>

        <button
          type="submit"
          disabled={mutation.isPending}
          className="mt-2 w-full rounded-md bg-primary py-2.5 text-body-semibold text-on-primary transition-colors hover:bg-primary/90 disabled:opacity-60"
        >
          {mutation.isPending ? 'Submitting...' : 'Submit Request'}
        </button>
      </form>
    </div>
  )
}

export default NewLeaveRequestForm
