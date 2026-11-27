import { Field, ghostButton, primaryButton } from './setupParts'
import { fetchEmployeeBankDetails, requestBankDetailsChange } from '@/features/employees/api/bankDetails'
import {
  bankSchema,
  type BankFormInput,
  type BankFormValues,
  type PersonalInfo,
} from '@/features/onboarding/utils/setupSchemas'
import { api, toastApiError } from '@/shared/api/client'
import { inputClass } from '@/shared/components/ui/formStyles'
import { useAuth } from '@/shared/context/AuthContext'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ArrowLeft, ArrowRight, Landmark } from 'lucide-react'
import { useForm } from 'react-hook-form'

export const BankStep = ({
  employeeId,
  onBack,
  onDone,
}: {
  employeeId: string
  onBack: () => void
  onDone: () => void
}) => {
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
    defaultValues: {
      accountHolderName: profile?.displayName ?? '',
      accountType: 'SAVINGS',
      panNumber: info.data?.panNumber ?? '',
    },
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
          <input
            className={`${inputClass} uppercase`}
            maxLength={10}
            placeholder="ABCDE1234F"
            {...register('panNumber')}
          />
        </Field>
      </div>
      <p className="mt-3 text-xs text-on-surface-variant">
        HR reviews bank details before payroll uses them. You don&apos;t have to wait for that to continue.
      </p>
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
