import type { IdName, InvoiceStatus, PaymentMethod, PaymentStatus } from './common'
import { api } from '@/shared/api/client'
import type { PaginatedResult } from '@/shared/types/api'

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
