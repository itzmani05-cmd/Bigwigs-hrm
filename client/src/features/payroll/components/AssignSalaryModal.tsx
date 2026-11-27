import { assignSalary, fetchPayrollEmployees, fetchStructures } from '@/features/payroll/api/payroll'
import { payrollSelectClass } from '@/features/payroll/components/PayrollFilterBar'
import { Field, ModalActions, inputClass } from '@/features/payroll/components/ui'
import { parseAmount } from '@/features/payroll/utils/payrollHelpers'
import { firstOfNextMonth } from '@/features/payroll/utils/salaryForm'
import { toastApiError } from '@/shared/api/client'
import { Modal } from '@/shared/components/ui/Modal'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'

/** Add to payroll (pick an employee) or revise a known employee's salary. */
export const AssignSalaryModal = ({
  employee,
  onClose,
}: {
  employee: {
    id: string
    name: string
    currentStructureId?: string
    currentGross?: number
    joiningDate?: string
  } | null
  onClose: () => void
}) => {
  const queryClient = useQueryClient()
  const [employeeId, setEmployeeId] = useState(employee?.id ?? '')
  const [structureId, setStructureId] = useState(employee?.currentStructureId ?? '')
  const [gross, setGross] = useState(employee?.currentGross ? String(employee.currentGross) : '')
  const [ctc, setCtc] = useState('')
  const [effectiveFrom, setEffectiveFrom] = useState(
    employee?.currentGross ? firstOfNextMonth() : (employee?.joiningDate ?? ''),
  )
  const [reason, setReason] = useState('')

  const { data: candidates } = useQuery({
    queryKey: ['payroll', 'employees', 'not-in-payroll'],
    queryFn: () => fetchPayrollEmployees({ inPayroll: 'false', limit: 100 }),
    enabled: !employee,
  })
  const { data: structures } = useQuery({
    queryKey: ['payroll', 'structures', { status: 'ACTIVE', limit: 100 }],
    queryFn: () => fetchStructures({ status: 'ACTIVE', limit: 100 }),
  })
  const effectiveStructure = structureId || structures?.items[0]?.id || ''
  const grossValue = parseAmount(gross)
  const ctcValue = parseAmount(ctc)
  const valid =
    Boolean(employeeId && effectiveStructure && effectiveFrom) &&
    grossValue !== undefined &&
    !Number.isNaN(grossValue) &&
    !Number.isNaN(ctcValue)

  const mutation = useMutation({
    mutationFn: () =>
      assignSalary(employeeId, {
        salaryStructureId: effectiveStructure,
        monthlyGross: grossValue!,
        monthlyCtc: ctcValue,
        effectiveFrom,
        reason: reason.trim() || undefined,
      }),
    onSuccess: (detail) => {
      queryClient.invalidateQueries({ queryKey: ['payroll', 'employees'] })
      queryClient.setQueryData(['payroll', 'employee', employeeId], detail)
      queryClient.invalidateQueries({ queryKey: ['payroll', 'structures'] })
      toast.success(employee?.currentGross ? 'Salary revised' : 'Employee added to payroll')
      onClose()
    },
    onError: (error) => toastApiError(error, 'Could not save the salary.'),
  })

  return (
    <Modal
      title={employee?.currentGross ? `Revise salary — ${employee.name}` : 'Add Employee to Payroll'}
      subtitle={
        employee?.currentGross
          ? 'Revisions take effect from the 1st of a month; the current salary ends the day before.'
          : 'Pick a salary structure and monthly gross. Days before the start date are not paid.'
      }
      onClose={onClose}
    >
      <div className="space-y-3">
        {!employee && (
          <Field label="Employee">
            <select
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              className={`${payrollSelectClass} w-full`}
            >
              <option value="">Select an employee…</option>
              {(candidates?.items ?? []).map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name} ({e.employeeCode})
                </option>
              ))}
            </select>
          </Field>
        )}
        <Field label="Salary structure">
          <select
            value={effectiveStructure}
            onChange={(e) => setStructureId(e.target.value)}
            className={`${payrollSelectClass} w-full`}
          >
            {(structures?.items ?? []).length === 0 && (
              <option value="">No active structures — create one first</option>
            )}
            {(structures?.items ?? []).map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.code})
              </option>
            ))}
          </select>
        </Field>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field label="Monthly gross">
            <input
              value={gross}
              onChange={(e) => setGross(e.target.value)}
              className={inputClass}
              inputMode="decimal"
              placeholder="50000"
            />
          </Field>
          <Field label="Monthly CTC (optional)" hint="Defaults to gross + employer components">
            <input value={ctc} onChange={(e) => setCtc(e.target.value)} className={inputClass} inputMode="decimal" />
          </Field>
        </div>
        <Field label="Effective from">
          <input
            type="date"
            value={effectiveFrom}
            onChange={(e) => setEffectiveFrom(e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Reason (optional)">
          <input
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className={inputClass}
            placeholder="Annual appraisal"
          />
        </Field>
      </div>
      <ModalActions
        onCancel={onClose}
        onSubmit={() => mutation.mutate()}
        submitLabel={employee?.currentGross ? 'Revise Salary' : 'Add to Payroll'}
        pending={mutation.isPending}
        disabled={!valid}
      />
    </Modal>
  )
}
