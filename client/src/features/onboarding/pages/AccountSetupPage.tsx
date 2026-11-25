import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ArrowLeft, ArrowRight, Check, Headphones, Landmark, Lock, ShieldCheck } from 'lucide-react'
import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { Navigate, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { z } from 'zod'
import logo from '@/assets/logo.webp'
import { inputClass } from '@/shared/components/ui/formStyles'
import { ME_QUERY_KEY, useAuth } from '@/shared/context/AuthContext'
import { api, toastApiError } from '@/shared/api/client'
import { fetchEmployeeBankDetails, IFSC_PATTERN, requestBankDetailsChange } from '@/features/employees/api/bankDetails'
import type { CurrentUserProfile, EmergencyContact, EmployeeDocument } from '@/shared/types/api'
import { GrowBar } from '@/shared/components/anim/GrowBar'
import SuccessCheck from '@/shared/components/anim/SuccessCheck'
import PolicyStep, { usePolicyProgress } from './PolicyStep'
import { useReducedMotion } from '@/shared/hooks/useReducedMotion'

const DocumentsSection = lazy(() => import('@/features/employees/components/DocumentsSection'))

interface PersonalInfo {
  dateOfBirth: string | null
  gender: string | null
  bloodGroup: string | null
  personalEmail: string | null
  phone: string | null
  panNumber: string | null
  addressLine1: string | null
  city: string | null
  state: string | null
  postalCode: string | null
  permanentAddress: string | null
}

const STATES = [
  'Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chandigarh', 'Chhattisgarh',
  'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu and Kashmir',
  'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Lakshadweep', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya',
  'Mizoram', 'Nagaland', 'Odisha', 'Puducherry', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
]
const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
const RELATIONSHIPS = ['Father', 'Mother', 'Spouse', 'Sibling', 'Friend', 'Other']
const GENDERS = ['Male', 'Female', 'Other'] as const

const digits = (value: string) => value.replace(/\D/g, '')
/** "+91 98765 43210" and "98765 43210" both come back as the ten digits. */
const mobileDigits = (value: string | null | undefined) => digits(value ?? '').slice(-10)

const personalSchema = z
  .object({
    dateOfBirth: z.string().min(1, 'Date of birth is required'),
    gender: z.enum(GENDERS, { message: 'Choose a gender' }),
    bloodGroup: z.string().optional(),
    phone: z.string().refine((value) => digits(value).length === 10, 'Enter a 10-digit mobile number'),
    personalEmail: z.string().trim().email('Enter a valid email').or(z.literal('')),
    addressLine1: z.string().trim().min(1, 'Address is required'),
    city: z.string().trim().min(1, 'City is required'),
    state: z.string().min(1, 'State is required'),
    postalCode: z.string().regex(/^\d{6}$/, 'Enter a 6-digit PIN code'),
    sameAddress: z.boolean(),
    permanentAddress: z.string().trim().optional(),
    ecName: z.string().trim().min(1, 'Name is required'),
    ecRelationship: z.string().min(1, 'Relationship is required'),
    ecPhone: z.string().refine((value) => digits(value).length >= 7, 'Enter a valid phone number'),
  })
  .refine((values) => values.sameAddress || Boolean(values.permanentAddress), {
    message: 'Enter the permanent address',
    path: ['permanentAddress'],
  })
type PersonalForm = z.infer<typeof personalSchema>

const bankSchema = z
  .object({
    accountHolderName: z.string().trim().min(1, 'Account holder name is required'),
    bankName: z.string().trim().min(1, 'Bank name is required'),
    branchName: z.string().trim().optional(),
    accountNumber: z.string().transform((value) => value.replace(/[\s-]/g, '')).pipe(z.string().regex(/^\d{9,18}$/, 'Account number must be 9 to 18 digits')),
    confirmAccountNumber: z.string().transform((value) => value.replace(/[\s-]/g, '')),
    ifsc: z.string().transform((value) => value.replace(/\s/g, '').toUpperCase()).pipe(z.string().regex(IFSC_PATTERN, 'IFSC must look like HDFC0001234')),
    accountType: z.enum(['SAVINGS', 'CURRENT']),
    panNumber: z.string().transform((value) => value.replace(/\s/g, '').toUpperCase()).pipe(z.string().regex(/^[A-Z]{5}\d{4}[A-Z]$/, 'PAN must look like ABCDE1234F')),
  })
  .refine((values) => values.accountNumber === values.confirmAccountNumber, {
    message: 'Account numbers do not match',
    path: ['confirmAccountNumber'],
  })
type BankFormInput = z.input<typeof bankSchema>
type BankFormValues = z.output<typeof bankSchema>

const Field = ({ label, required, error, className = '', children }: { label: string; required?: boolean; error?: string; className?: string; children: ReactNode }) => (
  <label className={`block ${className}`}>
    <span className="mb-1.5 block text-[13px] font-semibold text-on-surface">
      {label} {required && <span className="text-danger-text">*</span>}
    </span>
    {children}
    {error && (
      <span role="alert" className="mt-1 block text-xs text-danger-text">
        {error}
      </span>
    )}
  </label>
)

const SectionTitle = ({ children }: { children: ReactNode }) => <h3 className="mb-3 text-[13px] font-semibold text-on-surface-variant">{children}</h3>

const primaryButton =
  'inline-flex h-11 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-on-accent transition hover:bg-accent-hover disabled:opacity-60'
const ghostButton =
  'inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold text-on-surface-variant transition hover:bg-page disabled:opacity-60'

const PersonalStep = ({ employeeId, onDone }: { employeeId: string; onDone: () => void }) => {
  const queryClient = useQueryClient()
  const { profile } = useAuth()
  const loaded = useRef(false)

  const info = useQuery({
    queryKey: ['personal-info', employeeId],
    queryFn: async () => (await api.get<PersonalInfo | null>(`/employees/${employeeId}/personal-info`)).data,
  })
  const contacts = useQuery({
    queryKey: ['emergency-contacts', employeeId],
    queryFn: async () => (await api.get<EmergencyContact[]>(`/employees/${employeeId}/emergency-contacts`)).data,
  })

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<PersonalForm>({
    resolver: zodResolver(personalSchema),
    defaultValues: { gender: undefined, sameAddress: true, state: '', ecRelationship: '' },
  })

  // Pre-fill whatever was saved earlier (once; never overwrite what is being typed).
  useEffect(() => {
    if (loaded.current || info.isLoading || contacts.isLoading) return
    loaded.current = true
    const saved = info.data
    const contact = contacts.data?.find((item) => item.isPrimary) ?? contacts.data?.[0]
    reset({
      dateOfBirth: saved?.dateOfBirth?.slice(0, 10) ?? '',
      gender: GENDERS.find((gender) => gender === saved?.gender),
      bloodGroup: saved?.bloodGroup ?? '',
      phone: mobileDigits(saved?.phone),
      personalEmail: saved?.personalEmail ?? '',
      addressLine1: saved?.addressLine1 ?? '',
      city: saved?.city ?? '',
      state: saved?.state ?? '',
      postalCode: saved?.postalCode ?? '',
      sameAddress: !saved?.permanentAddress,
      permanentAddress: saved?.permanentAddress ?? '',
      ecName: contact?.name ?? '',
      ecRelationship: contact?.relationship ?? '',
      ecPhone: contact?.phone ?? '',
    })
  }, [info.isLoading, info.data, contacts.isLoading, contacts.data, reset])

  const save = useMutation({
    mutationFn: async (values: PersonalForm) => {
      await api.put(`/employees/${employeeId}/personal-info`, {
        dateOfBirth: values.dateOfBirth,
        gender: values.gender,
        bloodGroup: values.bloodGroup || undefined,
        phone: `+91 ${digits(values.phone)}`,
        personalEmail: values.personalEmail || undefined,
        addressLine1: values.addressLine1,
        city: values.city,
        state: values.state,
        postalCode: values.postalCode,
        country: 'India',
        permanentAddress: values.sameAddress ? '' : values.permanentAddress,
      })
      const existing = contacts.data?.find((item) => item.isPrimary) ?? contacts.data?.[0]
      const contact = { name: values.ecName, relationship: values.ecRelationship, phone: values.ecPhone, isPrimary: true }
      if (existing) await api.patch(`/employees/${employeeId}/emergency-contacts/${existing.id}`, contact)
      else await api.post(`/employees/${employeeId}/emergency-contacts`, contact)
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['personal-info', employeeId] }),
        queryClient.invalidateQueries({ queryKey: ['emergency-contacts', employeeId] }),
      ])
      onDone()
    },
    onError: (error) => toastApiError(error, 'Could not save your details.'),
  })

  const gender = watch('gender')
  const sameAddress = watch('sameAddress')

  return (
    <form onSubmit={handleSubmit((values) => save.mutate(values))} noValidate>
      <SectionTitle>About you</SectionTitle>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Full name" required>
          <input className={inputClass} value={profile?.displayName ?? ''} readOnly aria-readonly="true" />
        </Field>
        <Field label="Date of birth" required error={errors.dateOfBirth?.message}>
          <input type="date" className={inputClass} {...register('dateOfBirth')} />
        </Field>
        <Field label="Gender" required error={errors.gender?.message}>
          <div className="flex gap-1 rounded-control bg-page p-1" role="radiogroup" aria-label="Gender">
            {GENDERS.map((option) => (
              <label
                key={option}
                className={`flex-1 cursor-pointer rounded-[8px] py-2 text-center text-sm font-medium transition ${
                  gender === option ? 'bg-surface-container-lowest text-on-surface shadow-sm' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <input type="radio" value={option} className="sr-only" {...register('gender')} />
                {option}
              </label>
            ))}
          </div>
        </Field>
        <Field label="Blood group">
          <select className={inputClass} {...register('bloodGroup')}>
            <option value="">Select</option>
            {BLOOD_GROUPS.map((group) => (
              <option key={group}>{group}</option>
            ))}
          </select>
        </Field>
        <Field label="Mobile number" required error={errors.phone?.message}>
          <div className="flex">
            <span className="flex items-center rounded-l-control border border-r-0 border-border-base bg-page px-3 text-sm text-on-surface-variant">+91</span>
            <input type="tel" inputMode="numeric" autoComplete="tel-national" className={`${inputClass} rounded-l-none`} placeholder="98765 43210" {...register('phone')} />
          </div>
        </Field>
        <Field label="Personal email" error={errors.personalEmail?.message}>
          <input type="email" autoComplete="email" className={inputClass} {...register('personalEmail')} />
        </Field>
      </div>

      <hr className="my-6 border-border-base" />
      <SectionTitle>Current address</SectionTitle>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
        <Field label="Address" required error={errors.addressLine1?.message} className="sm:col-span-6">
          <input className={inputClass} autoComplete="street-address" {...register('addressLine1')} />
        </Field>
        <Field label="City" required error={errors.city?.message} className="sm:col-span-3">
          <input className={inputClass} autoComplete="address-level2" {...register('city')} />
        </Field>
        <Field label="State" required error={errors.state?.message} className="sm:col-span-2">
          <select className={inputClass} {...register('state')}>
            <option value="">Select</option>
            {STATES.map((state) => (
              <option key={state}>{state}</option>
            ))}
          </select>
        </Field>
        <Field label="PIN code" required error={errors.postalCode?.message} className="sm:col-span-1">
          <input inputMode="numeric" maxLength={6} autoComplete="postal-code" className={inputClass} {...register('postalCode')} />
        </Field>
      </div>
      <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm text-on-surface-variant">
        <input type="checkbox" className="h-4 w-4 accent-accent" {...register('sameAddress', { onChange: (event) => event.target.checked && setValue('permanentAddress', '') })} />
        Permanent address is the same
      </label>
      {!sameAddress && (
        <Field label="Permanent address" required error={errors.permanentAddress?.message} className="mt-3">
          <textarea rows={2} className={inputClass} {...register('permanentAddress')} />
        </Field>
      )}

      <hr className="my-6 border-border-base" />
      <SectionTitle>Emergency contact</SectionTitle>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Field label="Name" required error={errors.ecName?.message}>
          <input className={inputClass} {...register('ecName')} />
        </Field>
        <Field label="Relationship" required error={errors.ecRelationship?.message}>
          <select className={inputClass} {...register('ecRelationship')}>
            <option value="">Select</option>
            {RELATIONSHIPS.map((relationship) => (
              <option key={relationship}>{relationship}</option>
            ))}
          </select>
        </Field>
        <Field label="Phone" required error={errors.ecPhone?.message}>
          <input type="tel" className={inputClass} {...register('ecPhone')} />
        </Field>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-border-base pt-5">
        <p className="text-xs text-on-surface-variant">Your progress is saved when you continue.</p>
        <button type="submit" disabled={save.isPending} className={primaryButton}>
          {save.isPending ? 'Saving…' : 'Save and continue'} <ArrowRight size={16} />
        </button>
      </div>
    </form>
  )
}

const BankStep = ({ employeeId, onBack, onDone }: { employeeId: string; onBack: () => void; onDone: () => void }) => {
  const queryClient = useQueryClient()
  const { profile } = useAuth()

  const bank = useQuery({ queryKey: ['bank-details', employeeId], queryFn: () => fetchEmployeeBankDetails(employeeId) })
  const info = useQuery({
    queryKey: ['personal-info', employeeId],
    queryFn: async () => (await api.get<PersonalInfo | null>(`/employees/${employeeId}/personal-info`)).data,
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BankFormInput, unknown, BankFormValues>({
    resolver: zodResolver(bankSchema),
    defaultValues: { accountHolderName: profile?.displayName ?? '', accountType: 'SAVINGS', panNumber: info.data?.panNumber ?? '' },
  })

  const submit = useMutation({
    mutationFn: async (values: BankFormValues) => {
      await requestBankDetailsChange(employeeId, {
        accountHolderName: values.accountHolderName,
        bankName: values.bankName,
        branchName: values.branchName || undefined,
        accountNumber: values.accountNumber,
        ifsc: values.ifsc,
        accountType: values.accountType,
      })
      await api.put(`/employees/${employeeId}/personal-info`, { panNumber: values.panNumber })
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['bank-details', employeeId] }),
        queryClient.invalidateQueries({ queryKey: ['personal-info', employeeId] }),
      ])
      onDone()
    },
    onError: (error) => toastApiError(error, 'Could not save your bank details.'),
  })

  const saved = bank.data?.pending ?? bank.data?.current
  if (bank.isLoading) return <p className="py-10 text-center text-sm text-on-surface-variant">Loading…</p>

  if (saved) {
    return (
      <div>
        <div className="flex items-start gap-3 rounded-surface border border-border-base bg-page/60 p-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-primary/10 text-primary">
            <Landmark size={18} />
          </span>
          <div className="text-sm">
            <p className="font-semibold text-on-surface">{saved.bankName}</p>
            <p className="text-on-surface-variant">
              {saved.accountHolderName} · {saved.accountNumberMasked} · {saved.ifsc}
            </p>
            <p className="mt-1 text-xs text-on-surface-variant">
              {bank.data?.pending ? 'Sent to HR for approval. You can carry on in the meantime.' : 'Approved by HR.'}
            </p>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-border-base pt-5">
          <button type="button" onClick={onBack} className={ghostButton}>
            <ArrowLeft size={16} /> Back
          </button>
          <button type="button" onClick={onDone} className={primaryButton}>
            Continue <ArrowRight size={16} />
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit((values) => submit.mutate(values))} noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Account holder name" required error={errors.accountHolderName?.message}>
          <input className={inputClass} {...register('accountHolderName')} />
        </Field>
        <Field label="Bank name" required error={errors.bankName?.message}>
          <input className={inputClass} {...register('bankName')} />
        </Field>
        <Field label="Branch" error={errors.branchName?.message}>
          <input className={inputClass} {...register('branchName')} />
        </Field>
        <Field label="Account type" required>
          <select className={inputClass} {...register('accountType')}>
            <option value="SAVINGS">Savings</option>
            <option value="CURRENT">Current</option>
          </select>
        </Field>
        <Field label="Account number" required error={errors.accountNumber?.message}>
          <input inputMode="numeric" autoComplete="off" className={inputClass} {...register('accountNumber')} />
        </Field>
        <Field label="Confirm account number" required error={errors.confirmAccountNumber?.message}>
          <input inputMode="numeric" autoComplete="off" className={inputClass} {...register('confirmAccountNumber')} />
        </Field>
        <Field label="IFSC code" required error={errors.ifsc?.message}>
          <input className={`${inputClass} uppercase`} placeholder="HDFC0001234" {...register('ifsc')} />
        </Field>
        <Field label="PAN" required error={errors.panNumber?.message}>
          <input className={`${inputClass} uppercase`} maxLength={10} placeholder="ABCDE1234F" {...register('panNumber')} />
        </Field>
      </div>
      <p className="mt-3 text-xs text-on-surface-variant">HR reviews bank details before payroll uses them. You don&apos;t have to wait for that to continue.</p>
      <div className="mt-6 flex items-center justify-between gap-3 border-t border-border-base pt-5">
        <button type="button" onClick={onBack} className={ghostButton}>
          <ArrowLeft size={16} /> Back
        </button>
        <button type="submit" disabled={submit.isPending} className={primaryButton}>
          {submit.isPending ? 'Saving…' : 'Save and continue'} <ArrowRight size={16} />
        </button>
      </div>
    </form>
  )
}

const StepBadge = ({ kind }: { kind: 'required' | 'optional' | 'locked' }) => (
  <span
    className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
      kind === 'required' ? 'bg-danger/10 text-danger-text' : 'bg-on-surface-variant/10 text-on-surface-variant'
    }`}
  >
    {kind}
  </span>
)

type Step = 1 | 2 | 3 | 4

const AccountSetupPage = () => {
  const { profile, logout } = useAuth()
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const employeeId = profile?.employeeId ?? ''
  const [chosen, setChosen] = useState<Step | null>(null)
  // Set once the server has accepted the setup: the success moment plays, then the app opens.
  const [finished, setFinished] = useState<CurrentUserProfile | null>(null)
  const reducedMotion = useReducedMotion()

  const info = useQuery({
    queryKey: ['personal-info', employeeId],
    queryFn: async () => (await api.get<PersonalInfo | null>(`/employees/${employeeId}/personal-info`)).data,
    enabled: Boolean(employeeId),
  })
  const contacts = useQuery({
    queryKey: ['emergency-contacts', employeeId],
    queryFn: async () => (await api.get<EmergencyContact[]>(`/employees/${employeeId}/emergency-contacts`)).data,
    enabled: Boolean(employeeId),
  })
  const bank = useQuery({
    queryKey: ['bank-details', employeeId],
    queryFn: () => fetchEmployeeBankDetails(employeeId),
    enabled: Boolean(employeeId),
  })
  const documents = useQuery({
    queryKey: ['documents', employeeId],
    queryFn: async () => (await api.get<EmployeeDocument[]>(`/employees/${employeeId}/documents`)).data,
    enabled: Boolean(employeeId),
  })

  const policyProgress = usePolicyProgress(Boolean(employeeId))

  const complete = useMutation({
    mutationFn: async () => (await api.post<CurrentUserProfile>('/auth/me/complete-setup')).data,
    onSuccess: (next) => setFinished(next),
    onError: (error) => toastApiError(error, 'Could not finish the setup.'),
  })

  // Let the check-circle moment (about 1.1s) play before handing over to the dashboard.
  useEffect(() => {
    if (!finished) return
    const timer = window.setTimeout(() => {
      queryClient.setQueryData(ME_QUERY_KEY, finished)
      navigate('/dashboard', { replace: true })
    }, reducedMotion ? 400 : 1500)
    return () => window.clearTimeout(timer)
  }, [finished, navigate, queryClient, reducedMotion])

  if (finished) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-page p-6">
        <SuccessCheck title="You're all set" subtitle="Opening your workspace…" />
      </div>
    )
  }
  if (profile && !profile.setupRequired) return <Navigate to="/dashboard" replace />
  if (!profile) return null

  const saved = info.data
  const personalDone = Boolean(
    saved?.dateOfBirth && saved.gender && saved.phone && saved.addressLine1 && saved.city && saved.state && saved.postalCode && (contacts.data?.length ?? 0) > 0,
  )
  const bankDone = Boolean(bank.data?.current || bank.data?.pending)
  const documentsDone = (documents.data?.length ?? 0) > 0
  const policiesDone = policyProgress.done
  const loading = info.isLoading || contacts.isLoading || bank.isLoading || policyProgress.isLoading

  const current: Step = chosen ?? (personalDone ? (bankDone ? (policiesDone ? 4 : 3) : 2) : 1)
  const percent = Math.round(([personalDone, bankDone, policiesDone, documentsDone].filter(Boolean).length / 4) * 100)
  const canOpen = personalDone && bankDone && policiesDone
  const initials = (profile.displayName ?? profile.user.email).split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()

  const steps: { id: Step; title: string; hint: string; kind: 'required' | 'optional'; done: boolean; reachable: boolean }[] = [
    { id: 1, title: 'Personal details', hint: 'About you, address, emergency contact', kind: 'required', done: personalDone, reachable: true },
    { id: 2, title: 'Bank details', hint: 'Salary account and PAN', kind: 'required', done: bankDone, reachable: personalDone },
    { id: 3, title: 'Company policies', hint: 'Read and acknowledge', kind: 'required', done: policiesDone, reachable: personalDone && bankDone },
    { id: 4, title: 'Documents', hint: 'Upload now or later', kind: 'optional', done: documentsDone, reachable: canOpen },
  ]
  const heading = {
    1: { title: 'Personal details', text: 'As per your Aadhaar. Your address and an emergency contact are part of this step.' },
    2: { title: 'Bank details', text: 'The account your salary will be paid into, and your PAN.' },
    3: { title: 'Company policies', text: 'Read each policy and confirm you agree. You can reopen them any time from Policies.' },
    4: { title: 'Documents', text: 'Upload your identity and education documents now, or add them later from Settings.' },
  }[current]

  return (
    <div className="min-h-screen bg-page p-3 sm:p-5">
      <header className="mb-3 flex items-center justify-between gap-3 rounded-[20px] border border-border-base bg-surface-container-lowest px-4 py-3 sm:px-5">
        <div className="flex items-center gap-4">
          <img src={logo} alt="Bigwigs" width={274} height={128} className="h-9 w-auto object-contain" />
          <span className="hidden border-l border-border-base pl-4 text-sm font-medium text-on-surface-variant sm:block">Account setup</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => toast.info('Reach out to your HR team and they will help you with the setup.')}
            className="hidden h-10 items-center gap-2 rounded-full border border-border-base px-4 text-sm font-semibold text-on-surface transition hover:bg-page sm:inline-flex"
          >
            <Headphones size={15} /> Contact HR
          </button>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-xs font-semibold text-on-accent">{initials}</span>
            <div className="hidden text-left leading-tight sm:block">
              <p className="text-sm font-semibold text-on-surface">{profile.displayName ?? profile.user.email}</p>
              {profile.employeeCode && <p className="text-xs text-on-surface-variant">{profile.employeeCode}</p>}
            </div>
            <button
              type="button"
              onClick={async () => {
                await logout()
                navigate('/login', { replace: true })
              }}
              className="ml-1 text-xs font-semibold text-on-surface-variant underline-offset-2 hover:underline"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-[260px_1fr]">
        <aside className="self-start rounded-[20px] border border-border-base bg-surface-container-lowest p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-on-surface-variant">Welcome to Bigwigs</p>
          <h1 className="mt-1 text-xl font-semibold tracking-tight text-on-surface">Set up your account</h1>
          <p className="mt-1.5 text-sm text-on-surface-variant">Three required steps and you&apos;re in. Takes about 5 minutes.</p>
          <div className="mt-5 flex items-center justify-between text-xs font-semibold text-on-surface">
            <span>Step {current} of 4</span>
            <span className="text-on-surface-variant">{percent}%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-page" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
            <GrowBar className="h-full rounded-full bg-accent transition-all duration-300" style={{ width: `${percent}%` }} />
          </div>

          <ol className="mt-5 space-y-1">
            {steps.map((step) => (
              <li key={step.id}>
                <button
                  type="button"
                  disabled={!step.reachable}
                  onClick={() => setChosen(step.id)}
                  aria-current={current === step.id ? 'step' : undefined}
                  className={`flex w-full items-start gap-3 rounded-[12px] p-2 text-left transition ${current === step.id ? 'bg-page' : 'hover:bg-page/60'} disabled:cursor-not-allowed disabled:hover:bg-transparent`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                      step.done ? 'bg-success text-on-accent' : current === step.id ? 'bg-accent text-on-accent' : 'border border-border-base text-on-surface-variant'
                    }`}
                  >
                    {step.done ? <Check size={13} strokeWidth={3} /> : step.id}
                  </span>
                  <span className="min-w-0">
                    <span className={`flex flex-wrap items-center gap-1.5 text-sm font-semibold ${step.reachable ? 'text-on-surface' : 'text-on-surface-variant'}`}>
                      {step.title} <StepBadge kind={step.kind} />
                    </span>
                    <span className="block text-xs text-on-surface-variant">{step.hint}</span>
                  </span>
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                disabled={!canOpen || complete.isPending}
                onClick={() => complete.mutate()}
                className="flex w-full items-start gap-3 rounded-[12px] p-2 text-left transition hover:bg-page/60 disabled:cursor-not-allowed disabled:hover:bg-transparent"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border-base text-on-surface-variant">
                  <Lock size={12} />
                </span>
                <span>
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-on-surface-variant">
                    Open WorkOS {!canOpen && <StepBadge kind="locked" />}
                  </span>
                  <span className="block text-xs text-on-surface-variant">{canOpen ? 'You are ready — open the app' : 'Unlocks after steps 1 to 3'}</span>
                </span>
              </button>
            </li>
          </ol>

          <div className="mt-5 flex items-start gap-2.5 rounded-[12px] bg-page p-3 text-xs text-on-surface-variant">
            <ShieldCheck size={15} className="mt-0.5 shrink-0" />
            Your details are encrypted and only visible to HR and payroll.
          </div>
        </aside>

        <main className="rounded-[20px] border border-border-base bg-surface-container-lowest p-5 sm:p-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-on-surface-variant">
            Step {current} of 4 · {steps[current - 1].kind === 'required' ? 'Required' : 'Optional'}
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-on-surface">{heading.title}</h2>
          <p className="mb-6 mt-1 text-sm text-on-surface-variant">{heading.text}</p>

          {loading ? (
            <p className="py-16 text-center text-sm text-on-surface-variant">Loading…</p>
          ) : current === 1 ? (
            <PersonalStep employeeId={employeeId} onDone={() => setChosen(2)} />
          ) : current === 2 ? (
            <BankStep employeeId={employeeId} onBack={() => setChosen(1)} onDone={() => setChosen(3)} />
          ) : current === 3 ? (
            <PolicyStep onBack={() => setChosen(2)} onDone={() => setChosen(4)} onActive={() => setChosen(3)} />
          ) : (
            <div>
              <Suspense fallback={null}>
                <DocumentsSection employeeId={employeeId} />
              </Suspense>
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-border-base pt-5">
                <button type="button" onClick={() => setChosen(3)} className={ghostButton}>
                  <ArrowLeft size={16} /> Back
                </button>
                <div className="flex items-center gap-2">
                  {!documentsDone && (
                    <button type="button" disabled={complete.isPending} onClick={() => complete.mutate()} className={ghostButton}>
                      Skip for now
                    </button>
                  )}
                  <button type="button" disabled={complete.isPending} onClick={() => complete.mutate()} className={primaryButton}>
                    {complete.isPending ? 'Opening…' : 'Finish and open WorkOS'} <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default AccountSetupPage
