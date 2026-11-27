import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'
import { api, toastApiError } from '@/shared/api/client'
import { companyZonedIso, timeInCompanyZone, todayKeyInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import type { Attendance, Employee } from '@/shared/types/api'
import { Modal } from '@/shared/components/ui/Modal'
import { formatDate } from '@/shared/utils/format'
import { inputClass } from '@/shared/components/ui/formStyles'

const labelClass = 'mb-1 block text-sm font-semibold text-on-surface'

const employeeName = (employee: { firstName: string; lastName: string | null; displayName?: string | null }) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

interface ManualAttendanceModalProps {
  /** Existing record to correct / check out. Omit to mark a new day. */
  record?: Attendance
  /** Employees to choose from when marking a new day. */
  employees?: Employee[]
  /** Pre-selected date (YYYY-MM-DD) when marking a new day; defaults to today. */
  defaultDate?: string
  /** Pre-selected employee when marking a new day (e.g. from the not-checked-in list). */
  defaultEmployeeId?: string
  onClose: () => void
}

/**
 * Lets HR record a check-in and/or check-out on an employee's behalf when they
 * forgot. Times are entered as company-timezone wall-clock times.
 */
const ManualAttendanceModal = ({
  record,
  employees,
  defaultDate,
  defaultEmployeeId,
  onClose,
}: ManualAttendanceModalProps) => {
  const queryClient = useQueryClient()
  const isEdit = Boolean(record)

  const [employeeId, setEmployeeId] = useState(record?.employeeId ?? defaultEmployeeId ?? '')
  const [date, setDate] = useState(
    record ? record.attendanceDate.slice(0, 10) : (defaultDate ?? todayKeyInCompanyZone()),
  )
  const [checkIn, setCheckIn] = useState(record?.checkInAt ? timeInCompanyZone(record.checkInAt) : '')
  const [checkOut, setCheckOut] = useState(record?.checkOutAt ? timeInCompanyZone(record.checkOutAt) : '')
  const [reason, setReason] = useState('')

  const mutation = useMutation({
    mutationFn: async () => {
      const checkInAt = checkIn ? companyZonedIso(date, checkIn) : undefined
      const checkOutAt = checkOut ? companyZonedIso(date, checkOut) : undefined
      if (record) {
        return api.post<Attendance>(`/attendance/${record.id}/correct`, {
          checkInAt,
          checkOutAt,
          reason: reason.trim(),
        })
      }
      return api.post<Attendance>('/attendance/manual', {
        employeeId,
        checkInAt,
        checkOutAt,
        reason: reason.trim(),
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['attendance'] })
      queryClient.invalidateQueries({ queryKey: ['work-sessions'] })
      toast.success(isEdit ? 'Attendance updated' : 'Attendance marked')
      onClose()
    },
    onError: (err) => toastApiError(err, isEdit ? 'Could not update attendance.' : 'Could not mark attendance.'),
  })

  const checkOutBeforeIn = Boolean(checkIn && checkOut && checkOut <= checkIn)
  const canSubmit =
    Boolean(employeeId && date && checkIn) && reason.trim().length >= 3 && !checkOutBeforeIn && !mutation.isPending

  const title = !record
    ? 'Mark Attendance'
    : record.checkInAt && !record.checkOutAt
      ? 'Check Out Employee'
      : 'Edit Attendance'
  // Who and which day are already known when the form opens, so the subtitle says it instead of asking again.
  const chosen = employees?.find((employee) => employee.id === employeeId)
  const subtitle = record?.employee
    ? `${employeeName(record.employee)} · ${formatDate(record.attendanceDate)}`
    : chosen
      ? `${employeeName(chosen)} (${chosen.employeeCode}) · ${formatDate(date)}`
      : 'Record attendance for an employee who forgot to check in.'

  const durationMinutes =
    checkIn && checkOut && !checkOutBeforeIn
      ? Number(checkOut.slice(0, 2)) * 60 +
        Number(checkOut.slice(3)) -
        (Number(checkIn.slice(0, 2)) * 60 + Number(checkIn.slice(3)))
      : null
  const REASONS = ['Forgot to check in', 'Forgot to check out', 'System issue', 'Worked off-site']

  return (
    <Modal title={title} subtitle={subtitle} onClose={onClose} widthClassName="max-w-xl">
      <form
        className="space-y-5"
        onSubmit={(event) => {
          event.preventDefault()
          if (canSubmit) mutation.mutate()
        }}
      >
        {!isEdit && !defaultEmployeeId && (
          <section className="space-y-3">
            <h3 className="text-caption font-semibold uppercase tracking-wide text-on-surface-variant">Who and when</h3>
            <div>
              <label htmlFor="manual-att-employee" className={labelClass}>
                Employee
              </label>
              <select
                id="manual-att-employee"
                value={employeeId}
                onChange={(event) => setEmployeeId(event.target.value)}
                className={inputClass}
              >
                <option value="">Select an employee</option>
                {employees?.map((employee) => (
                  <option key={employee.id} value={employee.id}>
                    {employeeName(employee)} ({employee.employeeCode})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="manual-att-date" className={labelClass}>
                Date
              </label>
              <input
                id="manual-att-date"
                type="date"
                value={date}
                max={todayKeyInCompanyZone()}
                onChange={(event) => setDate(event.target.value)}
                className={inputClass}
              />
            </div>
          </section>
        )}

        <section className="space-y-3">
          <h3 className="text-caption font-semibold uppercase tracking-wide text-on-surface-variant">Working hours</h3>
          <div className="grid grid-cols-2 gap-3 rounded-surface border border-border-base bg-surface-container-low p-3">
            <div>
              <label htmlFor="manual-att-in" className={labelClass}>
                Check-in time
              </label>
              <input
                id="manual-att-in"
                type="time"
                value={checkIn}
                onChange={(event) => setCheckIn(event.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="manual-att-out" className={labelClass}>
                Check-out time <span className="font-normal">(optional)</span>
              </label>
              <input
                id="manual-att-out"
                type="time"
                value={checkOut}
                onChange={(event) => setCheckOut(event.target.value)}
                className={inputClass}
              />
            </div>
            {checkOutBeforeIn && (
              <p className="col-span-2 text-xs text-danger-text">Check-out must be after check-in.</p>
            )}
            {durationMinutes !== null && (
              <p className="col-span-2 text-xs text-on-surface-variant">
                Total time:{' '}
                <span className="font-semibold text-on-surface">
                  {Math.floor(durationMinutes / 60)}h {durationMinutes % 60}m
                </span>
              </p>
            )}
          </div>
        </section>

        <section className="space-y-2">
          <h3 className="text-caption font-semibold uppercase tracking-wide text-on-surface-variant">Reason</h3>
          <div className="flex flex-wrap gap-2">
            {REASONS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setReason(preset)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  reason === preset
                    ? 'border-primary bg-primary-fixed text-primary'
                    : 'border-border-base text-on-surface-variant hover:bg-surface-container-low'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
          <label htmlFor="manual-att-reason" className="sr-only">
            Reason
          </label>
          <textarea
            id="manual-att-reason"
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            rows={2}
            placeholder="Add a short reason (required)"
            className={inputClass}
          />
        </section>

        <div className="flex justify-end gap-2 border-t border-border-base pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-control px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!canSubmit}
            className="rounded-control bg-primary px-5 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
          >
            {mutation.isPending ? 'Saving...' : isEdit ? 'Save changes' : 'Mark attendance'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default ManualAttendanceModal
