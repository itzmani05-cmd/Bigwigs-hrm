import { invoicePath } from './invoices'
import { api } from '@/shared/api/client'
import type { QueryClient } from '@tanstack/react-query'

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
