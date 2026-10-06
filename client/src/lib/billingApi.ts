import type { QueryClient } from '@tanstack/react-query'
import { api } from './api'
import type { PaginatedResult } from '../types/api'

// Shapes returned by the server's billing module (server/src/billing). Money
// values arrive as plain numbers already rounded to paise; dates without a
// time are YYYY-MM-DD strings.

export const formatInr = (value: number) =>
  `₹${value.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`

export type InvoiceStatus = 'DRAFT' | 'SENT' | 'PARTIALLY_PAID' | 'PAID' | 'OVERDUE' | 'CANCELLED'
export type ClientStatus = 'ACTIVE' | 'INACTIVE'
export type PaymentStatus = 'PENDING' | 'COMPLETED' | 'FAILED' | 'REVERSED'
export type PaymentMethod = 'BANK_TRANSFER' | 'UPI' | 'CHEQUE' | 'CASH' | 'OTHER'

export const PAYMENT_METHOD_LABEL: Record<PaymentMethod, string> = {
  BANK_TRANSFER: 'Bank Transfer',
  UPI: 'UPI',
  CHEQUE: 'Cheque',
  CASH: 'Cash',
  OTHER: 'Other',
}

export const INVOICE_STATUS_LABEL: Record<InvoiceStatus, string> = {
  DRAFT: 'Draft',
  SENT: 'Sent',
  PARTIALLY_PAID: 'Partially Paid',
  PAID: 'Paid',
  OVERDUE: 'Overdue',
  CANCELLED: 'Cancelled',
}

export interface IdName {
  id: string
  name: string
}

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

const invoicePath = (invoiceNo: string) => `/invoices/${encodeURIComponent(invoiceNo)}`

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

// ---------------------------------------------------------------------------
// Clients
// ---------------------------------------------------------------------------

export interface ClientIndustry {
  id: string
  name: string
  label: string
}

export interface ClientBillingAddress {
  line1: string | null
  line2: string | null
  city: string | null
  state: string | null
  country: string | null
  postalCode: string | null
}

export interface BillingClient {
  id: string
  name: string
  contactPerson: string | null
  contactRole: string | null
  email: string | null
  phone: string | null
  website: string | null
  gstin: string | null
  status: ClientStatus
  industry: ClientIndustry | null
  location: string | null
  billingAddress: ClientBillingAddress
  billingAddressLines: string[]
  /** Number of linked projects. */
  projects: number
  totalInvoices: number
  totalBilled: number
  totalPaid: number
  outstanding: number
  overdue: number
  createdAt: string
  updatedAt: string
}

export interface ClientListResult extends PaginatedResult<BillingClient> {
  activeCount: number
}

export interface ClientDetail extends BillingClient {
  notes: string | null
  projectList: { id: string; name: string; projectCode: string; status: string }[]
  recentInvoices: {
    id: string
    invoiceNo: string
    invoiceDate: string
    dueDate: string
    grandTotal: number
    amountPaid: number
    balanceDue: number
    status: InvoiceStatus
  }[]
  recentPayments: {
    id: string
    paymentNo: string
    paymentDate: string
    amount: number
    method: PaymentMethod
    status: PaymentStatus
  }[]
}

/** Optional text fields take null to clear them on update. */
export interface ClientPayload {
  name: string
  contactPerson?: string | null
  contactRole?: string | null
  email?: string | null
  phone?: string | null
  website?: string | null
  gstin?: string | null
  industryId?: string | null
  status?: ClientStatus
  billingAddressLine1?: string | null
  billingAddressLine2?: string | null
  billingCity?: string | null
  billingState?: string | null
  billingCountry?: string | null
  billingPostalCode?: string | null
  notes?: string | null
}

export interface ClientQuery {
  page: number
  limit: number
  search?: string
  status?: ClientStatus
  industryId?: string
  location?: string
}

export const fetchClients = (params: ClientQuery) =>
  api.get<ClientListResult>('/clients', { params }).then((res) => res.data)

/** Clients for pickers and filters; the list is small enough to load in one page. */
export const fetchClientOptions = (activeOnly: boolean) =>
  api
    .get<ClientListResult>('/clients', { params: { status: activeOnly ? 'ACTIVE' : undefined, limit: 500 } })
    .then((res) => res.data.items)

export const fetchClientFilters = () =>
  api.get<{ industries: ClientIndustry[]; locations: string[] }>('/clients/filters').then((res) => res.data)

export const fetchClient = (id: string) => api.get<ClientDetail>(`/clients/${id}`).then((res) => res.data)

export const createClient = (payload: ClientPayload) =>
  api.post<BillingClient>('/clients', payload).then((res) => res.data)

export const updateClient = (id: string, payload: Partial<ClientPayload>) =>
  api.patch<BillingClient>(`/clients/${id}`, payload).then((res) => res.data)

export const deleteClient = (id: string) => api.delete(`/clients/${id}`)

// ---------------------------------------------------------------------------
// Payments
// ---------------------------------------------------------------------------

export interface PaymentAllocation {
  invoiceId: string
  invoiceNo: string
  invoiceDate: string
  dueDate: string
  invoiceStatus: InvoiceStatus
  invoiceTotal: number
  invoicePaid: number
  invoiceBalance: number
  amountApplied: number
}

export interface Payment {
  id: string
  paymentNo: string
  paymentDate: string
  client: IdName
  amount: number
  method: PaymentMethod
  referenceNo: string | null
  status: PaymentStatus
  notes: string | null
  receivedBy: { id: string; email: string } | null
  allocatedAmount: number
  unallocatedAmount: number
  allocations: PaymentAllocation[]
  createdAt: string
  updatedAt: string
}

export interface PaymentDetail extends Payment {
  recentFromClient: Payment[]
}

export interface PaymentListResult extends PaginatedResult<Payment> {
  summary: {
    totalReceived: number
    pendingAmount: number
    clientsPaid: number
    byStatus: Partial<Record<PaymentStatus, { count: number; amount: number }>>
  }
}

export interface OpenInvoice {
  id: string
  invoiceNo: string
  invoiceDate: string
  dueDate: string
  status: InvoiceStatus
  grandTotal: number
  amountPaid: number
  balanceDue: number
}

export interface PaymentPayload {
  clientId: string
  paymentDate: string
  amount: number
  method: PaymentMethod
  status?: 'PENDING' | 'COMPLETED'
  referenceNo?: string
  notes?: string
  allocations?: { invoiceId: string; amount: number }[]
}

export interface PaymentQuery {
  page: number
  limit: number
  search?: string
  status?: PaymentStatus
  method?: PaymentMethod
  clientId?: string
}

export const fetchPayments = (params: PaymentQuery) =>
  api.get<PaymentListResult>('/payments', { params }).then((res) => res.data)

export const fetchPayment = (paymentNo: string) =>
  api.get<PaymentDetail>(`/payments/${encodeURIComponent(paymentNo)}`).then((res) => res.data)

export const fetchOpenInvoices = (clientId: string) =>
  api.get<OpenInvoice[]>(`/payments/open-invoices/${clientId}`).then((res) => res.data)

export const createPayment = (payload: PaymentPayload) =>
  api.post<PaymentDetail>('/payments', payload).then((res) => res.data)

export const updatePaymentStatus = (paymentNo: string, status: PaymentStatus) =>
  api.patch<PaymentDetail>(`/payments/${encodeURIComponent(paymentNo)}`, { status }).then((res) => res.data)

/** Replaces which invoices a payment pays and how much of it goes to each. */
export const updatePaymentAllocations = (paymentNo: string, allocations: { invoiceId: string; amount: number }[]) =>
  api.patch<PaymentDetail>(`/payments/${encodeURIComponent(paymentNo)}`, { allocations }).then((res) => res.data)

export const deletePayment = (paymentNo: string) => api.delete(`/payments/${encodeURIComponent(paymentNo)}`)

// ---------------------------------------------------------------------------
// Reports
// ---------------------------------------------------------------------------

export interface DateRange {
  from: string
  to: string
}

export interface Metric {
  value: number
  previous: number
  changePct: number
}

export interface BillingSummary {
  range: DateRange
  previousRange: DateRange
  totalInvoiced: Metric & { count: number; previousCount: number }
  totalPaid: Metric & { count: number }
  clientsPaid: Metric
  outstanding: { value: number; count: number }
  overdue: { value: number; count: number }
  clients: { active: number; new: Metric }
}

export interface TrendPoint {
  period: string
  label: string
  invoiced: number
  paid: number
}

export interface StatusBreakdown {
  total: number
  items: { status: InvoiceStatus; count: number; amount: number; pct: number }[]
}

export interface RevenueRow {
  id: string
  name: string
  invoiceCount: number
  totalInvoiced: number
  totalPaid: number
  outstanding: number
}

export interface UpcomingDue {
  id: string
  invoiceNo: string
  client: IdName
  status: InvoiceStatus
  dueDate: string
  daysLeft: number
  balanceDue: number
}

export interface AgingReport {
  asOf: string
  buckets: { key: string; label: string; count: number; amount: number }[]
  total: number
}

export interface BillingOverview {
  summary: BillingSummary
  revenueTrend: { range: DateRange; groupBy: string; items: TrendPoint[] }
  statusBreakdown: StatusBreakdown & { range: DateRange }
  upcomingDues: UpcomingDue[]
  recentInvoices: InvoiceListItem[]
  overdueInvoices: InvoiceListItem[]
  recentPayments: Payment[]
  hasInvoices: boolean
}

export type GroupBy = 'day' | 'week' | 'month' | 'quarter'

export interface ReportQuery {
  from?: string
  to?: string
  clientId?: string
  projectId?: string
  status?: InvoiceStatus
  groupBy?: GroupBy
  limit?: number
}

const reportGet = <T>(path: string, params?: ReportQuery) =>
  api.get<T>(`/billing/reports/${path}`, { params }).then((res) => res.data)

export const fetchBillingOverview = () => reportGet<BillingOverview>('overview')
export const fetchBillingSummary = (q: ReportQuery) => reportGet<BillingSummary>('summary', q)
export const fetchRevenueTrend = (q: ReportQuery) =>
  reportGet<{ range: DateRange; groupBy: GroupBy; items: TrendPoint[] }>('revenue-trend', q)
export const fetchStatusBreakdown = (q: ReportQuery) => reportGet<StatusBreakdown & { range: DateRange }>('status-breakdown', q)
export const fetchRevenueByClient = (q: ReportQuery) => reportGet<{ items: RevenueRow[] }>('revenue-by-client', q)
export const fetchRevenueByProject = (q: ReportQuery) => reportGet<{ items: RevenueRow[] }>('revenue-by-project', q)
export const fetchAging = (q: ReportQuery) => reportGet<AgingReport>('aging', q)

// ---------------------------------------------------------------------------
// Shared helpers
// ---------------------------------------------------------------------------

export const INVOICES_QUERY_KEY = ['invoices'] as const
export const invoiceQueryKey = (invoiceNo: string) => ['invoices', 'detail', invoiceNo] as const

/** One audit-log entry for an invoice or a payment applied to it. */
export interface InvoiceAuditEntry {
  id: string
  action: string
  entityType: 'Invoice' | 'Payment' | string
  metadata: Record<string, unknown> | null
  createdAt: string
  actor: {
    id: string
    email: string
    employee: { firstName: string; lastName: string | null; displayName: string | null } | null
  } | null
}

export const fetchInvoiceAudit = (invoiceNo: string) =>
  api.get<InvoiceAuditEntry[]>(`${invoicePath(invoiceNo)}/activity`).then((res) => res.data)

export const invoiceAuditQueryKey = (invoiceNo: string) => ['invoices', 'audit', invoiceNo] as const

/** Every billing write can move invoice balances, client totals and reports. */
export const invalidateBilling = (queryClient: QueryClient) =>
  Promise.all(
    [['invoices'], ['clients'], ['payments'], ['billing-reports']].map((queryKey) =>
      queryClient.invalidateQueries({ queryKey }),
    ),
  )

/** Downloads a CSV export endpoint with the session cookie. */
export const downloadCsv = async (path: string, params: object, filename: string) => {
  const res = await api.get<Blob>(path, { params, responseType: 'blob' })
  const url = URL.createObjectURL(res.data)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

export const todayKey = () => {
  const now = new Date()
  const mm = String(now.getMonth() + 1).padStart(2, '0')
  const dd = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${mm}-${dd}`
}

/** Trend arrow props for a period-over-period change. */
export const trendOf = (changePct: number) => ({
  direction: changePct > 0 ? ('up' as const) : changePct < 0 ? ('down' as const) : ('flat' as const),
  value: `${Math.abs(changePct)}%`,
})
