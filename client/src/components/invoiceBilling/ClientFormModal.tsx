import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'
import { Modal } from '../ui/Modal'
import { toastApiError } from '../../lib/api'
import {
  createClient,
  fetchClientFilters,
  invalidateBilling,
  updateClient,
  type BillingClient,
  type ClientPayload,
  type ClientStatus,
} from '../../lib/billingApi'
import { billingInputClass as inputClass, billingLabelClass as labelClass } from './formStyles'

/** Same rule as the server's GSTIN_PATTERN. */
const GSTIN_PATTERN = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type FormState = { [K in Exclude<keyof ClientPayload, 'gstin' | 'industryId' | 'status'>]-?: string } & {
  gstin: string
  industryId: string
  status: ClientStatus
}

const initialState = (client?: BillingClient & { notes?: string | null }): FormState => ({
  name: client?.name ?? '',
  contactPerson: client?.contactPerson ?? '',
  contactRole: client?.contactRole ?? '',
  email: client?.email ?? '',
  phone: client?.phone ?? '',
  website: client?.website ?? '',
  gstin: client?.gstin ?? '',
  industryId: client?.industry?.id ?? '',
  status: client?.status ?? 'ACTIVE',
  billingAddressLine1: client?.billingAddress.line1 ?? '',
  billingAddressLine2: client?.billingAddress.line2 ?? '',
  billingCity: client?.billingAddress.city ?? '',
  billingState: client?.billingAddress.state ?? '',
  billingCountry: client?.billingAddress.country ?? 'India',
  billingPostalCode: client?.billingAddress.postalCode ?? '',
  notes: client?.notes ?? '',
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

  const { data: filters } = useQuery({ queryKey: ['clients', 'filters'], queryFn: fetchClientFilters })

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
      website: text(form.website),
      gstin: gstin || null,
      industryId: form.industryId || null,
      status: form.status,
      billingAddressLine1: text(form.billingAddressLine1),
      billingAddressLine2: text(form.billingAddressLine2),
      billingCity: text(form.billingCity),
      billingState: text(form.billingState),
      billingCountry: text(form.billingCountry),
      billingPostalCode: text(form.billingPostalCode),
      notes: text(form.notes),
    })
  }

  const field = (key: keyof FormState, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label className={labelClass}>{label}</label>
      <input
        value={form[key]}
        onChange={(e) => set(key, e.target.value as FormState[typeof key])}
        className={inputClass}
        {...props}
      />
    </div>
  )

  return (
    <Modal title={client ? `Edit ${client.name}` : 'Add Client'} onClose={onClose} widthClassName="max-w-2xl">
      <div className="space-y-5">
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">{field('name', 'Client / Company Name *', { placeholder: 'e.g. Acme Technologies Pvt Ltd' })}</div>
          {field('contactPerson', 'Contact Person')}
          {field('contactRole', 'Contact Role', { placeholder: 'e.g. Finance Manager' })}
          {field('email', 'Email', { type: 'email' })}
          {field('phone', 'Phone')}
          {field('website', 'Website')}
          <div>
            <label className={labelClass}>GSTIN</label>
            <input
              value={form.gstin}
              onChange={(e) => set('gstin', e.target.value.toUpperCase())}
              maxLength={15}
              placeholder="15 characters"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Industry</label>
            <select value={form.industryId} onChange={(e) => set('industryId', e.target.value)} className={inputClass}>
              <option value="">Not set</option>
              {filters?.industries.map((industry) => (
                <option key={industry.id} value={industry.id}>
                  {industry.label || industry.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Status</label>
            <select value={form.status} onChange={(e) => set('status', e.target.value as ClientStatus)} className={inputClass}>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </div>
        </section>

        <section>
          <h3 className="mb-2 text-sm font-semibold text-on-surface">Billing Address</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">{field('billingAddressLine1', 'Address Line 1')}</div>
            <div className="sm:col-span-2">{field('billingAddressLine2', 'Address Line 2')}</div>
            {field('billingCity', 'City')}
            {field('billingState', 'State')}
            {field('billingPostalCode', 'PIN Code')}
            {field('billingCountry', 'Country')}
          </div>
        </section>

        <div>
          <label className={labelClass}>Notes</label>
          <textarea rows={2} value={form.notes} onChange={(e) => set('notes', e.target.value)} className={inputClass} />
        </div>
      </div>

      <div className="mt-5 flex justify-end gap-2">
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
