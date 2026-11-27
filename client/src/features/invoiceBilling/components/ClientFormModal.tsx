import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'
import { Modal } from '@/shared/components/ui/Modal'
import { toastApiError } from '@/shared/api/client'
import {
  createClient,
  invalidateBilling,
  updateClient,
  type BillingClient,
  type ClientPayload,
  type ClientStatus,
} from '@/features/invoiceBilling/api/billing'
import { billingInputClass, billingLabelClass as labelClass } from '@/features/invoiceBilling/utils/formStyles'

// This form sits on a page with no dimmed backdrop, so its fields get a darker border to stay visible.
const inputClass = billingInputClass.replace('border-border-base', 'border-outline/60')

/** Same rule as the server's GSTIN_PATTERN. */
const GSTIN_PATTERN = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type FormField = 'name' | 'contactPerson' | 'contactRole' | 'email' | 'phone' | 'billingCity'

type FormState = { [K in FormField]: string } & {
  gstin: string
  status: ClientStatus
}

const initialState = (client?: BillingClient & { notes?: string | null }): FormState => ({
  name: client?.name ?? '',
  contactPerson: client?.contactPerson ?? '',
  contactRole: client?.contactRole ?? '',
  email: client?.email ?? '',
  phone: client?.phone ?? '',
  gstin: client?.gstin ?? '',
  status: client?.status ?? 'ACTIVE',
  billingCity: client?.billingAddress.city ?? '',
})

interface ClientFormModalProps {
  /** Edit this client; without it the form adds a new one. */
  client?: BillingClient & { notes?: string | null }
  onClose: () => void
  onSaved?: (client: BillingClient) => void
}

const ClientFormModal = ({ client, onClose, onSaved }: ClientFormModalProps) => {
  const queryClient = useQueryClient()
  const [form, setForm] = useState<FormState>(() => initialState(client))
  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => setForm((f) => ({ ...f, [key]: value }))

  const mutation = useMutation({
    mutationFn: (payload: ClientPayload) => (client ? updateClient(client.id, payload) : createClient(payload)),
    onSuccess: (saved) => {
      invalidateBilling(queryClient)
      toast.success(client ? 'Client updated' : `${saved.name} added`)
      onSaved?.(saved)
      onClose()
    },
    onError: (error) => toastApiError(error, 'Could not save the client.'),
  })

  const gstin = form.gstin.trim().toUpperCase()
  const validationError = (() => {
    if (form.name.trim().length < 2) return 'Client name must be at least 2 characters.'
    if (form.email.trim() && !EMAIL_PATTERN.test(form.email.trim())) return 'Enter a valid email address.'
    if (gstin && !GSTIN_PATTERN.test(gstin)) return 'GSTIN must be a valid 15-character GSTIN (e.g. 33ABCDE1234F1Z5).'
    return null
  })()

  const submit = () => {
    if (validationError) {
      toast.error(validationError)
      return
    }
    // When editing, a blank field is sent as null so it gets cleared.
    const text = (value: string) => value.trim() || (client ? null : undefined)
    mutation.mutate({
      name: form.name.trim(),
      contactPerson: text(form.contactPerson),
      contactRole: text(form.contactRole),
      email: text(form.email),
      phone: text(form.phone),
      gstin: gstin || null,
      status: form.status,
      billingCity: text(form.billingCity),
    })
  }

  const field = (key: keyof FormState, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`client-${key}`} className={labelClass}>
        {label}
      </label>
      <input
        id={`client-${key}`}
        value={form[key]}
        onChange={(e) => set(key, e.target.value as FormState[typeof key])}
        className={inputClass}
        {...props}
      />
    </div>
  )

  return (
    <Modal
      title={client ? `Edit ${client.name}` : 'Add Client'}
      subtitle={client ? undefined : 'Fields marked * are required.'}
      onClose={onClose}
      widthClassName="max-w-4xl"
      dimBackdrop={false}
    >
      <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          {field('name', 'Client / Company Name *', { placeholder: 'e.g. Acme Technologies Pvt Ltd' })}
        </div>
        <div>
          <label htmlFor="client-gstin" className={labelClass}>
            GSTIN
          </label>
          <input
            id="client-gstin"
            value={form.gstin}
            onChange={(e) => set('gstin', e.target.value.toUpperCase())}
            maxLength={15}
            placeholder="15 characters"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="client-status" className={labelClass}>
            Status
          </label>
          <select
            id="client-status"
            value={form.status}
            onChange={(e) => set('status', e.target.value as ClientStatus)}
            className={inputClass}
          >
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
        </div>
        {field('contactPerson', 'Contact Person')}
        {field('contactRole', 'Contact Role', { placeholder: 'e.g. Finance Manager' })}
        {field('email', 'Email', { type: 'email' })}
        {field('phone', 'Phone', { type: 'tel' })}
        {field('billingCity', 'City')}
      </div>

      <div className="mt-6 flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="rounded-control px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={submit}
          disabled={mutation.isPending}
          className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
        >
          {mutation.isPending ? 'Saving...' : client ? 'Save Changes' : 'Add Client'}
        </button>
      </div>
    </Modal>
  )
}

export default ClientFormModal
