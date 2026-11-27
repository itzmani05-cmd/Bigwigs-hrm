import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Plus, Repeat, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { useConfirm } from '@/shared/context/confirmContext'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import { todayKeyInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import { shiftLabel } from '@/features/companySetup/utils/shiftTime'
import { buttonClass } from '@/shared/components/ui/Button'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import { inputClass } from '@/shared/components/ui/formStyles'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import EmployeePicker from './EmployeePicker'
import { useShiftChoices, type BulkResult } from '@/features/shifts/api/shiftPlannerApi'

interface Rotation {
  id: string
  name: string
  description: string | null
  isActive: boolean
  weeks: { weekIndex: number; shift: { id: string; name: string } }[]
}

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="block">
    <span className="mb-1 block text-xs font-semibold text-on-surface">{label}</span>
    {children}
  </label>
)

/** Tells HR how a many-person change went, listing anyone it could not apply to. */
const reportResults = (results: BulkResult[], names: Map<string, string>) => {
  const failed = results.filter((r) => !r.ok)
  const done = results.length - failed.length
  if (!failed.length) return toast.success(`Scheduled for ${done} employee${done === 1 ? '' : 's'}`)
  toast.warning(
    `${done} scheduled, ${failed.length} skipped: ` +
      failed
        .slice(0, 3)
        .map((f) => `${names.get(f.employeeId) ?? 'Employee'} (${f.error})`)
        .join('; ') +
      (failed.length > 3 ? '…' : ''),
    { duration: 10000 },
  )
}

const BulkAssignCard = () => {
  const queryClient = useQueryClient()
  const today = todayKeyInCompanyZone()
  const shifts = useShiftChoices()
  const [ids, setIds] = useState<string[]>([])
  const [shiftId, setShiftId] = useState('')
  const [from, setFrom] = useState(today)
  const [to, setTo] = useState('')
  const [reason, setReason] = useState('')

  const mutation = useMutation({
    mutationFn: async () =>
      (
        await api.post<{ results: BulkResult[] }>('/shift-assignments/bulk', {
          employeeIds: ids,
          shiftId,
          effectiveFrom: from,
          effectiveTo: to || undefined,
          reason: reason.trim() || undefined,
        })
      ).data.results,
    onSuccess: (results) => {
      reportResults(results, new Map())
      setIds(results.filter((r) => !r.ok).map((r) => r.employeeId))
      void queryClient.invalidateQueries({ queryKey: ['shift-assignments'] })
      void queryClient.invalidateQueries({ queryKey: ['employee'] })
    },
    onError: (err) => toastApiError(err, 'Could not schedule the change.'),
  })

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!ids.length) return toast.error('Select at least one employee.')
    if (!shiftId) return toast.error('Choose a shift.')
    if (to && to < from) return toast.error('The end date cannot be before the start date.')
    mutation.mutate()
  }

  return (
    <Card>
      <CardHeader title="Assign a shift to many people" subtitle="One shift, one period, for everyone you select." />
      <form onSubmit={submit} className="grid gap-4 lg:grid-cols-2">
        <EmployeePicker value={ids} onChange={setIds} />
        <div className="grid content-start gap-3">
          <Field label="Shift">
            <select value={shiftId} onChange={(e) => setShiftId(e.target.value)} className={inputClass} required>
              <option value="">Select a shift</option>
              {shifts.data?.map((s) => (
                <option key={s.id} value={s.id}>
                  {shiftLabel(s)}
                </option>
              ))}
            </select>
          </Field>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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
            <Field label="Until (optional)">
              <input type="date" value={to} min={from} onChange={(e) => setTo(e.target.value)} className={inputClass} />
            </Field>
          </div>
          <Field label="Reason (optional)">
            <input value={reason} onChange={(e) => setReason(e.target.value)} maxLength={500} className={inputClass} />
          </Field>
          <p className="text-xs text-on-surface-variant">
            With an end date the current shift resumes afterwards. People who cannot be changed (for example an
            overlapping change already scheduled) are skipped and stay selected.
          </p>
          <div className="flex justify-end">
            <button type="submit" disabled={mutation.isPending} className={buttonClass()}>
              {mutation.isPending
                ? 'Scheduling…'
                : `Schedule for ${ids.length || ''} ${ids.length === 1 ? 'person' : 'people'}`}
            </button>
          </div>
        </div>
      </form>
    </Card>
  )
}

const RotationEditor = ({ onDone }: { onDone: () => void }) => {
  const shifts = useShiftChoices()
  const [name, setName] = useState('')
  const [weeks, setWeeks] = useState<string[]>([''])

  const create = useMutation({
    mutationFn: () => api.post('/shift-rotations', { name: name.trim(), shiftIds: weeks }),
    onSuccess: () => {
      toast.success('Rotation saved')
      onDone()
    },
    onError: (err) => toastApiError(err, 'Could not save the rotation.'),
  })

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (weeks.some((w) => !w)) return toast.error('Choose a shift for every week.')
    create.mutate()
  }

  return (
    <form
      onSubmit={submit}
      className="mb-5 space-y-3 rounded-surface border border-border-base bg-surface-container-low p-4"
    >
      <Field label="Rotation name">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={100}
          className={inputClass}
          placeholder="e.g. 2 weeks morning, 1 week night"
          required
        />
      </Field>
      <div className="space-y-2">
        <span className="block text-xs font-semibold text-on-surface">Weeks, in order (the pattern repeats)</span>
        {weeks.map((value, index) => (
          <div key={index} className="flex items-center gap-2">
            <span className="w-16 shrink-0 text-xs text-on-surface-variant">Week {index + 1}</span>
            <select
              value={value}
              onChange={(e) => setWeeks(weeks.map((w, i) => (i === index ? e.target.value : w)))}
              className={inputClass}
              aria-label={`Shift for week ${index + 1}`}
            >
              <option value="">Select a shift</option>
              {shifts.data?.map((s) => (
                <option key={s.id} value={s.id}>
                  {shiftLabel(s)}
                </option>
              ))}
            </select>
            {weeks.length > 1 && (
              <button
                type="button"
                onClick={() => setWeeks(weeks.filter((_, i) => i !== index))}
                aria-label={`Remove week ${index + 1}`}
                className="rounded-control p-1.5 text-on-surface-variant hover:bg-surface-container"
              >
                <Trash2 size={15} />
              </button>
            )}
          </div>
        ))}
        {weeks.length < 12 && (
          <button
            type="button"
            onClick={() => setWeeks([...weeks, weeks[weeks.length - 1] ?? ''])}
            className="text-xs font-semibold text-primary hover:underline"
          >
            + Add a week
          </button>
        )}
      </div>
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onDone} className={buttonClass('secondary')}>
          Close
        </button>
        <button type="submit" disabled={create.isPending} className={buttonClass()}>
          Save rotation
        </button>
      </div>
    </form>
  )
}

const ApplyRotation = ({ rotation, onClose }: { rotation: Rotation; onClose: () => void }) => {
  const queryClient = useQueryClient()
  const today = todayKeyInCompanyZone()
  const [ids, setIds] = useState<string[]>([])
  const [start, setStart] = useState(today)
  const [weeks, setWeeks] = useState(rotation.weeks.length * 2)
  const [startWeek, setStartWeek] = useState(0)

  const apply = useMutation({
    mutationFn: async () =>
      (
        await api.post<{ results: BulkResult[] }>(`/shift-rotations/${rotation.id}/apply`, {
          employeeIds: ids,
          startDate: start,
          weeks,
          startWeek,
        })
      ).data.results,
    onSuccess: (results) => {
      reportResults(results, new Map())
      void queryClient.invalidateQueries({ queryKey: ['shift-assignments'] })
      void queryClient.invalidateQueries({ queryKey: ['employee'] })
      if (results.every((r) => r.ok)) onClose()
      else setIds(results.filter((r) => !r.ok).map((r) => r.employeeId))
    },
    onError: (err) => toastApiError(err, 'Could not apply the rotation.'),
  })

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!ids.length) return toast.error('Select at least one employee.')
    apply.mutate()
  }

  return (
    <form
      onSubmit={submit}
      className="mt-3 grid gap-4 rounded-surface border border-border-base bg-surface-container-low p-4 lg:grid-cols-2"
    >
      <EmployeePicker value={ids} onChange={setIds} />
      <div className="grid content-start gap-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field label="First day">
            <input
              type="date"
              value={start}
              min={today}
              onChange={(e) => setStart(e.target.value)}
              className={inputClass}
              required
            />
          </Field>
          <Field label="Weeks to schedule">
            <input
              type="number"
              min={1}
              max={52}
              value={weeks}
              onChange={(e) => setWeeks(Number(e.target.value))}
              className={inputClass}
              required
            />
          </Field>
        </div>
        <Field label="Start on week">
          <select value={startWeek} onChange={(e) => setStartWeek(Number(e.target.value))} className={inputClass}>
            {rotation.weeks.map((w) => (
              <option key={w.weekIndex} value={w.weekIndex}>
                Week {w.weekIndex + 1}: {w.shift.name}
              </option>
            ))}
          </select>
        </Field>
        <p className="text-xs text-on-surface-variant">
          Use different start weeks for different groups to stagger them. After the last week, each person returns to
          their usual shift.
        </p>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className={buttonClass('secondary')}>
            Close
          </button>
          <button type="submit" disabled={apply.isPending} className={buttonClass()}>
            {apply.isPending ? 'Applying…' : 'Apply rotation'}
          </button>
        </div>
      </div>
    </form>
  )
}

const RotationsCard = () => {
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const [creating, setCreating] = useState(false)
  const [applying, setApplying] = useState<string | null>(null)

  const { data, isLoading, error } = useQuery({
    queryKey: ['shift-rotations'],
    queryFn: async () => (await api.get<Rotation[]>('/shift-rotations')).data,
  })

  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`/shift-rotations/${id}`),
    onSuccess: () => {
      toast.success('Rotation deleted')
      void queryClient.invalidateQueries({ queryKey: ['shift-rotations'] })
    },
    onError: (err) => toastApiError(err, 'Could not delete the rotation.'),
  })

  return (
    <Card>
      <CardHeader
        title="Weekly rotations"
        subtitle="A repeating pattern of weekly shifts you can apply to a group."
        action={
          !creating && (
            <button type="button" onClick={() => setCreating(true)} className={buttonClass('primary', 'sm')}>
              <Plus size={14} /> New rotation
            </button>
          )
        }
      />
      {creating && (
        <RotationEditor
          onDone={() => {
            setCreating(false)
            void queryClient.invalidateQueries({ queryKey: ['shift-rotations'] })
          }}
        />
      )}
      {isLoading ? null : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load rotations.')} />
      ) : !data?.length ? (
        <EmptyState icon={Repeat} message="No rotations yet" hint="Create one, then apply it to a team." />
      ) : (
        <ul>
          {data.map((rotation) => (
            <li key={rotation.id} className="border-b border-border-base/60 py-3 last:border-0">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-on-surface">{rotation.name}</p>
                  <p className="text-xs text-on-surface-variant">
                    {rotation.weeks.map((w) => w.shift.name).join(' → ')} (repeats)
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setApplying(applying === rotation.id ? null : rotation.id)}
                    className={buttonClass('primary', 'sm')}
                  >
                    Apply to people
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${rotation.name}`}
                    onClick={async () => {
                      const ok = await confirm({
                        title: `Delete ${rotation.name}?`,
                        message: 'Shifts already scheduled from it stay as they are.',
                        confirmLabel: 'Delete',
                        tone: 'danger',
                      })
                      if (ok) remove.mutate(rotation.id)
                    }}
                    className={buttonClass('ghost', 'sm')}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              {applying === rotation.id && <ApplyRotation rotation={rotation} onClose={() => setApplying(null)} />}
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

/** HR tools for planning many people at once. */
const PlanTab = () => (
  <div className="space-y-6">
    <BulkAssignCard />
    <RotationsCard />
  </div>
)

export default PlanTab
