import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { toastApiError } from '@/shared/api/client'
import { createRun, LOP_METHOD_LABEL, MONTHS, type LopMethod } from '@/features/payroll/api/payroll'
import { Modal } from '@/shared/components/ui/Modal'
import { payrollSelectClass } from './PayrollFilterBar'
import { Field, inputClass, ModalActions } from './ui'

const CreateRunModal = ({
  onClose,
  initialMonth,
}: {
  onClose: () => void
  initialMonth?: { month: number; year: number }
}) => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const now = new Date()
  const [month, setMonth] = useState(initialMonth?.month ?? now.getMonth() + 1)
  const [year, setYear] = useState(initialMonth?.year ?? now.getFullYear())
  const [payDate, setPayDate] = useState('')
  const [method, setMethod] = useState<LopMethod>('CALENDAR_DAYS')
  const [notes, setNotes] = useState('')
  const years = [now.getFullYear() - 1, now.getFullYear(), now.getFullYear() + 1]

  const mutation = useMutation({
    mutationFn: () =>
      createRun({
        payrollMonth: month,
        payrollYear: year,
        payDate: payDate || undefined,
        lopCalculationMethod: method,
        notes: notes.trim() || undefined,
      }),
    onSuccess: (run) => {
      queryClient.invalidateQueries({ queryKey: ['payroll', 'runs'] })
      queryClient.invalidateQueries({ queryKey: ['payroll', 'overview'] })
      toast.success(`${run.label} payroll created`)
      navigate(`/payroll/runs/${run.id}`)
    },
    onError: (error) => toastApiError(error, 'Could not create the payroll run.'),
  })

  return (
    <Modal
      title="Create Payroll Run"
      subtitle="One run per month. Calculate it once salaries and attendance are ready."
      onClose={onClose}
    >
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Month">
            <select
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              className={`${payrollSelectClass} w-full`}
            >
              {MONTHS.map((name, i) => (
                <option key={name} value={i + 1}>
                  {name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Year">
            <select
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className={`${payrollSelectClass} w-full`}
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <Field label="Loss-of-pay basis" hint="Monthly salary is divided by this many days to price each unpaid day.">
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value as LopMethod)}
            className={`${payrollSelectClass} w-full`}
          >
            {Object.entries(LOP_METHOD_LABEL).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Pay date (optional)">
          <input type="date" value={payDate} onChange={(e) => setPayDate(e.target.value)} className={inputClass} />
        </Field>
        <Field label="Notes (optional)">
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} className={inputClass} />
        </Field>
      </div>
      <ModalActions
        onCancel={onClose}
        onSubmit={() => mutation.mutate()}
        submitLabel="Create Run"
        pending={mutation.isPending}
      />
    </Modal>
  )
}

export default CreateRunModal
