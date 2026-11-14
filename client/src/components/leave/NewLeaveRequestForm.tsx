import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Calendar, FilePlus, Plane, Send } from 'lucide-react'
import { useForm, useWatch } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import { api, toastApiError } from '../../lib/api'
import type { LeaveRequest, LeaveType } from '../../types/api'
import { leaveInputClass } from './leaveTypeIcons'

const REASON_MAX_LENGTH = 500

const applySchema = z
  .object({
    leaveTypeId: z.string().min(1, 'Select a leave type'),
    startDate: z.string().min(1, 'Start date is required'),
    endDate: z.string().min(1, 'End date is required'),
    isHalfDay: z.boolean().optional(),
    halfDayType: z.string().optional(),
    startHalfDay: z.boolean().optional(),
    endHalfDay: z.boolean().optional(),
    reason: z.string().max(REASON_MAX_LENGTH).optional(),
  })
  .refine((values) => values.endDate >= values.startDate, {
    message: 'End date cannot be before start date',
    path: ['endDate'],
  })

type ApplyFormValues = z.infer<typeof applySchema>

// Same required marker as every other form (red asterisk).
const RequiredDot = () => (
  <span className="text-danger-text" aria-hidden="true">
    *
  </span>
)

export const NEW_LEAVE_REQUEST_FORM_ID = 'new-leave-request-form'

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
    control,
    reset,
    formState: { errors },
  } = useForm<ApplyFormValues>({ resolver: zodResolver(applySchema) })

  const isHalfDay = useWatch({ control, name: 'isHalfDay' })
  const startDate = useWatch({ control, name: 'startDate' })
  const endDate = useWatch({ control, name: 'endDate' })
  // A single day can only be a whole or a half day; several days can also begin or end on a half day (1.5, 2.5, 3.5…).
  const isMultiDay = Boolean(startDate && endDate && endDate > startDate)
  const reasonLength = (useWatch({ control, name: 'reason' }) ?? '').length

  const mutation = useMutation({
    mutationFn: async (values: ApplyFormValues) => {
      const { data } = await api.post<LeaveRequest>('/leave-requests', {
        ...values,
        isHalfDay: isMultiDay ? false : values.isHalfDay,
        halfDayType: !isMultiDay && values.isHalfDay ? values.halfDayType || 'FIRST_HALF' : undefined,
        startHalfDay: isMultiDay ? Boolean(values.startHalfDay) : false,
        endHalfDay: isMultiDay ? Boolean(values.endHalfDay) : false,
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
    <div id={NEW_LEAVE_REQUEST_FORM_ID} className="rounded-surface border border-border-base bg-surface-container-lowest p-5 shadow-sm">
      <div className="mb-5 flex items-center gap-3 border-b border-border-base pb-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-primary/10 text-primary">
          <FilePlus size={18} />
        </span>
        <div>
          <h3 className="text-section-heading text-on-surface">New Request</h3>
          <p className="text-caption text-on-surface-variant">Submit a new leave request for approval.</p>
        </div>
      </div>
      <form className="flex flex-col gap-5" onSubmit={handleSubmit((values) => mutation.mutate(values))}>
        <label className="block">
          <span className="text-body-semibold mb-1 flex items-center gap-1 text-on-surface">
            Leave Type
            <RequiredDot />
          </span>
          <div className="relative">
            <Plane size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
            <select className={`${leaveInputClass} pl-9`} defaultValue="" {...register('leaveTypeId')}>
              <option value="" disabled>
                Select leave type...
              </option>
              {leaveTypes?.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.name}
                </option>
              ))}
            </select>
          </div>
          {errors.leaveTypeId && <p className="mt-1 text-xs text-danger-text">{errors.leaveTypeId.message}</p>}
        </label>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-body-semibold mb-1 flex items-center gap-1 text-on-surface">
              Start Date
              <RequiredDot />
            </span>
            <div className="relative">
              <Calendar size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
              <input type="date" className={`${leaveInputClass} pl-9`} {...register('startDate')} />
            </div>
            {errors.startDate && <p className="mt-1 text-xs text-danger-text">{errors.startDate.message}</p>}
          </label>
          <label className="block">
            <span className="text-body-semibold mb-1 flex items-center gap-1 text-on-surface">
              End Date
              <RequiredDot />
            </span>
            <div className="relative">
              <Calendar size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
              <input type="date" className={`${leaveInputClass} pl-9`} {...register('endDate')} />
            </div>
            {errors.endDate && <p className="mt-1 text-xs text-danger-text">{errors.endDate.message}</p>}
          </label>
        </div>

        {isMultiDay ? (
          <div className="flex flex-col gap-2 rounded-control bg-bg-subtle p-3">
            <p className="text-caption text-on-surface-variant">
              Need a half day at either end? Tick below to count 0.5 day instead of 1 (e.g. 1.5, 2.5 days). The first and last dates must be working days (not weekends or holidays).
            </p>
            <label className="flex items-center gap-2 text-sm text-on-surface-variant">
              <input type="checkbox" {...register('startHalfDay')} />
              First day is a half day (leave from the afternoon)
            </label>
            <label className="flex items-center gap-2 text-sm text-on-surface-variant">
              <input type="checkbox" {...register('endHalfDay')} />
              Last day is a half day (leave until the afternoon)
            </label>
          </div>
        ) : (
          <>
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
          </>
        )}

        <label className="block">
          <span className="text-body-semibold mb-1 flex items-center gap-1 text-on-surface">
            Reason
            <RequiredDot />
          </span>
          <div className="relative">
            <textarea
              className={`${leaveInputClass} resize-none pb-6`}
              rows={3}
              maxLength={REASON_MAX_LENGTH}
              placeholder="Briefly describe your request..."
              {...register('reason')}
            />
            <span className="pointer-events-none absolute bottom-2 right-3 text-xs text-on-surface-variant">
              {reasonLength}/{REASON_MAX_LENGTH}
            </span>
          </div>
        </label>

        <div className="mt-2 flex gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-control border border-border-base px-6 py-2.5 text-body-semibold text-on-surface transition-colors hover:bg-surface-container-low"
          >
            Reset
          </button>
          <button
            type="submit"
            disabled={mutation.isPending}
            className="flex flex-1 items-center justify-center gap-2 rounded-control bg-primary py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container disabled:opacity-50"
          >
            <Send size={16} />
            {mutation.isPending ? 'Submitting...' : 'Submit Request'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default NewLeaveRequestForm
