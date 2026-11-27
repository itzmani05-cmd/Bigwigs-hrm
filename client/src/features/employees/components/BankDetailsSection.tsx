import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Clock, Eye, EyeOff, Landmark, Pencil } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import { useAuth } from '@/shared/context/AuthContext'
import { getApiErrorMessage, toastApiError } from '@/shared/api/client'
import {
  cancelBankDetailsChange,
  decideBankRequest,
  fetchEmployeeBankDetails,
  IFSC_PATTERN,
  requestBankDetailsChange,
  revealBankRequest,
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
 * Where an employee is paid. Read-only until Edit is clicked; changes go to HR
 * for approval and only then reach payroll. The account number is never shown
 * in full and is never pre-filled when editing.
 */
const BankDetailsSection = ({ employeeId, canRequest }: { employeeId: string; canRequest: boolean }) => {
  const queryClient = useQueryClient()
  const { hasPermission } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [revealed, setRevealed] = useState<string | null>(null)
  const [note, setNote] = useState('')

  const canView = hasPermission('employee-bank-details:read')
  const canEditHere = canRequest && hasPermission('employee-bank-details:update')
  // Approvers review other people's requests right here; the requester can't approve their own.
  const canDecide = hasPermission('employee-bank-details:approve') && !canRequest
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
    const base = data?.pending ?? data?.current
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

  const requestMutation = useMutation({
    mutationFn: (values: FormValues) =>
      requestBankDetailsChange(employeeId, {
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
      toast.success('Sent to HR for approval. Your current details stay in use until then.')
    },
    onError: (error) => toastApiError(error, 'Could not submit your bank details.'),
  })

  const cancelMutation = useMutation({
    mutationFn: (requestId: string) => cancelBankDetailsChange(employeeId, requestId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey })
      toast.success('Request cancelled')
    },
    onError: (error) => toastApiError(error, 'Could not cancel the request.'),
  })

  const revealMutation = useMutation({
    mutationFn: (requestId: string) => revealBankRequest(requestId),
    onSuccess: (result) => setRevealed(result.accountNumber),
    onError: (error) => toastApiError(error, 'Could not show the full account number.'),
  })

  const decideMutation = useMutation({
    mutationFn: ({ requestId, action }: { requestId: string; action: 'approve' | 'reject' }) =>
      decideBankRequest(requestId, action, note.trim()),
    onSuccess: (_result, { action }) => {
      queryClient.invalidateQueries({ queryKey })
      setRevealed(null)
      setNote('')
      toast.success(action === 'approve' ? 'Bank details approved' : 'Bank details rejected')
    },
    onError: (error) => toastApiError(error, 'Could not save your decision.'),
  })

  if (!canView) return null
  if (isLoading) return <CardSkeleton label="Loading bank details" />
  if (error) return <ErrorState message={getApiErrorMessage(error, 'Could not load bank details.')} />

  const lastRejected = data?.history.find((item) => item.status === 'REJECTED')
  const showRejected = lastRejected && !data?.pending && lastRejected.id === data?.history[0]?.id

  return (
    <Card>
      <CardHeader
        title="Bank Details"
        subtitle="The account your salary is paid into. Changes are reviewed by HR before they take effect."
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

      {data?.pending && (
        <div
          role="status"
          className="mb-4 flex flex-wrap items-start justify-between gap-3 rounded-control border border-warning/40 bg-warning/10 p-3 text-sm"
        >
          <div className="flex items-start gap-2 text-on-surface">
            <Clock size={16} className="mt-0.5 shrink-0 text-warning-text" />
            <span>
              <strong>Waiting for HR approval</strong> since {formatDate(data.pending.requestedAt)} — new account{' '}
              <span className="font-mono">{revealed ?? data.pending.accountNumberMasked}</span> at{' '}
              {data.pending.bankName} ({data.pending.ifsc}).{' '}
              {data.current ? 'The current details stay in use until it is approved.' : ''}
            </span>
          </div>
          {canDecide && (
            <div className="w-full space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => (revealed ? setRevealed(null) : revealMutation.mutate(data.pending!.id))}
                  disabled={revealMutation.isPending}
                  className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline disabled:opacity-60"
                >
                  {revealed ? <EyeOff size={14} /> : <Eye size={14} />}
                  {revealed ? 'Hide full account number' : 'Show full account number'}
                </button>
                <span className="text-xs text-on-surface-variant">
                  Viewing the full number is recorded in the audit log.
                </span>
              </div>
              <input
                className={inputClass}
                placeholder="Note (required to reject)"
                aria-label="Decision note"
                value={note}
                onChange={(event) => setNote(event.target.value)}
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={decideMutation.isPending}
                  onClick={() => decideMutation.mutate({ requestId: data.pending!.id, action: 'approve' })}
                  className="rounded-control bg-success-text px-3 py-1.5 text-xs font-bold text-on-primary hover:opacity-90 disabled:opacity-60"
                >
                  Approve
                </button>
                <button
                  type="button"
                  disabled={decideMutation.isPending || !note.trim()}
                  title={note.trim() ? undefined : 'Add a note explaining why'}
                  onClick={() => decideMutation.mutate({ requestId: data.pending!.id, action: 'reject' })}
                  className="rounded-control bg-danger-text px-3 py-1.5 text-xs font-bold text-on-primary hover:opacity-90 disabled:opacity-60"
                >
                  Reject
                </button>
              </div>
            </div>
          )}
          {canEditHere && (
            <button
              type="button"
              disabled={cancelMutation.isPending}
              onClick={() => cancelMutation.mutate(data.pending!.id)}
              className="text-xs font-semibold text-primary hover:underline disabled:opacity-60"
            >
              Cancel request
            </button>
          )}
        </div>
      )}

      {showRejected && (
        <div
          role="status"
          className="mb-4 rounded-control border border-danger/40 bg-danger/10 p-3 text-sm text-on-surface"
        >
          <strong>Your last change was not approved.</strong>
          {lastRejected.decisionNote ? ` Reason: ${lastRejected.decisionNote}` : ''}
        </div>
      )}

      {isEditing ? (
        <form
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          onSubmit={handleSubmit((values) => requestMutation.mutate(values))}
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
              disabled={requestMutation.isPending}
              className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary hover:bg-primary-container disabled:opacity-50"
            >
              {requestMutation.isPending ? 'Submitting...' : 'Submit for approval'}
            </button>
            <button
              type="button"
              disabled={requestMutation.isPending}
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
            {data.current.approvedAt ? `Approved ${formatDate(data.current.approvedAt)}` : 'Approved'}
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
