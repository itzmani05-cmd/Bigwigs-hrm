import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery } from '@tanstack/react-query'
import { ChevronRight, Eye, EyeOff, RefreshCw } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { z } from 'zod'
import RequirePermission from '../../components/layout/RequirePermission'
import { Card } from '../../components/ui/Card'
import PageHeader from '../../components/ui/PageHeader'
import { api, toastApiError } from '../../lib/api'
import type { Department, Designation, Employee, PaginatedResult, Shift } from '../../types/api'

const schema = z.object({
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
  password: z.string().min(8, 'Must be at least 8 characters long.'),
  employeeCode: z.string().min(2, 'Employee code is required'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().optional(),
  displayName: z.string().optional(),
  departmentId: z.string().optional(),
  designationId: z.string().optional(),
  shiftId: z.string().optional(),
  employmentType: z.string().optional(),
  joiningDate: z.string().min(1, 'Joining date is required'),
  reportingManagerId: z.string().optional(),
  workLocation: z.string().optional(),
  roleId: z.string().min(1, 'Select a role'),
})

interface AssignableRole {
  id: string
  name: string
  description: string | null
}

const DEFAULT_ROLE_NAME = 'Employee'

type FormValues = z.infer<typeof schema>

const inputClass =
  'w-full rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const Field = ({
  label,
  required,
  error,
  children,
}: {
  label: string
  required?: boolean
  error?: string
  children: React.ReactNode
}) => (
  <label className="block">
    <span className="mb-1 block text-sm font-semibold text-on-surface">
      {label}
      {required && <span className="text-danger-text"> *</span>}
    </span>
    {children}
    {error && <span className="mt-1 block text-xs text-danger-text">{error}</span>}
  </label>
)

const generatePassword = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%'
  const bytes = new Uint32Array(14)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (n) => chars[n % chars.length]).join('')
}

const NewEmployeePageContent = () => {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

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
  // Only the roles this user is allowed to grant (HR: Employee / Team Leader /
  // Project Manager; Admin: also HR, Admin, etc.).
  const { data: roles } = useQuery({
    queryKey: ['employees', 'assignable-roles'],
    queryFn: async () => (await api.get<AssignableRole[]>('/employees/assignable-roles')).data,
  })
  const roleId = useWatch({ control, name: 'roleId' })
  const passwordValue = useWatch({ control, name: 'password' })
  const selectedRole = roles?.find((role) => role.id === roleId)

  useEffect(() => {
    const defaultRole = roles?.find((role) => role.name === DEFAULT_ROLE_NAME)
    if (defaultRole && !roleId) setValue('roleId', defaultRole.id)
  }, [roles, roleId, setValue])

  const { data: managers } = useQuery({
    queryKey: ['employees', 'managers'],
    queryFn: async () =>
      (await api.get<PaginatedResult<Employee>>('/employees', { params: { limit: 200 } })).data.items,
  })

  const mutation = useMutation({
    mutationFn: async (values: FormValues) => {
      const payload = {
        ...values,
        lastName: values.lastName || undefined,
        displayName: values.displayName || undefined,
        departmentId: values.departmentId || undefined,
        designationId: values.designationId || undefined,
        shiftId: values.shiftId || undefined,
        employmentType: values.employmentType || undefined,
        reportingManagerId: values.reportingManagerId || undefined,
        workLocation: values.workLocation || undefined,
      }
      const { data } = await api.post<Employee>('/employees', payload)
      return data
    },
    onSuccess: (employee) => {
      toast.success('Employee created')
      navigate(`/employees/${employee.id}`, { replace: true })
    },
    onError: (error) => toastApiError(error, 'Could not create employee.'),
  })

  const employeeName = (employee: Employee) =>
    employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

  return (
    <div className="space-y-6">
      <PageHeader
        title="Add Employee"
        subtitle="Create a login (email & password), role and profile for a new employee."
        breadcrumb={
          <nav className="flex items-center gap-1.5 text-caption text-on-surface-variant">
            <Link to="/employees" className="hover:text-primary">
              People
            </Link>
            <ChevronRight size={12} />
            <span>Add Employee</span>
          </nav>
        }
      />

      <Card>
        <form
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          onSubmit={handleSubmit((values) => mutation.mutate(values))}
          noValidate
        >
          <Field label="Work Email" required error={errors.email?.message}>
            <input type="email" className={inputClass} {...register('email')} />
          </Field>

          <Field label="Password" required error={errors.password?.message}>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className={`${inputClass} pr-9`}
                  {...register('password')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant"
                  tabIndex={-1}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setValue('password', generatePassword(), { shouldValidate: true })
                  setShowPassword(true)
                }}
                className="flex items-center gap-1.5 rounded-lg border border-border-base px-3 text-sm font-semibold text-on-surface hover:bg-surface-container-low"
              >
                <RefreshCw size={14} />
              </button>
            </div>
            {passwordValue && (
              <span className="mt-1 block text-xs text-on-surface-variant">
                Share this password with the employee - It won&apos;t be shown again after saving.
              </span>
            )}
          </Field>

          <Field label="Employee Code" required error={errors.employeeCode?.message}>
            <input className={inputClass} {...register('employeeCode')} />
          </Field>

          <Field label="Joining Date" required error={errors.joiningDate?.message}>
            <input type="date" className={inputClass} {...register('joiningDate')} />
          </Field>

          <Field label="First Name" required error={errors.firstName?.message}>
            <input className={inputClass} {...register('firstName')} />
          </Field>

          <Field label="Last Name">
            <input className={inputClass} {...register('lastName')} />
          </Field>

          <Field label="Display Name">
            <input className={inputClass} {...register('displayName')} />
          </Field>

          <Field label="Work Location">
            <input className={inputClass} {...register('workLocation')} />
          </Field>

          <Field label="Employment Type">
            <select className={inputClass} {...register('employmentType')}>
              <option value="">Select</option>
              <option value="FULL_TIME">Full-time</option>
              <option value="PART_TIME">Part-time</option>
              <option value="CONTRACT">Contract</option>
              <option value="INTERN">Intern</option>
            </select>
          </Field>

          <Field label="Department">
            <select className={inputClass} {...register('departmentId')}>
              <option value="">Select</option>
              {departments?.map((department) => (
                <option key={department.id} value={department.id}>
                  {department.name}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Role" required error={errors.roleId?.message}>
            <select className={inputClass} {...register('roleId')}>
              <option value="">Select</option>
              {roles?.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.name}
                </option>
              ))}
            </select>
            <span className="mt-1 block text-xs text-on-surface-variant">
              {selectedRole?.description ?? 'Decides what this person can see and do after logging in.'}
            </span>
          </Field>

          <Field label="Designation">
            <select className={inputClass} {...register('designationId')}>
              <option value="">Select</option>
              {designations?.map((designation) => (
                <option key={designation.id} value={designation.id}>
                  {designation.name}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Shift">
            <select className={inputClass} {...register('shiftId')}>
              <option value="">Select</option>
              {shifts?.map((shift) => (
                <option key={shift.id} value={shift.id}>
                  {shift.name}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Reporting Manager">
            <select className={inputClass} {...register('reportingManagerId')}>
              <option value="">Select</option>
              {managers?.map((manager) => (
                <option key={manager.id} value={manager.id}>
                  {employeeName(manager)}
                </option>
              ))}
            </select>
          </Field>

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={isSubmitting || mutation.isPending}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:opacity-60"
            >
              {mutation.isPending ? 'Creating...' : 'Create Employee'}
            </button>
          </div>
        </form>
      </Card>
    </div>
  )
}

const NewEmployeePage = () => (
  <RequirePermission permission="employees:create">
    <NewEmployeePageContent />
  </RequirePermission>
)

export default NewEmployeePage
