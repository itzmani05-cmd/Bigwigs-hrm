import type { ClientIndustry } from './clients'
import type { IdName, InvoiceStatus, PaymentMethod, PaymentStatus } from './common'
import { api } from '@/shared/api/client'
import type { PaginatedResult } from '@/shared/types/api'

// ---------------------------------------------------------------------------
// Invoices
// ---------------------------------------------------------------------------

export interface InvoiceListItem {
  id: string
  invoiceNo: string
  client: IdName
  projects: IdName[]
  invoiceDate: string
  dueDate: string
  status: InvoiceStatus
  subtotal: number
  discountTotal: number
  taxTotal: number
  grandTotal: number
  amountPaid: number
  balanceDue: number
  daysOverdue: number
  sentAt: string | null
  paidAt: string | null
  createdAt: string
}

export interface InvoiceListResult extends PaginatedResult<InvoiceListItem> {
  statusCounts: Partial<Record<InvoiceStatus | 'ALL', number>>
  summary: {
    issuedCount: number
    totalAmount: number
    paidAmount: number
    outstanding: number
  }
}

export interface InvoiceTimelineEvent {
  type: 'CREATED' | 'SENT' | 'PAYMENT' | 'PAYMENT_REVERSED' | 'PAID' | 'CANCELLED'
  label: string
  timestamp: string
  amount?: number
  reference?: string
  tone: 'success' | 'info' | 'danger'
}

export interface InvoiceItem {
  id: string
  description: string
  project: { id: string; name: string; projectCode: string } | null
  quantity: number
  unitRate: number
  discount: number
  taxRate: number
  lineSubtotal: number
  lineTax: number
  lineTotal: number
}

export interface InvoiceDetail extends Omit<InvoiceListItem, 'client'> {
  notes: string | null
  terms: string | null
  cancelledAt: string | null
  cancellationReason: string | null
  taxRate: number | null
  client: {
    id: string
    name: string
    contactPerson: string | null
    email: string | null
    phone: string | null
    gstin: string | null
    industry: ClientIndustry | null
    billingAddressLines: string[]
  }
  items: InvoiceItem[]
  payments: {
    paymentId: string
    paymentNo: string
    paymentDate: string
    method: PaymentMethod
    referenceNo: string | null
    status: PaymentStatus
    paymentAmount: number
    amountApplied: number
  }[]
  timeline: InvoiceTimelineEvent[]
}

export interface InvoiceItemInput {
  description: string
  projectId?: string | null
  quantity: number
  unitRate: number
  discount?: number
  taxRate?: number
}

export interface InvoicePayload {
  clientId: string
  invoiceDate: string
  dueDate: string
  items: InvoiceItemInput[]
  notes?: string
  terms?: string
}

export interface InvoiceQuery {
  page: number
  limit: number
  search?: string
  status?: InvoiceStatus
  clientId?: string
}

export const invoicePath = (invoiceNo: string) => `/invoices/${encodeURIComponent(invoiceNo)}`

export const fetchInvoices = (params: InvoiceQuery) =>
  api.get<InvoiceListResult>('/invoices', { params }).then((res) => res.data)

export const fetchInvoice = (invoiceNo: string) => api.get<InvoiceDetail>(invoicePath(invoiceNo)).then((res) => res.data)

export const createInvoice = (payload: InvoicePayload & { send?: boolean }) =>
  api.post<InvoiceDetail>('/invoices', payload).then((res) => res.data)

export const updateInvoice = (invoiceNo: string, payload: Partial<InvoicePayload>) =>
  api.patch<InvoiceDetail>(invoicePath(invoiceNo), payload).then((res) => res.data)

export const sendInvoice = (invoiceNo: string) =>
  api.post<InvoiceDetail>(`${invoicePath(invoiceNo)}/send`).then((res) => res.data)

export const cancelInvoice = (invoiceNo: string, reason?: string) =>
  api.post<InvoiceDetail>(`${invoicePath(invoiceNo)}/cancel`, { reason }).then((res) => res.data)

export const deleteInvoice = (invoiceNo: string) => api.delete(invoicePath(invoiceNo))

/** Fetches the invoice PDF with the session cookie and opens or saves it. */
export const openInvoicePdf = async (invoiceNo: string, download: boolean) => {
  const res = await api.get<Blob>(`${invoicePath(invoiceNo)}/pdf`, {
    params: download ? { download: 'true' } : undefined,
    responseType: 'blob',
  })
  const url = URL.createObjectURL(res.data)
  if (download) {
    const link = document.createElement('a')
    link.href = url
    link.download = `${invoiceNo}.pdf`
    link.click()
  } else {
    window.open(url, '_blank', 'noopener')
  }
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
}
