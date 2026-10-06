import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Loader2 } from 'lucide-react'
import type { ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import { api, toastApiError } from '../../lib/api'
import type { Department, Designation, Employee, PaginatedResult, Shift } from '../../types/api'
import { Modal } from '../ui/Modal'

const schema = z.object({
  firstName: z.string().trim().min(1, 'First name is required'),
  lastName: z.string(),
  displayName: z.string(),
  departmentId: z.string(),
  designationId: z.string(),
  shiftId: z.string(),
  employmentType: z.string(),
  reportingManagerId: z.string(),
  workLocation: z.string(),
  exitDate: z.string(),
})

type FormValues = z.infer<typeof schema>

const inputClass =
  'w-full rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const Field = ({ label, error, children, wide }: { label: string; error?: string; children: ReactNode; wide?: boolean }) => (
  <label className={`block ${wide ? 'sm:col-span-2' : ''}`}>
    <span className="mb-1 block text-sm font-semibold text-on-surface">{label}</span>
    {children}
    {error && <span className="mt-1 block text-xs text-danger-text">{error}</span>}
  </label>
)

const nameOf = (employee: Pick<Employee, 'displayName' | 'firstName' | 'lastName'>) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

/** Empty inputs clear the field on the server (null), rather than being ignored. */
const orNull = (value: string) => value.trim() || null

const toForm = (employee: Employee): FormValues => ({
  firstName: employee.firstName,
  lastName: employee.lastName ?? '',
  displayName: employee.displayName ?? '',
  departmentId: employee.departmentId ?? '',
  designationId: employee.designationId ?? '',
  shiftId: employee.shiftId ?? '',
  employmentType: employee.employmentType ?? '',
  reportingManagerId: employee.reportingManagerId ?? '',
  workLocation: employee.workLocation ?? '',
  exitDate: employee.exitDate?.slice(0, 10) ?? '',
})

/** Edit an existing employee's profile and job details. */
const EditEmployeeModal = ({ employee, onClose }: { employee: Employee; onClose: () => void }) => {
  const queryClient = useQueryClient()
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: toForm(employee) })

  const { data: departments } = useQuery({
    queryKey: ['departments'],
    queryFn: async () => (await api.get<Department[]>('/departments')).data,
  })
  const { data: designations } = useQuery({
    queryKey: ['designations'],
    queryFn: async () => (await api.get<Designation[]>('/designations')).data,
  })
  const { data: shifts } = useQuery({
    queryKey: ['shifts'],
    queryFn: async () => (await api.get<Shift[]>('/shifts')).data,
  })
  const { data: managers } = useQuery({
    queryKey: ['employees', 'managers'],
    queryFn: async () => (await api.get<PaginatedResult<Employee>>('/employees', { params: { limit: 200 } })).data.items,
  })

  // Keep the current selection visible even if it has since been deactivated.
  const activeOrCurrent = <T extends { id: string; isActive: boolean }>(rows: T[] | undefined, currentId: string | null) =>
    (rows ?? []).filter((row) => row.isActive || row.id === currentId)

  const mutation = useMutation({
    mutationFn: async (values: FormValues) => {
      const { data } = await api.patch<Employee>(`/employees/${employee.id}`, {
        firstName: values.firstName.trim(),
        lastName: orNull(values.lastName),
        displayName: orNull(values.displayName),
        departmentId: orNull(values.departmentId),
        designationId: orNull(values.designationId),
        shiftId: orNull(values.shiftId),
        employmentType: orNull(values.employmentType),
        reportingManagerId: orNull(values.reportingManagerId),
        workLocation: orNull(values.workLocation),
        exitDate: orNull(values.exitDate),
      })
      return data
    },
    onSuccess: (updated) => {
      queryClient.setQueryData(['employee', employee.id], updated)
      queryClient.invalidateQueries({ queryKey: ['employees'] })
      toast.success('Employee details updated')
      onClose()
    },
    onError: (error) => toastApiError(error, 'Could not update employee.'),
  })

  return (
    <Modal title={`Edit ${nameOf(employee)}`} subtitle={`Employee ID ${employee.employeeCode}`} onClose={onClose} widthClassName="max-w-2xl">
      <form
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        onSubmit={handleSubmit((values) => mutation.mutate(values))}
        noValidate
      >
        <Field label="First name *" error={errors.firstName?.message}>
          <input className={inputClass} {...register('firstName')} />
        </Field>
        <Field label="Last name">
          <input className={inputClass} {...register('lastName')} />
        </Field>
        <Field label="Display name" wide>
          <input className={inputClass} placeholder="Defaults to first + last name" {...register('displayName')} />
        </Field>
        <Field label="Department">
          <select className={inputClass} {...register('departmentId')}>
            <option value="">None</option>
            {activeOrCurrent(departments, employee.departmentId).map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Designation">
          <select className={inputClass} {...register('designationId')}>
            <option value="">None</option>
            {activeOrCurrent(designations, employee.designationId).map((designation) => (
              <option key={designation.id} value={designation.id}>
                {designation.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Shift">
          <select className={inputClass} {...register('shiftId')}>
            <option value="">None</option>
            {activeOrCurrent(shifts, employee.shiftId).map((shift) => (
              <option key={shift.id} value={shift.id}>
                {shift.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Employment type">
          <select className={inputClass} {...register('employmentType')}>
            <option value="">Not set</option>
            <option value="FULL_TIME">Full-time</option>
            <option value="PART_TIME">Part-time</option>
            <option value="CONTRACT">Contract</option>
            <option value="INTERN">Intern</option>
          </select>
        </Field>
        <Field label="Reporting manager">
          <select className={inputClass} {...register('reportingManagerId')}>
            <option value="">None</option>
            {(managers ?? [])
              .filter((manager) => manager.id !== employee.id)
              .map((manager) => (
                <option key={manager.id} value={manager.id}>
                  {nameOf(manager)} ({manager.employeeCode})
                </option>
              ))}
          </select>
        </Field>
        <Field label="Work location">
          <input className={inputClass} placeholder="e.g. Chennai office" {...register('workLocation')} />
        </Field>
        <Field label="Exit date">
          <input type="date" className={inputClass} {...register('exitDate')} />
        </Field>

        <div className="flex justify-end gap-2 border-t border-border-base pt-4 sm:col-span-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-semibold text-on-surface-variant hover:bg-surface-container-low"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={mutation.isPending || !isDirty}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary hover:bg-primary-container disabled:opacity-60"
          >
            {mutation.isPending && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
            {mutation.isPending ? 'Saving...' : 'Save changes'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default EditEmployeeModal
