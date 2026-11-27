import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { CalendarClock, Plus, X } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { useAuth } from '@/shared/context/AuthContext'
import { useConfirm } from '@/shared/context/confirmContext'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import { todayKeyInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import { formatDate } from '@/shared/utils/format'
import type { Shift } from '@/shared/types/api'
import { shiftLabel } from '@/features/companySetup/utils/shiftTime'
import Badge from '@/shared/components/ui/Badge'
import { buttonClass } from '@/shared/components/ui/Button'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import { inputClass } from '@/shared/components/ui/formStyles'
import { ListSkeleton } from '@/shared/components/ui/Skeleton'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'

interface ShiftAssignment {
  id: string
  shift: Pick<Shift, 'id' | 'name' | 'code' | 'startTime' | 'endTime' | 'isOvernight'>
  effectiveFrom: string
  effectiveTo: string | null
  reason: string | null
  createdAt: string
  createdByEmail: string | null
  status: 'PAST' | 'CURRENT' | 'UPCOMING'
  canCancel: boolean
}

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="block">
    <span className="mb-1 block text-xs font-semibold text-on-surface">{label}</span>
    {children}
  </label>
)

/** An employee's shift history plus scheduling a change, either lasting or for a set period (a swap). */
const ShiftScheduleSection = ({ employeeId }: { employeeId: string }) => {
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const { hasPermission } = useAuth()
  const canEdit = hasPermission('shifts:update')

  const today = todayKeyInCompanyZone()
  const [showForm, setShowForm] = useState(false)
  const [shiftId, setShiftId] = useState('')
  const [from, setFrom] = useState(today)
  const [to, setTo] = useState('')
  const [reason, setReason] = useState('')

  const queryKey = ['shift-assignments', employeeId]
  const { data, isLoading, error } = useQuery({
    queryKey,
    queryFn: async () => (await api.get<ShiftAssignment[]>(`/employees/${employeeId}/shift-assignments`)).data,
  })
  const { data: shifts } = useQuery({
    queryKey: ['shifts'],
    queryFn: async () => (await api.get<Shift[]>('/shifts')).data,
    enabled: canEdit,
  })

  const refresh = () => {
    void queryClient.invalidateQueries({ queryKey })
    void queryClient.invalidateQueries({ queryKey: ['employee', employeeId] })
    void queryClient.invalidateQueries({ queryKey: ['attendance'] })
  }

  const assign = useMutation({
    mutationFn: () =>
      api.post(`/employees/${employeeId}/shift-assignments`, {
        shiftId,
        effectiveFrom: from,
        effectiveTo: to || undefined,
        reason: reason.trim() || undefined,
      }),
    onSuccess: () => {
      toast.success(to ? 'Temporary shift change scheduled' : 'Shift change scheduled')
      setShowForm(false)
      setShiftId('')
      setTo('')
      setReason('')
      setFrom(today)
      refresh()
    },
    onError: (err) => toastApiError(err, 'Could not change the shift.'),
  })

  const cancel = useMutation({
    mutationFn: (id: string) => api.delete(`/shift-assignments/${id}`),
    onSuccess: () => {
      toast.success('Shift change cancelled')
      refresh()
    },
    onError: (err) => toastApiError(err, 'Could not cancel this change.'),
  })

  const onCancel = async (item: ShiftAssignment) => {
    const ok = await confirm({
      title: 'Cancel this shift change?',
      message: `${item.shift.name} from ${formatDate(item.effectiveFrom)} will be removed and the previous shift continues.`,
      confirmLabel: 'Cancel change',
      tone: 'danger',
    })
    if (ok) cancel.mutate(item.id)
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!shiftId) return toast.error('Choose a shift.')
    if (to && to < from) return toast.error('The end date cannot be before the start date.')
    assign.mutate()
  }

  return (
    <Card>
      <CardHeader
        title="Shift schedule"
        subtitle="Which shift this employee works, and when it changes. Past days keep the shift they were worked on."
        action={
          canEdit && !showForm ? (
            <button type="button" onClick={() => setShowForm(true)} className={buttonClass('primary', 'sm')}>
              <Plus size={14} /> Change shift
            </button>
          ) : undefined
        }
      />

      {showForm && (
        <form
          onSubmit={submit}
          className="mb-5 grid gap-3 rounded-surface border border-border-base bg-surface-container-low p-4 sm:grid-cols-2"
        >
          <Field label="Shift">
            <select value={shiftId} onChange={(e) => setShiftId(e.target.value)} className={inputClass} required>
              <option value="">Select a shift</option>
              {shifts
                ?.filter((s) => s.isActive)
                .map((s) => (
                  <option key={s.id} value={s.id}>
                    {shiftLabel(s)}
                  </option>
                ))}
            </select>
          </Field>
          <Field label="Reason (optional)">
            <input
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              maxLength={500}
              className={inputClass}
              placeholder="e.g. Covering the night team"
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
          <Field label="Until (leave empty to keep it)">
            <input type="date" value={to} min={from} onChange={(e) => setTo(e.target.value)} className={inputClass} />
          </Field>
          <p className="text-xs text-on-surface-variant sm:col-span-2">
            {to
              ? 'A temporary change: the current shift resumes automatically after the end date.'
              : 'A lasting change: the current shift ends the day before this one starts.'}
          </p>
          <div className="flex justify-end gap-2 sm:col-span-2">
            <button type="button" onClick={() => setShowForm(false)} className={buttonClass('secondary')}>
              Close
            </button>
            <button type="submit" disabled={assign.isPending} className={buttonClass()}>
              {assign.isPending ? 'Saving…' : 'Schedule change'}
            </button>
          </div>
        </form>
      )}

      {isLoading ? (
        <ListSkeleton label="Loading shift history" />
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load the shift history.')} />
      ) : !data?.length ? (
        <EmptyState
          icon={CalendarClock}
          message="No shift assigned yet"
          hint="Schedule a shift above to start the history."
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border-base text-xs text-on-surface-variant">
                <th className="py-2 pr-4 font-semibold">Shift</th>
                <th className="py-2 pr-4 font-semibold">From</th>
                <th className="py-2 pr-4 font-semibold">Until</th>
                <th className="py-2 pr-4 font-semibold">Status</th>
                <th className="py-2 pr-4 font-semibold">Reason</th>
                <th className="py-2" />
              </tr>
            </thead>
            <tbody>
              {data.map((item) => (
                <tr key={item.id} className="border-b border-border-base/60 last:border-0">
                  <td className="py-2.5 pr-4 font-medium text-on-surface">{shiftLabel(item.shift)}</td>
                  <td className="py-2.5 pr-4 tabular-nums">{formatDate(item.effectiveFrom)}</td>
                  <td className="py-2.5 pr-4 tabular-nums">
                    {item.effectiveTo ? formatDate(item.effectiveTo) : 'Until changed'}
                  </td>
                  <td className="py-2.5 pr-4">
                    <Badge status={item.status} />
                  </td>
                  <td className="py-2.5 pr-4 text-on-surface-variant">
                    {item.reason ?? '—'}
                    {item.createdByEmail && <span className="block text-xs">by {item.createdByEmail}</span>}
                  </td>
                  <td className="py-2.5 text-right">
                    {canEdit && item.canCancel && (
                      <button
                        type="button"
                        onClick={() => void onCancel(item)}
                        className="rounded-control p-1.5 text-on-surface-variant hover:bg-surface-container hover:text-danger-text"
                        aria-label="Cancel this shift change"
                      >
                        <X size={15} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  )
}

export default ShiftScheduleSection
