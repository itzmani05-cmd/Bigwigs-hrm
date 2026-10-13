import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { PersonalInfo } from '../../types/api'
import { Pencil } from 'lucide-react'
import { Card, CardHeader } from '../ui/Card'
import { ErrorState } from '../ui/States'
import { CardSkeleton, Skeleton } from '../ui/Skeleton'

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
  addressLine1: z.string().optional(),
  addressLine2: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  postalCode: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

const inputClass =
  'w-full rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const Field = ({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) => (
  <label className="block">
    <span className="mb-1 block text-sm font-semibold text-on-surface">{label}</span>
    {children}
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

  const { register, handleSubmit, reset } = useForm<FormValues>({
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
        Object.entries(values).map(([key, value]) => [key, value === '' ? undefined : value]),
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
              <Skeleton className="h-9 w-full rounded-lg" />
            </div>
          ))}
        </div>
      </CardSkeleton>
    )
  if (error) return <ErrorState message={getApiErrorMessage(error, 'Could not load personal information.')} />

  return (
    <Card>
      <CardHeader
        title="Personal Information"
        subtitle="Contact details, address and personal identifiers."
        action={
          canEdit &&
          !isEditing && (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-1.5 rounded-lg border border-border-base px-3 py-1.5 text-sm font-semibold text-primary hover:bg-primary/5"
            >
              <Pencil size={14} /> Edit
            </button>
          )
        }
      />
      <form
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        onSubmit={handleSubmit((values) => mutation.mutate(values))}
      >
        <Field label="Date of Birth">
          <input type="date" className={inputClass} disabled={!isEditing} {...register('dateOfBirth')} />
        </Field>
        <Field label="Gender">
          <select className={inputClass} disabled={!isEditing} {...register('gender')}>
            <option value="">Select</option>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="OTHER">Other</option>
          </select>
        </Field>
        <Field label="Marital Status">
          <select className={inputClass} disabled={!isEditing} {...register('maritalStatus')}>
            <option value="">Select</option>
            <option value="SINGLE">Single</option>
            <option value="MARRIED">Married</option>
            <option value="OTHER">Other</option>
          </select>
        </Field>
        <Field label="Personal Email">
          <input type="email" className={inputClass} disabled={!isEditing} {...register('personalEmail')} />
        </Field>
        <Field label="Phone">
          <input type="tel" className={inputClass} disabled={!isEditing} {...register('phone')} />
        </Field>
        <Field label="Alternate Phone">
          <input type="tel" className={inputClass} disabled={!isEditing} {...register('alternatePhone')} />
        </Field>
        <Field label="Address Line 1">
          <input className={inputClass} disabled={!isEditing} {...register('addressLine1')} />
        </Field>
        <Field label="Address Line 2">
          <input className={inputClass} disabled={!isEditing} {...register('addressLine2')} />
        </Field>
        <Field label="City">
          <input className={inputClass} disabled={!isEditing} {...register('city')} />
        </Field>
        <Field label="State">
          <input className={inputClass} disabled={!isEditing} {...register('state')} />
        </Field>
        <Field label="Country">
          <input className={inputClass} disabled={!isEditing} {...register('country')} />
        </Field>
        <Field label="Postal Code">
          <input className={inputClass} disabled={!isEditing} {...register('postalCode')} />
        </Field>

        {canEdit && isEditing && (
          <div className="flex gap-2 sm:col-span-2">
            <button
              type="submit"
              disabled={mutation.isPending}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:opacity-60"
            >
              {mutation.isPending ? 'Saving...' : 'Save Changes'}
            </button>
            <button
              type="button"
              disabled={mutation.isPending}
              onClick={() => setIsEditing(false)}
              className="rounded-lg px-4 py-2 text-sm font-semibold text-on-surface-variant hover:bg-surface-container-low disabled:opacity-60"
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
