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

export { formatInr, type InvoiceStatus, type ClientStatus, type PaymentStatus, type PaymentMethod, PAYMENT_METHOD_LABEL, INVOICE_STATUS_LABEL } from './common'
export { type InvoiceListResult, type InvoiceDetail, type InvoicePayload, type InvoiceQuery, fetchInvoices, fetchInvoice, createInvoice, updateInvoice, sendInvoice, cancelInvoice, deleteInvoice, openInvoicePdf } from './invoices'
export { type ClientIndustry, type BillingClient, type ClientListResult, type ClientDetail, type ClientPayload, type ClientQuery, fetchClients, fetchClientOptions, fetchClientFilters, fetchClient, createClient, updateClient, deleteClient } from './clients'
export { type PaymentDetail, type PaymentListResult, type OpenInvoice, type PaymentPayload, type PaymentQuery, fetchPayments, fetchPayment, fetchOpenInvoices, createPayment, updatePaymentStatus, updatePaymentAllocations, deletePayment } from './payments'
export { type DateRange, type BillingSummary, type TrendPoint, type StatusBreakdown, type RevenueRow, type AgingReport, type BillingOverview, type GroupBy, type ReportQuery, fetchBillingOverview, fetchBillingSummary, fetchRevenueTrend, fetchStatusBreakdown, fetchRevenueByClient, fetchRevenueByProject, fetchAging } from './reports'
export { INVOICES_QUERY_KEY, invoiceQueryKey, type InvoiceAuditEntry, fetchInvoiceAudit, invoiceAuditQueryKey, invalidateBilling } from './cache'
