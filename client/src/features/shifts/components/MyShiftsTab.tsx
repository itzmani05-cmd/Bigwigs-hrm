import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { CalendarClock, Plus } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import { todayKeyInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import { formatDate } from '@/shared/utils/format'
import { shiftLabel } from '@/features/companySetup/utils/shiftTime'
import { buttonClass } from '@/shared/components/ui/Button'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import { inputClass } from '@/shared/components/ui/formStyles'
import { ListSkeleton } from '@/shared/components/ui/Skeleton'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import RequestRow from './RequestRow'
import { useShiftChoices, type MyScheduleItem, type ShiftRequest } from '@/features/shifts/api/shiftPlannerApi'

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="block">
    <span className="mb-1 block text-xs font-semibold text-on-surface">{label}</span>
    {children}
  </label>
)

/** Your upcoming shifts, plus asking for a change or a swap and following your requests. */
const MyShiftsTab = () => {
  const queryClient = useQueryClient()
  const today = todayKeyInCompanyZone()
  const [kind, setKind] = useState<'CHANGE' | 'SWAP' | null>(null)
  const [shiftId, setShiftId] = useState('')
  const [partnerId, setPartnerId] = useState('')
  const [from, setFrom] = useState(today)
  const [to, setTo] = useState('')
  const [reason, setReason] = useState('')

  const schedule = useQuery({
    queryKey: ['shift-assignments', 'mine'],
    queryFn: async () => (await api.get<MyScheduleItem[]>('/shift-assignments/mine')).data,
  })
  const requests = useQuery({
    queryKey: ['shift-requests', 'mine'],
    queryFn: async () => (await api.get<ShiftRequest[]>('/shift-requests/mine')).data,
  })
  const shifts = useShiftChoices()
  const colleagues = useQuery({
    queryKey: ['shift-requests', 'colleagues'],
    queryFn: async () =>
      (await api.get<{ id: string; name: string; employeeCode: string }[]>('/shift-requests/colleagues')).data,
    enabled: kind === 'SWAP',
  })

  const refresh = () => void queryClient.invalidateQueries({ queryKey: ['shift-requests'] })

  const create = useMutation({
    mutationFn: () =>
      api.post('/shift-requests', {
        type: kind,
        shiftId: kind === 'CHANGE' ? shiftId : undefined,
        partnerEmployeeId: kind === 'SWAP' ? partnerId : undefined,
        effectiveFrom: from,
        effectiveTo: to || undefined,
        reason: reason.trim() || undefined,
      }),
    onSuccess: () => {
      toast.success(kind === 'SWAP' ? 'Swap request sent to your colleague' : 'Request sent for approval')
      setKind(null)
      setShiftId('')
      setPartnerId('')
      setTo('')
      setReason('')
      refresh()
    },
    onError: (err) => toastApiError(err, 'Could not send the request.'),
  })

  const act = useMutation({
    mutationFn: (call: () => Promise<unknown>) => call(),
    onSuccess: refresh,
    onError: (err) => toastApiError(err, 'Could not update the request.'),
  })

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (kind === 'CHANGE' && !shiftId) return toast.error('Choose a shift.')
    if (kind === 'SWAP' && !partnerId) return toast.error('Choose a colleague.')
    if (kind === 'SWAP' && !to) return toast.error('A swap needs an end date.')
    if (to && to < from) return toast.error('The end date cannot be before the start date.')
    create.mutate()
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader
          title="My shifts"
          subtitle="Your current and upcoming shifts."
          action={
            !kind && (
              <div className="flex gap-2">
                <button type="button" onClick={() => setKind('CHANGE')} className={buttonClass('primary', 'sm')}>
                  <Plus size={14} /> Request a change
                </button>
                <button type="button" onClick={() => setKind('SWAP')} className={buttonClass('secondary', 'sm')}>
                  Swap with a colleague
                </button>
              </div>
            )
          }
        />

        {kind && (
          <form
            onSubmit={submit}
            className="mb-5 grid gap-3 rounded-surface border border-border-base bg-surface-container-low p-4 sm:grid-cols-2"
          >
            <p className="text-sm font-semibold text-on-surface sm:col-span-2">
              {kind === 'CHANGE' ? 'Ask for a different shift' : 'Trade shifts with a colleague'}
            </p>
            {kind === 'CHANGE' ? (
              <Field label="Shift you want">
                <select value={shiftId} onChange={(e) => setShiftId(e.target.value)} className={inputClass} required>
                  <option value="">Select a shift</option>
                  {shifts.data?.map((s) => (
                    <option key={s.id} value={s.id}>
                      {shiftLabel(s)}
                    </option>
                  ))}
                </select>
              </Field>
            ) : (
              <Field label="Colleague (same department or manager)">
                <select
                  value={partnerId}
                  onChange={(e) => setPartnerId(e.target.value)}
                  className={inputClass}
                  required
                >
                  <option value="">Select a colleague</option>
                  {colleagues.data?.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.employeeCode})
                    </option>
                  ))}
                </select>
              </Field>
            )}
            <Field label="Reason (optional)">
              <input
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                maxLength={500}
                className={inputClass}
              />
            </Field>
            <Field label="From">
              <input
                type="date"
                value={from}
                min={today}
                onChange={(e) => setFrom(e.target.value)}
                className={inputClass}
                required
              />
            </Field>
            <Field label={kind === 'SWAP' ? 'Until' : 'Until (leave empty to keep it)'}>
              <input
                type="date"
                value={to}
                min={from}
                onChange={(e) => setTo(e.target.value)}
                className={inputClass}
                required={kind === 'SWAP'}
              />
            </Field>
            <p className="text-xs text-on-surface-variant sm:col-span-2">
              {kind === 'SWAP'
                ? 'Your colleague has to agree, then HR approves. Nothing changes until then.'
                : 'HR approves the request. Nothing changes until then.'}
            </p>
            <div className="flex justify-end gap-2 sm:col-span-2">
              <button type="button" onClick={() => setKind(null)} className={buttonClass('secondary')}>
                Close
              </button>
              <button type="submit" disabled={create.isPending} className={buttonClass()}>
                {create.isPending ? 'Sending…' : 'Send request'}
              </button>
            </div>
          </form>
        )}

        {schedule.isLoading ? (
          <ListSkeleton label="Loading your shifts" />
        ) : schedule.error ? (
          <ErrorState message={getApiErrorMessage(schedule.error, 'Could not load your shifts.')} />
        ) : !schedule.data?.length ? (
          <EmptyState
            icon={CalendarClock}
            message="No shift assigned"
            hint="HR has not scheduled a shift for you yet."
          />
        ) : (
          <ul>
            {schedule.data.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between border-b border-border-base/60 py-2.5 text-sm last:border-0"
              >
                <span className="font-medium text-on-surface">{shiftLabel(item.shift)}</span>
                <span className="text-on-surface-variant tabular-nums">
                  {formatDate(item.effectiveFrom)} – {item.effectiveTo ? formatDate(item.effectiveTo) : 'until changed'}
                </span>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card>
        <CardHeader title="My requests" subtitle="Changes you asked for and swaps you were asked to join." />
        {requests.isLoading ? (
          <ListSkeleton label="Loading requests" />
        ) : requests.error ? (
          <ErrorState message={getApiErrorMessage(requests.error, 'Could not load requests.')} />
        ) : !requests.data?.length ? (
          <EmptyState message="No requests yet" />
        ) : (
          <ul>
            {requests.data.map((request) => (
              <RequestRow key={request.id} request={request}>
                {request.awaitingMyAnswer && (
                  <>
                    <button
                      type="button"
                      className={buttonClass('primary', 'sm')}
                      onClick={() =>
                        act.mutate(() => api.post(`/shift-requests/${request.id}/partner`, { accept: true }))
                      }
                    >
                      Accept swap
                    </button>
                    <button
                      type="button"
                      className={buttonClass('secondary', 'sm')}
                      onClick={() =>
                        act.mutate(() => api.post(`/shift-requests/${request.id}/partner`, { accept: false }))
                      }
                    >
                      Decline
                    </button>
                  </>
                )}
                {request.canCancel && (
                  <button
                    type="button"
                    className={buttonClass('ghost', 'sm')}
                    onClick={() => act.mutate(() => api.post(`/shift-requests/${request.id}/cancel`))}
                  >
                    Cancel
                  </button>
                )}
              </RequestRow>
            ))}
          </ul>
        )}
      </Card>
    </div>
  )
}

export default MyShiftsTab
