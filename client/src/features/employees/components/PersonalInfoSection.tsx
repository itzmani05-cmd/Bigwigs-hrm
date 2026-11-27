import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import { useAuth } from '@/shared/context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import type { PersonalInfo } from '@/shared/types/api'
import { Pencil } from 'lucide-react'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import { ErrorState } from '@/shared/components/ui/States'
import { CardSkeleton, Skeleton } from '@/shared/components/ui/Skeleton'
import { inputClass } from '@/shared/components/ui/formStyles'

const schema = z.object({
  dateOfBirth: z.string().optional(),
  gender: z.string().optional(),
  maritalStatus: z.string().optional(),
  personalEmail: z
    .string()
    .optional()
    .refine((value) => !value || z.string().email().safeParse(value).success, {
      message: 'Enter a valid email address',
    }),
  phone: z.string().optional(),
  alternatePhone: z.string().optional(),
  panNumber: z
    .string()
    .optional()
    .refine((value) => !value || /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(value.replace(/\s/g, '').toUpperCase()), {
      message: 'PAN must look like ABCDE1234F',
    }),
  addressLine1: z.string().optional(),
  addressLine2: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  postalCode: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

const Field = ({
  label,
  error,
  readOnly,
  children,
}: {
  label: string
  error?: string
  readOnly?: boolean
  children: React.ReactNode
}) => (
  <label className={`block ${readOnly ? 'border-b border-border-soft py-3.5' : ''}`}>
    <span
      className={`block ${
        readOnly
          ? 'mb-1 text-[11px] font-semibold uppercase tracking-[0.07em] text-ink-muted'
          : 'mb-1 text-sm font-semibold text-on-surface'
      }`}
    >
      {label}
    </span>
    {children}
    {error && (
      <span role="alert" className="mt-1 block text-xs text-danger-text">
        {error}
      </span>
    )}
  </label>
)

const PersonalInfoSection = ({ employeeId, canEdit }: { employeeId: string; canEdit: boolean }) => {
  const queryClient = useQueryClient()
  const { hasPermission } = useAuth()
  const [isEditing, setIsEditing] = useState(false)

  const canView = hasPermission('employee-personal-info:read')

  const { data, isLoading, error } = useQuery({
    queryKey: ['personal-info', employeeId],
    queryFn: async () => {
      const { data } = await api.get<PersonalInfo | null>(`/employees/${employeeId}/personal-info`)
      return data
    },
    enabled: canView,
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {},
  })

  const resetToSaved = () => {
    if (data) {
      reset({
        dateOfBirth: data.dateOfBirth?.slice(0, 10) ?? '',
        gender: data.gender ?? '',
        maritalStatus: data.maritalStatus ?? '',
        personalEmail: data.personalEmail ?? '',
        phone: data.phone ?? '',
        alternatePhone: data.alternatePhone ?? '',
        panNumber: data.panNumber ?? '',
        addressLine1: data.addressLine1 ?? '',
        addressLine2: data.addressLine2 ?? '',
        city: data.city ?? '',
        state: data.state ?? '',
        country: data.country ?? '',
        postalCode: data.postalCode ?? '',
      })
    } else {
      reset({})
    }
  }

  // Load the saved values; never overwrite what someone is typing.
  useEffect(() => {
    if (!isEditing) resetToSaved()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, isEditing])

  const mutation = useMutation({
    mutationFn: async (values: FormValues) => {
      const payload = Object.fromEntries(
        // An empty PAN is sent as-is so it can be cleared; other empty fields are left unchanged.
        Object.entries(values).map(([key, value]) => [key, value === '' && key !== 'panNumber' ? undefined : value]),
      )
      const { data } = await api.put<PersonalInfo>(`/employees/${employeeId}/personal-info`, payload)
      return data
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['personal-info', employeeId], data)
      setIsEditing(false)
      toast.success('Personal information saved')
    },
    onError: (error) => toastApiError(error, 'Could not save personal information.'),
  })

  if (!canView) return null
  if (isLoading)
    return (
      <CardSkeleton label="Loading personal information">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {Array.from({ length: 8 }, (_, index) => (
            <div key={index} className="space-y-1.5">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-9 w-full rounded-control" />
            </div>
          ))}
        </div>
      </CardSkeleton>
    )
  if (error) return <ErrorState message={getApiErrorMessage(error, 'Could not load personal information.')} />

  return (
    <Card>
      <CardHeader
        title="Personal information"
        subtitle="Contact details, address and personal identifiers"
        action={
          canEdit &&
          !isEditing && (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="flex h-10 items-center gap-2 rounded-full border border-border-base bg-header px-4 text-sm font-semibold text-on-surface transition-colors hover:bg-page"
            >
              <Pencil size={14} /> Edit
            </button>
          )
        }
      />
      <form
        className={`grid grid-cols-1 sm:grid-cols-2 ${isEditing ? 'gap-4' : 'kv-readonly gap-x-10 border-t border-border-soft'}`}
        onSubmit={handleSubmit((values) => mutation.mutate(values))}
      >
        <Field readOnly={!isEditing} label="Date of Birth">
          <input type="date" className={inputClass} disabled={!isEditing} {...register('dateOfBirth')} />
        </Field>
        <Field readOnly={!isEditing} label="Gender">
          <select className={inputClass} disabled={!isEditing} {...register('gender')}>
            <option value="">{isEditing ? 'Select' : 'Not added'}</option>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="OTHER">Other</option>
          </select>
        </Field>
        <Field readOnly={!isEditing} label="Marital Status">
          <select className={inputClass} disabled={!isEditing} {...register('maritalStatus')}>
            <option value="">{isEditing ? 'Select' : 'Not added'}</option>
            <option value="SINGLE">Single</option>
            <option value="MARRIED">Married</option>
            <option value="OTHER">Other</option>
          </select>
        </Field>
        <Field readOnly={!isEditing} label="Personal Email" error={errors.personalEmail?.message}>
          <input
            type="email"
            className={inputClass}
            disabled={!isEditing}
            placeholder={isEditing ? undefined : 'Not added'}
            {...register('personalEmail')}
          />
        </Field>
        <Field readOnly={!isEditing} label="Phone">
          <input
            type="tel"
            className={inputClass}
            disabled={!isEditing}
            placeholder={isEditing ? undefined : 'Not added'}
            {...register('phone')}
          />
        </Field>
        <Field readOnly={!isEditing} label="Alternate Phone">
          <input
            type="tel"
            className={inputClass}
            disabled={!isEditing}
            placeholder={isEditing ? undefined : 'Not added'}
            {...register('alternatePhone')}
          />
        </Field>
        <Field readOnly={!isEditing} label="PAN" error={errors.panNumber?.message}>
          <input
            className={`${inputClass} uppercase`}
            maxLength={10}
            autoComplete="off"
            placeholder={isEditing ? 'ABCDE1234F' : 'Not added'}
            disabled={!isEditing}
            {...register('panNumber')}
          />
        </Field>
        <Field readOnly={!isEditing} label="Address Line 1">
          <input
            className={inputClass}
            disabled={!isEditing}
            placeholder={isEditing ? undefined : 'Not added'}
            {...register('addressLine1')}
          />
        </Field>
        <Field readOnly={!isEditing} label="Address Line 2">
          <input
            className={inputClass}
            disabled={!isEditing}
            placeholder={isEditing ? undefined : 'Not added'}
            {...register('addressLine2')}
          />
        </Field>
        <Field readOnly={!isEditing} label="City">
          <input
            className={inputClass}
            disabled={!isEditing}
            placeholder={isEditing ? undefined : 'Not added'}
            {...register('city')}
          />
        </Field>
        <Field readOnly={!isEditing} label="State">
          <input
            className={inputClass}
            disabled={!isEditing}
            placeholder={isEditing ? undefined : 'Not added'}
            {...register('state')}
          />
        </Field>
        <Field readOnly={!isEditing} label="Country">
          <input
            className={inputClass}
            disabled={!isEditing}
            placeholder={isEditing ? undefined : 'Not added'}
            {...register('country')}
          />
        </Field>
        <Field readOnly={!isEditing} label="Postal Code">
          <input
            className={inputClass}
            disabled={!isEditing}
            placeholder={isEditing ? undefined : 'Not added'}
            {...register('postalCode')}
          />
        </Field>

        {canEdit && isEditing && (
          <div className="flex gap-2 sm:col-span-2">
            <button
              type="submit"
              disabled={mutation.isPending}
              className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:opacity-50"
            >
              {mutation.isPending ? 'Saving...' : 'Save Changes'}
            </button>
            <button
              type="button"
              disabled={mutation.isPending}
              onClick={() => setIsEditing(false)}
              className="rounded-control px-4 py-2 text-sm font-semibold text-on-surface-variant hover:bg-surface-container-low disabled:opacity-60"
            >
              Cancel
            </button>
          </div>
        )}
      </form>
    </Card>
  )
}

export default PersonalInfoSection
