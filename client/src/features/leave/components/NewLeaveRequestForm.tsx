import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { eachDayOfInterval, format, isWeekend, parseISO } from 'date-fns'
import { useForm, useWatch } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import { useAuth } from '@/shared/context/AuthContext'
import { api, toastApiError } from '@/shared/api/client'
import type { Holiday, LeaveBalance, LeaveRequest, LeaveType } from '@/shared/types/api'

const REASON_MAX_LENGTH = 500

const applySchema = z
  .object({
    leaveTypeId: z.string().min(1, 'Select a leave type'),
    startDate: z.string().min(1, 'Start date is required'),
    endDate: z.string().min(1, 'End date is required'),
    dayPart: z.enum(['FULL', 'FIRST_HALF', 'SECOND_HALF']).optional(),
    startHalfDay: z.boolean().optional(),
    endHalfDay: z.boolean().optional(),
    reason: z.string().max(REASON_MAX_LENGTH).optional(),
  })
  .refine((values) => values.endDate >= values.startDate, {
    message: 'End date cannot be before start date',
    path: ['endDate'],
  })

type ApplyFormValues = z.infer<typeof applySchema>

const NEW_LEAVE_REQUEST_FORM_ID = 'new-leave-request-form'

const fieldClass =
  'h-12 w-full rounded-[14px] border border-border-base bg-header px-4 text-sm text-on-surface transition-colors hover:border-outline focus:border-sidebar-accent focus:outline-none focus:ring-[3px] focus:ring-sidebar-active'

const DAY_PARTS = [
  { value: 'FULL', label: 'Full day' },
  { value: 'FIRST_HALF', label: 'First half' },
  { value: 'SECOND_HALF', label: 'Second half' },
] as const

const NewLeaveRequestForm = ({ employeeId }: { employeeId: string }) => {
  const queryClient = useQueryClient()
  const { hasPermission } = useAuth()

  const { data: leaveTypes } = useQuery({
    queryKey: ['leave-types'],
    queryFn: async () => (await api.get<LeaveType[]>('/leave-types')).data,
  })
  // Same cache as the balance strip above the form: gives each leave type its"days left".
  const { data: balances } = useQuery({
    queryKey: ['leave-balances', employeeId],
    queryFn: async () => (await api.get<LeaveBalance[]>(`/employees/${employeeId}/leave-balances`)).data,
  })
  const { data: holidays } = useQuery({
    queryKey: ['holidays'],
    queryFn: async () => (await api.get<Holiday[]>('/holidays')).data,
    enabled: hasPermission('holidays:read'),
  })

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<ApplyFormValues>({ resolver: zodResolver(applySchema), defaultValues: { dayPart: 'FULL' } })

  const leaveTypeId = useWatch({ control, name: 'leaveTypeId' })
  const startDate = useWatch({ control, name: 'startDate' })
  const endDate = useWatch({ control, name: 'endDate' })
  const dayPart = useWatch({ control, name: 'dayPart' }) ?? 'FULL'
  const startHalfDay = useWatch({ control, name: 'startHalfDay' })
  const endHalfDay = useWatch({ control, name: 'endHalfDay' })
  const reasonLength = (useWatch({ control, name: 'reason' }) ?? '').length
  // A single day can only be a whole or a half day; several days can also begin or end on a half day (1.5, 2.5, 3.5…).
  const isMultiDay = Boolean(startDate && endDate && endDate > startDate)

  const year = new Date().getFullYear()
  const balanceFor = (typeId: string) =>
    (balances ?? []).find((balance) => balance.leaveTypeId === typeId && balance.year === year) ??
    (balances ?? []).find((balance) => balance.leaveTypeId === typeId)

  // An estimate for the summary bar: Monday–Friday days in the range that are not company holidays.
  const holidayDays = new Set(
    (holidays ?? []).filter((holiday) => holiday.isActive).map((holiday) => holiday.holidayDate.slice(0, 10)),
  )
  const workingDays =
    startDate && endDate && endDate >= startDate
      ? eachDayOfInterval({ start: parseISO(startDate), end: parseISO(endDate) }).filter(
          (day) => !isWeekend(day) && !holidayDays.has(format(day, 'yyyy-MM-dd')),
        ).length
      : 0
  const halves = isMultiDay ? (startHalfDay ? 0.5 : 0) + (endHalfDay ? 0.5 : 0) : dayPart !== 'FULL' ? 0.5 : 0
  const days = Math.max(0, workingDays - halves)
  const selectedBalance = leaveTypeId ? balanceFor(leaveTypeId) : undefined
  const selectedType = leaveTypes?.find((type) => type.id === leaveTypeId)
  const leftAfter = selectedBalance ? Number(selectedBalance.remainingDays) - days : undefined

  const rangeLabel =
    startDate && endDate && endDate >= startDate
      ? `${days} working ${days === 1 ? 'day' : 'days'} · ${
          startDate === endDate
            ? format(parseISO(startDate), 'EEE d MMM')
            : `${format(parseISO(startDate), 'EEE d')} – ${format(parseISO(endDate), 'EEE d MMM')}`
        }`
      : 'Pick your dates'

  const mutation = useMutation({
    mutationFn: async (values: ApplyFormValues) => {
      const part = values.dayPart ?? 'FULL'
      const { data } = await api.post<LeaveRequest>('/leave-requests', {
        leaveTypeId: values.leaveTypeId,
        startDate: values.startDate,
        endDate: values.endDate,
        reason: values.reason,
        isHalfDay: isMultiDay ? false : part !== 'FULL',
        halfDayType: !isMultiDay && part !== 'FULL' ? part : undefined,
        startHalfDay: isMultiDay ? Boolean(values.startHalfDay) : false,
        endHalfDay: isMultiDay ? Boolean(values.endHalfDay) : false,
      })
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leave-requests-mine'] })
      queryClient.invalidateQueries({ queryKey: ['leave-balances', employeeId] })
      reset({ dayPart: 'FULL' })
      toast.success('Leave request submitted')
    },
    onError: (error) => toastApiError(error, 'Could not submit leave request.'),
  })

  const label = 'mb-1.5 block text-sm font-semibold text-on-surface'

  return (
    <section
      id={NEW_LEAVE_REQUEST_FORM_ID}
      className="rounded-[20px] border border-border-soft bg-surface-container-lowest p-5 sm:p-6"
    >
      <h2 className="text-lg font-semibold leading-tight text-on-surface">Request time off</h2>
      <p className="mt-0.5 text-[13px] text-ink-muted">Your request goes to your approver.</p>

      <form
        className="mt-5 flex flex-col gap-5"
        onSubmit={handleSubmit((values) => mutation.mutate(values))}
        noValidate
      >
        <fieldset>
          <legend className={label}>
            Leave type<span className="text-danger-text"> *</span>
          </legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {leaveTypes?.map((type) => {
              const checked = leaveTypeId === type.id
              const balance = balanceFor(type.id)
              return (
                <label
                  key={type.id}
                  className={`relative flex cursor-pointer flex-col gap-0.5 rounded-[14px] border p-4 transition-colors focus-within:ring-[3px] focus-within:ring-sidebar-active ${
                    checked ? 'border-sidebar-accent bg-sidebar-active/60' : 'border-border-base hover:border-outline'
                  }`}
                >
                  <input type="radio" value={type.id} className="sr-only" {...register('leaveTypeId')} />
                  <span className="pr-6 text-sm font-semibold text-on-surface">{type.name}</span>
                  <span className="text-[13px] text-ink-muted">
                    {balance ? `${Number(balance.remainingDays)} days left` : 'No balance set'}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute right-3.5 top-4 flex h-5 w-5 items-center justify-center rounded-full border-2 bg-surface-container-lowest ${checked ? 'border-sidebar-accent' : 'border-outline'}`}
                  >
                    {checked && <span className="h-2.5 w-2.5 rounded-full bg-sidebar-accent" />}
                  </span>
                </label>
              )
            })}
          </div>
          {errors.leaveTypeId && <p className="mt-1.5 text-xs text-danger-text">{errors.leaveTypeId.message}</p>}
        </fieldset>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block">
            <span className={label}>
              From<span className="text-danger-text"> *</span>
            </span>
            <input type="date" className={fieldClass} {...register('startDate')} />
            {errors.startDate && <p className="mt-1.5 text-xs text-danger-text">{errors.startDate.message}</p>}
          </label>
          <label className="block">
            <span className={label}>
              To<span className="text-danger-text"> *</span>
            </span>
            <input type="date" className={fieldClass} min={startDate || undefined} {...register('endDate')} />
            {errors.endDate && <p className="mt-1.5 text-xs text-danger-text">{errors.endDate.message}</p>}
          </label>
        </div>

        {isMultiDay ? (
          <fieldset>
            <legend className={label}>Half days</legend>
            <div className="flex flex-col gap-2 rounded-[14px] bg-page p-4">
              <p className="text-[13px] text-ink-muted">
                Count 0.5 day instead of 1 at either end (1.5, 2.5 days…). The first and last dates must be working days
                (not weekends or holidays).
              </p>
              <label className="flex items-center gap-2 text-sm text-on-surface">
                <input type="checkbox" {...register('startHalfDay')} />
                First day is a half day (leave from the afternoon)
              </label>
              <label className="flex items-center gap-2 text-sm text-on-surface">
                <input type="checkbox" {...register('endHalfDay')} />
                Last day is a half day (leave until the afternoon)
              </label>
            </div>
          </fieldset>
        ) : (
          <fieldset>
            <legend className={label}>Day</legend>
            <div className="ui-tabs inline-flex flex-wrap gap-1 rounded-[14px] bg-page p-1">
              {DAY_PARTS.map((part) => {
                const checked = dayPart === part.value
                return (
                  <label
                    key={part.value}
                    className={`ui-segment ${checked ? 'is-active' : ''} flex h-10 cursor-pointer items-center rounded-[10px] px-4 text-sm font-semibold transition-colors focus-within:ring-[3px] focus-within:ring-sidebar-active ${
                      checked
                        ? 'bg-surface-container-lowest text-on-surface shadow-[0_1px_2px_rgba(20,22,26,0.06)]'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <input type="radio" value={part.value} className="sr-only" {...register('dayPart')} />
                    {part.label}
                  </label>
                )
              })}
            </div>
          </fieldset>
        )}

        <label className="block">
          <span className="mb-1.5 flex items-baseline justify-between text-sm font-semibold text-on-surface">
            Reason
            <span className="text-xs font-normal text-ink-muted">Optional</span>
          </span>
          <div className="relative">
            <textarea
              className={`${fieldClass} h-28 resize-none py-3 pb-7`}
              maxLength={REASON_MAX_LENGTH}
              placeholder="A short note for your manager"
              {...register('reason')}
            />
            <span className="pointer-events-none absolute bottom-2.5 right-4 text-xs text-ink-muted">
              {reasonLength}/{REASON_MAX_LENGTH}
            </span>
          </div>
        </label>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[16px] bg-sidebar-active px-5 py-4">
          <div className="min-w-0">
            <p className="text-[15px] font-semibold text-on-surface">{rangeLabel}</p>
            <p className="text-[13px] text-ink-muted">
              {selectedType && leftAfter !== undefined
                ? `${selectedType.name} leave: ${leftAfter} ${leftAfter === 1 ? 'day' : 'days'} left after this`
                : 'Working days exclude weekends and company holidays (an estimate; the final count is set on submit).'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => reset({ dayPart: 'FULL' })}
              className="h-11 rounded-full px-4 text-sm font-semibold text-on-surface hover:bg-surface-container-lowest/70"
            >
              Reset
            </button>
            <button
              type="submit"
              disabled={mutation.isPending}
              className="h-11 rounded-full bg-accent px-6 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-sidebar-active disabled:opacity-50"
            >
              {mutation.isPending ? 'Sending…' : 'Send request'}
            </button>
          </div>
        </div>
      </form>
    </section>
  )
}

export default NewLeaveRequestForm
