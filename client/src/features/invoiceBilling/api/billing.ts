import { api } from '@/shared/api/client'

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

export {
  formatInr,
  type InvoiceStatus,
  type ClientStatus,
  type PaymentStatus,
  type PaymentMethod,
  PAYMENT_METHOD_LABEL,
  INVOICE_STATUS_LABEL,
} from './common'
export {
  type InvoiceDetail,
  type InvoicePayload,
  fetchInvoices,
  fetchInvoice,
  createInvoice,
  updateInvoice,
  sendInvoice,
  cancelInvoice,
  deleteInvoice,
  openInvoicePdf,
} from './invoices'
export {
  type BillingClient,
  type ClientPayload,
  fetchClients,
  fetchClientOptions,
  fetchClientFilters,
  fetchClient,
  createClient,
  updateClient,
  deleteClient,
} from './clients'
export {
  type PaymentDetail,
  fetchPayments,
  fetchPayment,
  fetchOpenInvoices,
  createPayment,
  updatePaymentStatus,
  updatePaymentAllocations,
  deletePayment,
} from './payments'
export {
  type StatusBreakdown,
  type RevenueRow,
  type GroupBy,
  type ReportQuery,
  fetchBillingOverview,
  fetchBillingSummary,
  fetchRevenueTrend,
  fetchStatusBreakdown,
  fetchRevenueByClient,
  fetchRevenueByProject,
  fetchAging,
} from './reports'
export {
  INVOICES_QUERY_KEY,
  invoiceQueryKey,
  type InvoiceAuditEntry,
  fetchInvoiceAudit,
  invoiceAuditQueryKey,
  invalidateBilling,
} from './cache'
