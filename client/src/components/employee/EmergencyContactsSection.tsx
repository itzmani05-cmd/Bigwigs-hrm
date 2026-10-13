import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Pencil, Plus, Star, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import { useAuth } from '../../context/AuthContext'
import { useConfirm } from '../../context/confirmContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { EmergencyContact } from '../../types/api'
import { Card, CardHeader } from '../ui/Card'
import { EmptyState, ErrorState } from '../ui/States'
import { ListSkeleton } from '../ui/Skeleton'

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  relationship: z.string().min(1, 'Relationship is required'),
  phone: z.string().min(1, 'Phone is required'),
  alternatePhone: z.string().optional(),
  address: z.string().optional(),
  isPrimary: z.boolean().optional(),
})

type FormValues = z.infer<typeof schema>

const inputClass =
  'w-full rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const Field = ({ label, className = '', children }: { label: string; className?: string; children: React.ReactNode }) => (
  <label className={`block ${className}`}>
    <span className="mb-1 block text-xs font-semibold text-on-surface">{label}</span>
    {children}
  </label>
)

const EmergencyContactsSection = ({ employeeId }: { employeeId: string }) => {
  const queryClient = useQueryClient()
  const { hasPermission, profile } = useAuth()
  const confirm = useConfirm()
  const [showForm, setShowForm] = useState(false)
  // The contact being edited; null while adding a new one.
  const [editingId, setEditingId] = useState<string | null>(null)

  const canView = hasPermission('employee-emergency-contacts:read')
  // Contacts are the employee's own to manage; others (e.g. HR) can only view.
  const isOwnRecord = profile?.employeeId === employeeId
  const canCreate = isOwnRecord && hasPermission('employee-emergency-contacts:create')
  const canUpdate = isOwnRecord && hasPermission('employee-emergency-contacts:update')
  const canDelete = isOwnRecord && hasPermission('employee-emergency-contacts:delete')

  const queryKey = ['emergency-contacts', employeeId]

  const { data, isLoading, error } = useQuery({
    queryKey,
    queryFn: async () => {
      const { data } = await api.get<EmergencyContact[]>(`/employees/${employeeId}/emergency-contacts`)
      return data
    },
    enabled: canView,
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const closeForm = () => {
    reset({ name: '', relationship: '', phone: '', alternatePhone: '', address: '', isPrimary: false })
    setEditingId(null)
    setShowForm(false)
  }

  const openAddForm = () => {
    if (showForm && !editingId) {
      closeForm()
      return
    }
    reset({ name: '', relationship: '', phone: '', alternatePhone: '', address: '', isPrimary: false })
    setEditingId(null)
    setShowForm(true)
  }

  const openEditForm = (contact: EmergencyContact) => {
    reset({
      name: contact.name,
      relationship: contact.relationship,
      phone: contact.phone,
      alternatePhone: contact.alternatePhone ?? '',
      address: contact.address ?? '',
      isPrimary: contact.isPrimary,
    })
    setEditingId(contact.id)
    setShowForm(true)
  }

  const saveMutation = useMutation({
    mutationFn: async (values: FormValues) => {
      const { data } = editingId
        ? await api.patch(`/employees/${employeeId}/emergency-contacts/${editingId}`, values)
        : await api.post(`/employees/${employeeId}/emergency-contacts`, values)
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey })
      toast.success(editingId ? 'Emergency contact updated' : 'Emergency contact added')
      closeForm()
    },
    onError: (error) => toastApiError(error, editingId ? 'Could not update contact.' : 'Could not add contact.'),
  })

  const deleteMutation = useMutation({
    mutationFn: (contactId: string) =>
      api.delete(`/employees/${employeeId}/emergency-contacts/${contactId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey })
      toast.success('Emergency contact deleted')
    },
    onError: (error) => toastApiError(error, 'Could not delete contact.'),
  })

  if (!canView) return null

  return (
    <Card>
      <CardHeader
        title="Emergency Contacts"
        subtitle="People to reach in case of an emergency."
        action={
          canCreate && (
            <button
              type="button"
              onClick={openAddForm}
              className="flex items-center gap-1.5 rounded-lg border border-border-base px-3 py-1.5 text-sm font-semibold text-primary hover:bg-primary/5"
            >
              <Plus size={16} /> Add Contact
            </button>
          )
        }
      />

      {showForm && (
        <form
          className="mb-5 grid grid-cols-1 gap-3 rounded-lg border border-border-base p-4 sm:grid-cols-2"
          onSubmit={handleSubmit((values) => saveMutation.mutate(values))}
        >
          <p className="text-sm font-semibold text-on-surface sm:col-span-2">
            {editingId ? 'Edit contact' : 'New contact'}
          </p>
          <Field label="Full name">
            <input className={inputClass} placeholder="e.g. Asha Raman" autoFocus {...register('name')} />
          </Field>
          <Field label="Relationship">
            <input className={inputClass} placeholder="e.g. Spouse, Parent" {...register('relationship')} />
          </Field>
          <Field label="Phone">
            <input type="tel" className={inputClass} placeholder="Mobile number" {...register('phone')} />
          </Field>
          <Field label="Alternate phone (optional)">
            <input type="tel" className={inputClass} {...register('alternatePhone')} />
          </Field>
          <Field label="Address (optional)" className="sm:col-span-2">
            <input className={inputClass} {...register('address')} />
          </Field>
          <label className="flex items-center gap-2 text-sm text-on-surface-variant sm:col-span-2">
            <input type="checkbox" {...register('isPrimary')} />
            Set as primary contact
          </label>
          {(errors.name || errors.relationship || errors.phone) && (
            <p className="text-sm text-danger-text sm:col-span-2">
              {errors.name?.message || errors.relationship?.message || errors.phone?.message}
            </p>
          )}
          <div className="flex gap-2 sm:col-span-2">
            <button
              type="submit"
              disabled={saveMutation.isPending}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary hover:bg-primary-container disabled:opacity-60"
            >
              {saveMutation.isPending ? 'Saving...' : editingId ? 'Update Contact' : 'Save Contact'}
            </button>
            <button
              type="button"
              onClick={closeForm}
              className="rounded-lg px-4 py-2 text-sm font-semibold text-on-surface-variant hover:bg-surface-container-low"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {isLoading ? (
        <ListSkeleton rows={2} avatar={false} trailing label="Loading contacts" />
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load emergency contacts.')} />
      ) : !data || data.length === 0 ? (
        <EmptyState
          message={
            canCreate
              ? 'No emergency contacts added yet. Use "Add Contact" to add one.'
              : 'No emergency contacts added yet.'
          }
        />
      ) : (
        <ul className="divide-y divide-border-base">
          {data.map((contact) => (
            <li
              key={contact.id}
              className={`flex items-center justify-between gap-3 py-3 ${editingId === contact.id ? 'bg-primary/5' : ''}`}
            >
              <div>
                <p className="flex items-center gap-1.5 text-sm font-semibold text-on-surface">
                  {contact.name}
                  {contact.isPrimary && <Star size={14} className="fill-warning text-warning-text" />}
                </p>
                <p className="text-sm text-on-surface-variant">
                  {contact.relationship} &middot; {contact.phone}
                  {contact.alternatePhone ? ` / ${contact.alternatePhone}` : ''}
                </p>
                {contact.address && <p className="text-xs text-on-surface-variant">{contact.address}</p>}
              </div>
              <div className="flex items-center gap-1">
                {canUpdate && (
                  <button
                    type="button"
                    onClick={() => openEditForm(contact)}
                    className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-primary hover:bg-primary/5"
                    aria-label={`Edit ${contact.name}`}
                  >
                    <Pencil size={14} /> Edit
                  </button>
                )}
                {canDelete && (
                  <button
                    type="button"
                    onClick={async () => {
                      const ok = await confirm({
                        title: `Delete ${contact.name}?`,
                        message: 'This emergency contact will be removed from the profile.',
                        confirmLabel: 'Delete',
                        tone: 'danger',
                      })
                      if (!ok) return
                      if (editingId === contact.id) closeForm()
                      deleteMutation.mutate(contact.id)
                    }}
                    className="rounded-lg p-2 text-on-surface-variant hover:bg-danger/10 hover:text-danger-text"
                    aria-label={`Delete ${contact.name}`}
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

export default EmergencyContactsSection
