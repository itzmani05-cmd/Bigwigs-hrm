import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { addDays, format } from 'date-fns'
import { Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Modal } from '@/shared/components/ui/Modal'
import { api, toastApiError } from '@/shared/api/client'
import {
  createInvoice,
  fetchClientOptions,
  formatInr,
  invalidateBilling,
  invoiceQueryKey,
  updateInvoice,
  type InvoiceDetail,
  type InvoicePayload,
} from '@/features/invoiceBilling/api/billing'
import type { PaginatedResult, Project } from '@/shared/types/api'
import {
  billingInputClass as inputClass,
  billingLabelClass as labelClass,
} from '@/features/invoiceBilling/utils/formStyles'

const DEFAULT_TAX_RATE = '18'
const DEFAULT_DUE_DAYS = 15

interface LineDraft {
  key: number
  description: string
  projectId: string
  quantity: string
  unitRate: string
  discount: string
  taxRate: string
}

let nextLineKey = 1
const emptyLine = (): LineDraft => ({
  key: nextLineKey++,
  description: '',
  projectId: '',
  quantity: '1',
  unitRate: '',
  discount: '',
  taxRate: DEFAULT_TAX_RATE,
})

const lineFromItem = (item: InvoiceDetail['items'][number]): LineDraft => ({
  key: nextLineKey++,
  description: item.description,
  projectId: item.project?.id ?? '',
  quantity: String(item.quantity),
  unitRate: String(item.unitRate),
  discount: item.discount ? String(item.discount) : '',
  taxRate: String(item.taxRate),
})

const num = (value: string) => {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

const round2 = (value: number) => Math.round(value * 100) / 100

/** Mirrors the server's computeLine: discount comes off before tax. */
const lineAmounts = (line: LineDraft) => {
  const gross = round2(num(line.quantity) * num(line.unitRate))
  const subtotal = round2(gross - num(line.discount))
  const tax = round2((subtotal * num(line.taxRate)) / 100)
  return { gross, subtotal, tax, total: round2(subtotal + tax) }
}

type ProjectOption = Project & { client?: { id: string; name: string } | null }

interface InvoiceFormModalProps {
  /** Edit this invoice; without it the form creates a new one. */
  invoice?: InvoiceDetail
  /** Preselects the client when creating. */
  initialClientId?: string
  onClose: () => void
}

const InvoiceFormModal = ({ invoice, initialClientId, onClose }: InvoiceFormModalProps) => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const isEdit = Boolean(invoice)
  // The server only lets due date, notes and terms change once payments are applied.
  const amountsLocked = Boolean(invoice?.payments.some((p) => p.status === 'COMPLETED' || p.status === 'PENDING'))

  const today = new Date()
  const [clientId, setClientId] = useState(invoice?.client.id ?? initialClientId ?? '')
  const [invoiceDate, setInvoiceDate] = useState(invoice?.invoiceDate ?? format(today, 'yyyy-MM-dd'))
  const [dueDate, setDueDate] = useState(invoice?.dueDate ?? format(addDays(today, DEFAULT_DUE_DAYS), 'yyyy-MM-dd'))
  const [lines, setLines] = useState<LineDraft[]>(() => (invoice ? invoice.items.map(lineFromItem) : [emptyLine()]))
  const [notes, setNotes] = useState(invoice?.notes ?? '')
  const [terms, setTerms] = useState(invoice?.terms ?? '')

  const clientsQuery = useQuery({ queryKey: ['clients', 'options', 'active'], queryFn: () => fetchClientOptions(true) })
  const projectsQuery = useQuery({
    queryKey: ['projects', 'invoice-options'],
    queryFn: () =>
      api.get<PaginatedResult<ProjectOption>>('/projects', { params: { limit: 500 } }).then((res) => res.data.items),
  })

  // An edited invoice may belong to a client that has since been deactivated.
  const clients = [...(clientsQuery.data ?? [])]
  if (invoice && !clients.some((c) => c.id === invoice.client.id)) {
    clients.unshift({ ...invoice.client, status: 'INACTIVE' } as (typeof clients)[number])
  }

  // A project tied to another client can't go on this client's invoice.
  const projectOptions = (projectsQuery.data ?? []).filter(
    (project) => !project.client || project.client.id === clientId,
  )

  const mutation = useMutation({
    mutationFn: ({ payload, send }: { payload: Partial<InvoicePayload>; send: boolean }) =>
      invoice ? updateInvoice(invoice.invoiceNo, payload) : createInvoice({ ...(payload as InvoicePayload), send }),
    onSuccess: (saved, { send }) => {
      invalidateBilling(queryClient)
      queryClient.setQueryData(invoiceQueryKey(saved.invoiceNo), saved)
      if (isEdit) toast.success(`Invoice ${saved.invoiceNo} updated`)
      else toast.success(send ? `Invoice ${saved.invoiceNo} created and sent` : `Draft ${saved.invoiceNo} saved`)
      onClose()
      if (!isEdit) navigate(`/invoice-billing/invoices/${saved.invoiceNo}`)
    },
    onError: (error) =>
      toastApiError(error, isEdit ? 'Could not update the invoice.' : 'Could not create the invoice.'),
  })

  const updateLine = (key: number, patch: Partial<LineDraft>) =>
    setLines((current) => current.map((line) => (line.key === key ? { ...line, ...patch } : line)))

  const changeClient = (id: string) => {
    setClientId(id)
    // Drop projects that belong to a different client.
    const allowed = new Set((projectsQuery.data ?? []).filter((p) => !p.client || p.client.id === id).map((p) => p.id))
    setLines((current) => current.map((line) => (allowed.has(line.projectId) ? line : { ...line, projectId: '' })))
  }

  const totals = lines.reduce(
    (acc, line) => {
      const amounts = lineAmounts(line)
      return {
        subtotal: acc.subtotal + amounts.gross,
        discount: acc.discount + num(line.discount),
        tax: acc.tax + amounts.tax,
        total: acc.total + amounts.total,
      }
    },
    { subtotal: 0, discount: 0, tax: 0, total: 0 },
  )

  const validationError = (() => {
    if (!clientId) return 'Select a client.'
    if (!invoiceDate || !dueDate) return 'Set the invoice and due dates.'
    if (dueDate < invoiceDate) return 'Due date cannot be before the invoice date.'
    if (amountsLocked) return null
    for (const [index, line] of lines.entries()) {
      const row = `Line ${index + 1}`
      if (!line.description.trim()) return `${row}: add a description.`
      if (num(line.quantity) <= 0) return `${row}: quantity must be more than 0.`
      if (line.unitRate === '' || num(line.unitRate) < 0) return `${row}: enter a rate.`
      if (num(line.discount) < 0) return `${row}: discount cannot be negative.`
      if (num(line.discount) > lineAmounts(line).gross) return `${row}: discount is more than quantity × rate.`
      if (num(line.taxRate) < 0 || num(line.taxRate) > 100) return `${row}: tax must be between 0 and 100%.`
    }
    return null
  })()

  const submit = (send: boolean) => {
    if (validationError) {
      toast.error(validationError)
      return
    }
    const textFields = { dueDate, notes: notes.trim(), terms: terms.trim() }
    const payload: Partial<InvoicePayload> = amountsLocked
      ? textFields
      : {
          ...textFields,
          clientId,
          invoiceDate,
          items: lines.map((line) => ({
            description: line.description.trim(),
            projectId: line.projectId || null,
            quantity: num(line.quantity),
            unitRate: num(line.unitRate),
            discount: num(line.discount),
            taxRate: num(line.taxRate),
          })),
        }
    if (!isEdit) {
      // Empty text is simply left out of a new invoice.
      payload.notes ||= undefined
      payload.terms ||= undefined
    }
    mutation.mutate({ payload, send })
  }

  return (
    <Modal
      title={invoice ? `Edit ${invoice.invoiceNo}` : 'Create Invoice'}
      subtitle={invoice ? undefined : 'Bill a client for work or services.'}
      onClose={onClose}
      widthClassName="max-w-4xl"
    >
      <div className="space-y-5">
        {amountsLocked && (
          <p className="rounded-control bg-warning/10 px-3 py-2 text-sm text-warning-text">
            Payments are recorded against this invoice, so only the due date, notes and terms can change.
          </p>
        )}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label className={labelClass}>Client</label>
            <select
              value={clientId}
              onChange={(e) => changeClient(e.target.value)}
              disabled={amountsLocked}
              className={inputClass}
            >
              <option value="">{clientsQuery.isLoading ? 'Loading clients...' : 'Select a client'}</option>
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
            {clientsQuery.isSuccess && clients.length === 0 && (
              <p className="mt-1 text-xs text-danger-text">No active clients yet. Add one on the Clients page first.</p>
            )}
            {clientsQuery.isError && <p className="mt-1 text-xs text-danger-text">Could not load clients.</p>}
          </div>
          <div>
            <label className={labelClass}>Invoice Date</label>
            <input
              type="date"
              value={invoiceDate}
              onChange={(e) => setInvoiceDate(e.target.value)}
              disabled={amountsLocked}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Due Date</label>
            <input
              type="date"
              value={dueDate}
              min={invoiceDate}
              onChange={(e) => setDueDate(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <fieldset disabled={amountsLocked}>
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-on-surface">Line Items</h3>
            {!amountsLocked && (
              <button
                type="button"
                onClick={() => setLines((current) => [...current, emptyLine()])}
                className="flex items-center gap-1 rounded-control px-2 py-1 text-sm font-semibold text-primary transition hover:bg-primary/10"
              >
                <Plus size={14} />
                Add Line
              </button>
            )}
          </div>

          <div className="space-y-3">
            {lines.map((line, index) => (
              <div key={line.key} className="rounded-control border border-border-base p-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                  <div className="sm:col-span-7">
                    <label className={labelClass}>Description</label>
                    <input
                      value={line.description}
                      onChange={(e) => updateLine(line.key, { description: e.target.value })}
                      placeholder="e.g. Website development – Phase 1"
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-5">
                    <label className={labelClass}>Project (optional)</label>
                    <select
                      value={line.projectId}
                      onChange={(e) => updateLine(line.key, { projectId: e.target.value })}
                      className={inputClass}
                    >
                      <option value="">No project</option>
                      {projectOptions.map((project) => (
                        <option key={project.id} value={project.id}>
                          {project.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Qty</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={line.quantity}
                      onChange={(e) => updateLine(line.key, { quantity: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className={labelClass}>Rate (₹)</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={line.unitRate}
                      onChange={(e) => updateLine(line.key, { unitRate: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Discount (₹)</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={line.discount}
                      onChange={(e) => updateLine(line.key, { discount: e.target.value })}
                      placeholder="0"
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>GST (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      step="0.01"
                      value={line.taxRate}
                      onChange={(e) => updateLine(line.key, { taxRate: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div className="flex items-end justify-between gap-2 sm:col-span-3">
                    <div>
                      <p className="text-xs text-on-surface-variant">Amount</p>
                      <p className="py-2 text-sm font-semibold text-on-surface">{formatInr(lineAmounts(line).total)}</p>
                    </div>
                    {!amountsLocked && (
                      <button
                        type="button"
                        onClick={() => setLines((current) => current.filter((l) => l.key !== line.key))}
                        disabled={lines.length === 1}
                        className="mb-1 rounded-control p-1.5 text-on-surface-variant transition hover:bg-danger/10 hover:text-danger-text disabled:cursor-not-allowed disabled:opacity-40"
                        aria-label={`Remove line ${index + 1}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </fieldset>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-3">
            <div>
              <label className={labelClass}>Notes (optional)</label>
              <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Terms (optional)</label>
              <textarea
                rows={2}
                value={terms}
                onChange={(e) => setTerms(e.target.value)}
                placeholder="e.g. Payment due within 15 days."
                className={inputClass}
              />
            </div>
          </div>
          <div className="space-y-1.5 self-end rounded-control bg-surface-container-low p-4 text-sm">
            <div className="flex justify-between text-on-surface-variant">
              <span>Subtotal</span>
              <span className="text-on-surface">{formatInr(round2(totals.subtotal))}</span>
            </div>
            <div className="flex justify-between text-on-surface-variant">
              <span>Discount</span>
              <span className="text-on-surface">− {formatInr(round2(totals.discount))}</span>
            </div>
            <div className="flex justify-between text-on-surface-variant">
              <span>GST</span>
              <span className="text-on-surface">{formatInr(round2(totals.tax))}</span>
            </div>
            <div className="flex justify-between border-t border-border-base pt-2 text-body-semibold text-on-surface">
              <span>Total</span>
              <span>{formatInr(round2(totals.total))}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="rounded-control px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
        >
          Cancel
        </button>
        {isEdit ? (
          <button
            type="button"
            onClick={() => submit(false)}
            disabled={mutation.isPending}
            className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
          >
            {mutation.isPending ? 'Saving...' : 'Save Changes'}
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() => submit(false)}
              disabled={mutation.isPending}
              className="rounded-control border border-border-base bg-surface-container-lowest px-4 py-2 text-sm font-semibold text-on-surface transition disabled:cursor-not-allowed disabled:opacity-50"
            >
              Save as Draft
            </button>
            <button
              type="button"
              onClick={() => submit(true)}
              disabled={mutation.isPending}
              className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
            >
              {mutation.isPending ? 'Saving...' : 'Save & Send'}
            </button>
          </>
        )}
      </div>
    </Modal>
  )
}

export default InvoiceFormModal
