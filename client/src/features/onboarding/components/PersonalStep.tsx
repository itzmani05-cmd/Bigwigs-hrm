import { Field, SectionTitle, primaryButton } from './setupParts'
import {
  BLOOD_GROUPS,
  GENDERS,
  RELATIONSHIPS,
  STATES,
  digits,
  mobileDigits,
  personalSchema,
  type PersonalForm,
  type PersonalInfo,
} from '@/features/onboarding/utils/setupSchemas'
import { api, toastApiError } from '@/shared/api/client'
import { inputClass } from '@/shared/components/ui/formStyles'
import { useAuth } from '@/shared/context/AuthContext'
import type { EmergencyContact } from '@/shared/types/api'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ArrowRight } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useEffect, useRef } from 'react'

export const PersonalStep = ({ employeeId, onDone }: { employeeId: string; onDone: () => void }) => {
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
      const contact = {
        name: values.ecName,
        relationship: values.ecRelationship,
        phone: values.ecPhone,
        isPrimary: true,
      }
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
                  gender === option
                    ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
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
            <span className="flex items-center rounded-l-control border border-r-0 border-border-base bg-page px-3 text-sm text-on-surface-variant">
              +91
            </span>
            <input
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              className={`${inputClass} rounded-l-none`}
              placeholder="98765 43210"
              {...register('phone')}
            />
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
          <input
            inputMode="numeric"
            maxLength={6}
            autoComplete="postal-code"
            className={inputClass}
            {...register('postalCode')}
          />
        </Field>
      </div>
      <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm text-on-surface-variant">
        <input
          type="checkbox"
          className="h-4 w-4 accent-accent"
          {...register('sameAddress', {
            onChange: (event) => event.target.checked && setValue('permanentAddress', ''),
          })}
        />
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
