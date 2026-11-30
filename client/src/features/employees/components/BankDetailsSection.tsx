import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Landmark, Pencil } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import { useAuth } from '@/shared/context/AuthContext'
import { getApiErrorMessage, toastApiError } from '@/shared/api/client'
import {
  fetchEmployeeBankDetails,
  IFSC_PATTERN,
  saveBankDetails,
  type MaskedBankDetails,
} from '@/features/employees/api/bankDetails'
import { formatDate } from '@/shared/utils/format'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import { CardSkeleton } from '@/shared/components/ui/Skeleton'
import { ErrorState } from '@/shared/components/ui/States'
import { inputClass } from '@/shared/components/ui/formStyles'

const schema = z
  .object({
    accountHolderName: z.string().trim().min(1, 'Account holder name is required'),
    bankName: z.string().trim().min(1, 'Bank name is required'),
    branchName: z.string().trim().optional(),
    accountNumber: z
      .string()
      .transform((value) => value.replace(/[\s-]/g, ''))
      .pipe(z.string().regex(/^\d{9,18}$/, 'Account number must be 9 to 18 digits')),
    confirmAccountNumber: z.string().transform((value) => value.replace(/[\s-]/g, '')),
    ifsc: z
      .string()
      .transform((value) => value.replace(/\s/g, '').toUpperCase())
      .pipe(z.string().regex(IFSC_PATTERN, 'IFSC must look like HDFC0001234')),
    accountType: z.enum(['SAVINGS', 'CURRENT']),
  })
  .refine((values) => values.accountNumber === values.confirmAccountNumber, {
    message: 'Account numbers do not match',
    path: ['confirmAccountNumber'],
  })

type FormInput = z.input<typeof schema>
type FormValues = z.output<typeof schema>

const Field = ({
  id,
  label,
  error,
  hint,
  className = '',
  children,
}: {
  id: string
  label: string
  error?: string
  hint?: string
  className?: string
  children: React.ReactNode
}) => (
  <div className={className}>
    <label htmlFor={id} className="mb-1 block text-xs font-semibold text-on-surface">
      {label}
    </label>
    {children}
    {error ? (
      <p id={`${id}-message`} role="alert" className="mt-1 text-xs text-danger-text">
        {error}
      </p>
    ) : hint ? (
      <p id={`${id}-message`} className="mt-1 text-xs text-on-surface-variant">
        {hint}
      </p>
    ) : null}
  </div>
)

const DetailRows = ({ details }: { details: MaskedBankDetails }) => (
  <dl className="grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
    {[
      ['Account holder', details.accountHolderName],
      ['Bank', details.bankName],
      ['Branch', details.branchName || '—'],
      ['Account number', details.accountNumberMasked],
      ['IFSC', details.ifsc],
      ['Account type', details.accountType === 'SAVINGS' ? 'Savings' : 'Current'],
    ].map(([label, value]) => (
      <div key={label}>
        <dt className="text-xs font-semibold text-on-surface-variant">{label}</dt>
        <dd className="text-on-surface">{value}</dd>
      </div>
    ))}
  </dl>
)

/**
 * Where an employee is paid. Read-only until Edit is clicked; saved changes take
 * effect straight away. The account number is never shown in full and is never
 * pre-filled when editing.
 */
const BankDetailsSection = ({ employeeId, canEdit }: { employeeId: string; canEdit: boolean }) => {
  const queryClient = useQueryClient()
  const { hasPermission } = useAuth()
  const [isEditing, setIsEditing] = useState(false)

  const canView = hasPermission('employee-bank-details:read')
  const canEditHere = canEdit && hasPermission('employee-bank-details:update')
  const queryKey = ['bank-details', employeeId]

  const { data, isLoading, error } = useQuery({
    queryKey,
    queryFn: () => fetchEmployeeBankDetails(employeeId),
    enabled: canView,
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormInput, unknown, FormValues>({ resolver: zodResolver(schema) })

  const startEditing = () => {
    const base = data?.current
    reset({
      accountHolderName: base?.accountHolderName ?? '',
      bankName: base?.bankName ?? '',
      branchName: base?.branchName ?? '',
      accountNumber: '',
      confirmAccountNumber: '',
      ifsc: base?.ifsc ?? '',
      accountType: base?.accountType ?? 'SAVINGS',
    })
    setIsEditing(true)
  }

  const saveMutation = useMutation({
    mutationFn: (values: FormValues) =>
      saveBankDetails(employeeId, {
        accountHolderName: values.accountHolderName,
        bankName: values.bankName,
        branchName: values.branchName || undefined,
        accountNumber: values.accountNumber,
        ifsc: values.ifsc,
        accountType: values.accountType,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey })
      setIsEditing(false)
      toast.success('Bank details saved')
    },
    onError: (error) => toastApiError(error, 'Could not save your bank details.'),
  })

  if (!canView) return null
  if (isLoading) return <CardSkeleton label="Loading bank details" />
  if (error) return <ErrorState message={getApiErrorMessage(error, 'Could not load bank details.')} />

  return (
    <Card>
      <CardHeader
        title="Bank Details"
        subtitle="The account your salary is paid into."
        action={
          canEditHere &&
          !isEditing && (
            <button
              type="button"
              onClick={startEditing}
              className="flex items-center gap-1.5 rounded-control border border-border-base px-3 py-1.5 text-sm font-semibold text-primary hover:bg-primary/5"
            >
              <Pencil size={14} /> {data?.current ? 'Edit' : 'Add details'}
            </button>
          )
        }
      />

      {isEditing ? (
        <form
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          onSubmit={handleSubmit((values) => saveMutation.mutate(values))}
          noValidate
        >
          <Field
            id="bank-holder"
            label="Account holder name"
            error={errors.accountHolderName?.message}
            hint="As printed on the bank account"
          >
            <input
              className={inputClass}
              autoComplete="off"
              autoFocus
              id="bank-holder"
              aria-invalid={errors.accountHolderName ? true : undefined}
              aria-describedby={errors.accountHolderName ? 'bank-holder-message' : undefined}
              {...register('accountHolderName')}
            />
          </Field>
          <Field id="bank-name" label="Bank name" error={errors.bankName?.message}>
            <input
              className={inputClass}
              autoComplete="off"
              placeholder="e.g. HDFC Bank"
              id="bank-name"
              aria-invalid={errors.bankName ? true : undefined}
              aria-describedby={errors.bankName ? 'bank-name-message' : undefined}
              {...register('bankName')}
            />
          </Field>
          <Field id="bank-branch" label="Branch (optional)" error={errors.branchName?.message}>
            <input
              className={inputClass}
              autoComplete="off"
              id="bank-branch"
              aria-invalid={errors.branchName ? true : undefined}
              aria-describedby={errors.branchName ? 'bank-branch-message' : undefined}
              {...register('branchName')}
            />
          </Field>
          <Field id="bank-ifsc" label="IFSC" error={errors.ifsc?.message} hint="11 characters, e.g. HDFC0001234">
            <input
              className={`${inputClass} uppercase`}
              autoComplete="off"
              maxLength={11}
              id="bank-ifsc"
              aria-invalid={errors.ifsc ? true : undefined}
              aria-describedby={errors.ifsc ? 'bank-ifsc-message' : undefined}
              {...register('ifsc')}
            />
          </Field>
          <Field id="bank-account" label="Account number" error={errors.accountNumber?.message} hint="9 to 18 digits">
            <input
              className={inputClass}
              inputMode="numeric"
              autoComplete="off"
              id="bank-account"
              aria-invalid={errors.accountNumber ? true : undefined}
              aria-describedby={errors.accountNumber ? 'bank-account-message' : undefined}
              {...register('accountNumber')}
            />
          </Field>
          <Field id="bank-account-confirm" label="Confirm account number" error={errors.confirmAccountNumber?.message}>
            <input
              className={inputClass}
              inputMode="numeric"
              autoComplete="off"
              onPaste={(event) => event.preventDefault()}
              id="bank-account-confirm"
              aria-invalid={errors.confirmAccountNumber ? true : undefined}
              aria-describedby={errors.confirmAccountNumber ? 'bank-account-confirm-message' : undefined}
              {...register('confirmAccountNumber')}
            />
          </Field>
          <Field id="bank-type" label="Account type">
            <select id="bank-type" className={inputClass} {...register('accountType')}>
              <option value="SAVINGS">Savings</option>
              <option value="CURRENT">Current</option>
            </select>
          </Field>

          <div className="flex gap-2 sm:col-span-2">
            <button
              type="submit"
              disabled={saveMutation.isPending}
              className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary hover:bg-primary-container disabled:opacity-50"
            >
              {saveMutation.isPending ? 'Saving...' : 'Save'}
            </button>
            <button
              type="button"
              disabled={saveMutation.isPending}
              onClick={() => setIsEditing(false)}
              className="rounded-control px-4 py-2 text-sm font-semibold text-on-surface-variant hover:bg-surface-container-low disabled:opacity-60"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : data?.current ? (
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs text-on-surface-variant">
            <Landmark size={14} />
            {data.current.savedAt ? `Saved ${formatDate(data.current.savedAt)}` : 'Saved'}
          </div>
          <DetailRows details={data.current} />
        </div>
      ) : (
        <p className="text-sm text-on-surface-variant">
          {canEditHere
            ? 'No bank details on file yet. Use "Add details" so payroll knows where to pay you.'
            : 'No bank details on file yet.'}
        </p>
      )}
    </Card>
  )
}

export default BankDetailsSection
