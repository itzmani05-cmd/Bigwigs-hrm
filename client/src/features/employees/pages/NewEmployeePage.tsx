import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery } from '@tanstack/react-query'
import { format } from 'date-fns'
import { Briefcase, Check, Copy, Eye, EyeOff, Lock, RefreshCw, User } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { z } from 'zod'
import RequirePermission from '@/features/layout/components/RequirePermission'
import PageHeader from '@/shared/components/ui/PageHeader'
import { api, toastApiError } from '@/shared/api/client'
import type { Department, Designation, Employee, Shift } from '@/shared/types/api'
import { shiftLabel, shiftLengthMinutes, minutesOf, timeOf } from '@/features/companySetup/utils/shiftTime'
import { initialsOf } from '@/shared/utils/profileName'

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
  roleId: z.string().min(1, 'Select a role'),
})

interface AssignableRole {
  id: string
  name: string
  description: string | null
}

const DEFAULT_ROLE_NAME = 'Employee'

const EMPLOYMENT_TYPES = [
  { value: 'FULL_TIME', label: 'Full-time' },
  { value: 'PART_TIME', label: 'Part-time' },
  { value: 'CONTRACT', label: 'Contract' },
  { value: 'INTERN', label: 'Intern' },
]

type FormValues = z.infer<typeof schema>

const fieldClass =
  'h-12 w-full rounded-[14px] border border-border-base bg-header px-4 text-sm text-on-surface transition-colors placeholder:text-outline hover:border-outline focus:border-sidebar-accent focus:outline-none focus:ring-[3px] focus:ring-sidebar-active'

const Field = ({
  label,
  required,
  error,
  hint,
  className = '',
  children,
}: {
  label: string
  required?: boolean
  error?: string
  hint?: ReactNode
  className?: string
  children: ReactNode
}) => (
  <label className={`block ${className}`}>
    <span className="mb-1.5 block text-sm font-semibold text-on-surface">
      {label}
      {required && <span className="text-danger-text"> *</span>}
    </span>
    {children}
    {error ? (
      <span className="mt-1.5 block text-xs text-danger-text">{error}</span>
    ) : (
      hint && <span className="mt-1.5 block text-xs text-ink-muted">{hint}</span>
    )}
  </label>
)

const Section = ({ icon: Icon, title, subtitle, children }: { icon: typeof Lock; title: string; subtitle: string; children: ReactNode }) => (
  <section className="rounded-[20px] border border-border-soft bg-surface-container-lowest p-5 sm:p-6">
    <header className="mb-5 flex items-center gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-sidebar-active text-sidebar-accent">
        <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <div>
        <h2 className="text-base font-semibold leading-tight text-on-surface">{title}</h2>
        <p className="text-[13px] text-ink-muted">{subtitle}</p>
      </div>
    </header>
    {children}
  </section>
)

const generatePassword = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%'
  const bytes = new Uint32Array(14)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (n) => chars[n % chars.length]).join('')
}

/** 0–4: length and variety of characters. Only a hint for whoever sets the password. */
const passwordStrength = (value: string) => {
  if (!value) return 0
  let score = 0
  if (value.length >= 8) score += 1
  if (value.length >= 12) score += 1
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 1
  if (/\d/.test(value) && /[^A-Za-z0-9]/.test(value)) score += 1
  return Math.max(score, 1)
}
const STRENGTH = [
  { label: '', color: '' },
  { label: 'Weak', color: 'bg-danger text-danger-text' },
  { label: 'Fair', color: 'bg-warning text-warning-text' },
  { label: 'Good', color: 'bg-success text-success-text' },
  { label: 'Strong', color: 'bg-success text-success-text' },
]

const NewEmployeePageContent = () => {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [copied, setCopied] = useState(false)
  // Which button was pressed:"Create employee" opens the profile,"Save & add another" stays on a fresh form.
  const addAnother = useRef(false)
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { employmentType: 'FULL_TIME' } })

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
  const values = useWatch({ control })
  const roleId = values.roleId
  const selectedRole = roles?.find((role) => role.id === roleId)
  const selectedShift = shifts?.find((shift) => shift.id === values.shiftId)
  const selectedDepartment = departments?.find((department) => department.id === values.departmentId)
  const selectedDesignation = designations?.find((designation) => designation.id === values.designationId)

  useEffect(() => {
    const defaultRole = roles?.find((role) => role.name === DEFAULT_ROLE_NAME)
    if (defaultRole && !roleId) setValue('roleId', defaultRole.id)
  }, [roles, roleId, setValue])

  const mutation = useMutation({
    mutationFn: async (input: FormValues) => {
      const payload = {
        ...input,
        lastName: input.lastName || undefined,
        displayName: input.displayName || undefined,
        departmentId: input.departmentId || undefined,
        designationId: input.designationId || undefined,
        shiftId: input.shiftId || undefined,
        employmentType: input.employmentType || undefined,
      }
      const { data } = await api.post<Employee>('/employees', payload)
      return data
    },
    onSuccess: (employee) => {
      toast.success('Employee created')
      if (addAnother.current) {
        reset({ employmentType: 'FULL_TIME' })
        setShowPassword(false)
        return
      }
      navigate(`/employees/${employee.id}`, { replace: true })
    },
    onError: (error) => toastApiError(error, 'Could not create employee.'),
  })

  // Progress through the three sections, from what has been typed so far.
  const loginDone = /\S+@\S+\.\S+/.test(values.email ?? '') && (values.password?.length ?? 0) >= 8 && Boolean(roleId)
  const personalDone = Boolean(values.firstName?.trim()) && (values.employeeCode?.trim().length ?? 0) >= 2
  const jobDone = Boolean(values.joiningDate)
  const steps = [
    { label: 'Login & access', done: loginDone },
    { label: 'Personal', done: personalDone },
    { label: 'Job & schedule', done: jobDone },
  ]
  const remaining = steps.filter((step) => !step.done).length

  const strength = passwordStrength(values.password ?? '')
  const previewName =
    values.displayName?.trim() || [values.firstName, values.lastName].filter((part) => part?.trim()).join(' ') || 'New employee'
  const employmentLabel = EMPLOYMENT_TYPES.find((type) => type.value === values.employmentType)?.label

  const copyPassword = async () => {
    try {
      await navigator.clipboard.writeText(values.password ?? '')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      toast.error('Could not copy the password.')
    }
  }

  const submit = (another: boolean) => {
    addAnother.current = another
    void handleSubmit((input) => mutation.mutate(input))()
  }

  const busy = isSubmitting || mutation.isPending

  return (
    <div className="space-y-6">
      <PageHeader
        display
        eyebrow="People · New employee"
        title="Add employee"
        subtitle="Create their login, role and profile. They can sign in as soon as you save."
        actions={
          <ol className="flex flex-wrap items-center gap-2" aria-label="Progress">
            {steps.map((step, index) => (
              <li
                key={step.label}
                className={`flex h-10 items-center gap-2 rounded-full border py-1 pl-1.5 pr-4 text-sm font-semibold ${
                  step.done ? 'border-transparent bg-sidebar-active text-sidebar-accent' : 'border-border-base text-on-surface-variant'
                }`}
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs ${
                    step.done ? 'bg-accent text-on-accent' : 'bg-surface-container text-on-surface-variant'
                  }`}
                >
                  {step.done ? <Check size={14} strokeWidth={2.5} aria-label="Done" /> : index + 1}
                </span>
                {step.label}
              </li>
            ))}
          </ol>
        }
      />

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <form className="space-y-5" onSubmit={(event) => event.preventDefault()} noValidate>
          <Section icon={Lock} title="Login & access" subtitle="How they sign in and what they can see">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Work email" required error={errors.email?.message} hint="Used as their username">
                <input type="email" autoComplete="off" placeholder="name@company.com" className={fieldClass} {...register('email')} />
              </Field>

              <Field label="Password" required error={errors.password?.message}>
                <div className="flex gap-2">
                  <div className="relative min-w-0 flex-1">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      className={`${fieldClass} pr-11`}
                      {...register('password')}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-on-surface"
                      tabIndex={-1}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={18} strokeWidth={1.8} /> : <Eye size={18} strokeWidth={1.8} />}
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={copyPassword}
                    disabled={!values.password}
                    aria-label="Copy password"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-border-base text-on-surface transition-colors hover:bg-page disabled:opacity-40"
                  >
                    {copied ? <Check size={18} strokeWidth={2} /> : <Copy size={18} strokeWidth={1.8} />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setValue('password', generatePassword(), { shouldValidate: true })
                      setShowPassword(true)
                    }}
                    aria-label="Generate a password"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-border-base text-on-surface transition-colors hover:bg-page"
                  >
                    <RefreshCw size={18} strokeWidth={1.8} />
                  </button>
                </div>
                {values.password && (
                  <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
                    <span className="flex items-center gap-2">
                      <span className="flex gap-1" aria-hidden="true">
                        {[1, 2, 3, 4].map((bar) => (
                          <span
                            key={bar}
                            className={`h-1 w-5 rounded-full ${bar <= strength ? STRENGTH[strength].color.split(' ')[0] : 'bg-surface-container'}`}
                          />
                        ))}
                      </span>
                      <span className={`font-semibold ${STRENGTH[strength].color.split(' ')[1]}`}>{STRENGTH[strength].label}</span>
                    </span>
                    <span>Shown once. Share it before saving.</span>
                  </span>
                )}
              </Field>
            </div>

            <fieldset className="mt-5">
              <legend className="mb-1.5 text-sm font-semibold text-on-surface">
                Role<span className="text-danger-text"> *</span>
              </legend>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-4">
                {roles?.map((role) => {
                  const checked = roleId === role.id
                  return (
                    <label
                      key={role.id}
                      className={`relative flex cursor-pointer flex-col gap-1 rounded-[14px] border p-4 transition-colors focus-within:ring-[3px] focus-within:ring-sidebar-active ${
                        checked ? 'border-sidebar-accent bg-sidebar-active/60' : 'border-border-base hover:border-outline'
                      }`}
                    >
                      <input type="radio" value={role.id} className="peer sr-only" {...register('roleId')} />
                      <span className="pr-6 text-sm font-semibold text-on-surface">{role.name}</span>
                      <span className="text-xs leading-snug text-ink-muted">{role.description ?? 'Decides what this person can see and do.'}</span>
                      <span
                        aria-hidden="true"
                        className={`absolute right-3.5 top-4 flex h-5 w-5 items-center justify-center rounded-full border ${
                          checked ? 'border-sidebar-accent' : 'border-border-base'
                        }`}
                      >
                        {checked && <span className="h-2.5 w-2.5 rounded-full bg-sidebar-accent" />}
                      </span>
                    </label>
                  )
                })}
              </div>
              {errors.roleId && <span className="mt-1.5 block text-xs text-danger-text">{errors.roleId.message}</span>}
            </fieldset>
          </Section>

          <Section icon={User} title="Personal details" subtitle="How their name appears across the app">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              <Field label="First name" required error={errors.firstName?.message}>
                <input className={fieldClass} {...register('firstName')} />
              </Field>
              <Field label="Last name">
                <input className={fieldClass} {...register('lastName')} />
              </Field>
              <Field label="Display name" hint="Leave blank to use their full name.">
                <input className={fieldClass} placeholder={values.firstName || undefined} {...register('displayName')} />
              </Field>
              <Field label="Employee code" required error={errors.employeeCode?.message} className="sm:max-w-xs">
                <input className={fieldClass} placeholder="EMP-101" {...register('employeeCode')} />
              </Field>
            </div>
          </Section>

          <Section icon={Briefcase} title="Job & schedule" subtitle="Where they work and when">
            <fieldset>
              <legend className="mb-1.5 text-sm font-semibold text-on-surface">Employment type</legend>
              <div className="inline-flex flex-wrap gap-1 rounded-[14px] bg-page p-1">
                {EMPLOYMENT_TYPES.map((type) => {
                  const checked = values.employmentType === type.value
                  return (
                    <label
                      key={type.value}
                      className={`flex h-10 cursor-pointer items-center rounded-[10px] px-4 text-sm font-semibold transition-colors focus-within:ring-[3px] focus-within:ring-sidebar-active ${
                        checked
                          ? 'bg-surface-container-lowest text-on-surface shadow-[0_1px_2px_rgba(20,22,26,0.06)]'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      <input type="radio" value={type.value} className="sr-only" {...register('employmentType')} />
                      {type.label}
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <Field label="Department">
                <select className={fieldClass} {...register('departmentId')}>
                  <option value="">Select</option>
                  {departments?.map((department) => (
                    <option key={department.id} value={department.id}>
                      {department.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Designation">
                <select className={fieldClass} {...register('designationId')}>
                  <option value="">Select</option>
                  {designations?.map((designation) => (
                    <option key={designation.id} value={designation.id}>
                      {designation.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Joining date" required error={errors.joiningDate?.message}>
                <input type="date" className={fieldClass} {...register('joiningDate')} />
              </Field>
              <Field label="Shift" className="sm:max-w-sm">
                <select className={fieldClass} {...register('shiftId')}>
                  <option value="">Select</option>
                  {shifts?.map((shift) => (
                    <option key={shift.id} value={shift.id}>
                      {shiftLabel(shift)}
                    </option>
                  ))}
                </select>
                {selectedShift && (
                  <span className="mt-2.5 flex items-center gap-3" aria-hidden="true">
                    <span className="h-1 flex-1 rounded-full bg-surface-container">
                      <span
                        className="block h-full rounded-full bg-sidebar-accent"
                        style={{
                          marginLeft: `${(minutesOf(timeOf(selectedShift.startTime)) / 1440) * 100}%`,
                          width: `${Math.max((Math.min(shiftLengthMinutes(selectedShift), 1440 - minutesOf(timeOf(selectedShift.startTime))) / 1440) * 100, 3)}%`,
                        }}
                      />
                    </span>
                    <span className="whitespace-nowrap text-xs text-ink-muted">{Math.round(shiftLengthMinutes(selectedShift) / 60)}h</span>
                  </span>
                )}
              </Field>
            </div>
          </Section>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[20px] bg-page px-5 py-3.5">
            <span className="text-sm text-ink-muted" role="status">
              {remaining === 0 ? 'All required fields done' : `${remaining} ${remaining === 1 ? 'section needs' : 'sections need'} attention`}
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link to="/employees" className="flex h-11 items-center rounded-full px-4 text-sm font-semibold text-on-surface hover:bg-surface-container">
                Cancel
              </Link>
              <button
                type="button"
                disabled={busy}
                onClick={() => submit(true)}
                className="h-11 rounded-full border border-border-base bg-header px-5 text-sm font-semibold text-on-surface transition-colors hover:bg-surface-container-low disabled:opacity-50"
              >
                Save &amp; add another
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => submit(false)}
                className="h-11 rounded-full bg-accent px-6 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-sidebar-active disabled:opacity-50"
              >
                {mutation.isPending ? 'Creating…' : 'Create employee'}
              </button>
            </div>
          </div>
        </form>

        <aside className="space-y-4 xl:sticky xl:top-24" aria-label="Employee preview">
          <div className="rounded-[20px] bg-sidebar-active p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted">Preview · Employee card</p>
            <div className="mt-4 flex items-center gap-4">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-accent text-xl font-semibold text-on-accent">
                {initialsOf(previewName)}
              </span>
              <div className="min-w-0">
                <p className="text-lg font-semibold leading-tight text-on-surface">{previewName}</p>
                <p className="mt-1 text-sm text-ink-muted">
                  {[selectedDesignation?.name, selectedDepartment?.name].filter(Boolean).join(' · ') || 'Designation · Department'}
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {values.employeeCode && <span className="rounded-full bg-surface-container-lowest px-2.5 py-1 text-xs font-semibold text-on-surface">{values.employeeCode}</span>}
              {employmentLabel && <span className="rounded-full bg-surface-container-lowest px-2.5 py-1 text-xs font-semibold text-on-surface">{employmentLabel}</span>}
              {selectedRole && <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-on-accent">{selectedRole.name}</span>}
            </div>
            <dl className="mt-4 divide-y divide-border-soft rounded-[14px] bg-surface-container-lowest px-4 text-sm">
              <div className="flex items-center justify-between gap-3 py-3">
                <dt className="text-ink-muted">Login</dt>
                <dd className="min-w-0 truncate font-medium text-on-surface">{values.email || '—'}</dd>
              </div>
              <div className="flex items-center justify-between gap-3 py-3">
                <dt className="text-ink-muted">Joins</dt>
                <dd className="font-medium text-on-surface">{values.joiningDate ? format(new Date(values.joiningDate), 'EEE, dd MMM yyyy') : '—'}</dd>
              </div>
              <div className="flex items-center justify-between gap-3 py-3">
                <dt className="text-ink-muted">Shift</dt>
                <dd className="min-w-0 truncate font-medium text-on-surface">
                  {selectedShift ? `${selectedShift.name} · ${timeOf(selectedShift.startTime)}–${timeOf(selectedShift.endTime)}` : '—'}
                </dd>
              </div>
            </dl>
          </div>
          {selectedRole?.description && (
            <div className="rounded-[20px] border border-border-soft bg-surface-container-lowest p-5">
              <p className="text-sm font-semibold text-on-surface">{selectedRole.name} access</p>
              <p className="mt-1.5 text-[13px] leading-snug text-ink-muted">{selectedRole.description}</p>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}

const NewEmployeePage = () => (
  <RequirePermission permission="employees:create">
    <NewEmployeePageContent />
  </RequirePermission>
)

export default NewEmployeePage
