import type { IdName, InvoiceStatus } from './common'
import type { InvoiceListItem } from './invoices'
import type { Payment } from './payments'
import { api } from '@/shared/api/client'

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

export const reportGet = <T>(path: string, params?: ReportQuery) =>
  api.get<T>(`/billing/reports/${path}`, { params }).then((res) => res.data)

export const fetchBillingOverview = () => reportGet<BillingOverview>('overview')

export const fetchBillingSummary = (q: ReportQuery) => reportGet<BillingSummary>('summary', q)

export const fetchRevenueTrend = (q: ReportQuery) =>
  reportGet<{ range: DateRange; groupBy: GroupBy; items: TrendPoint[] }>('revenue-trend', q)

export const fetchStatusBreakdown = (q: ReportQuery) => reportGet<StatusBreakdown & { range: DateRange }>('status-breakdown', q)

export const fetchRevenueByClient = (q: ReportQuery) => reportGet<{ items: RevenueRow[] }>('revenue-by-client', q)

export const fetchRevenueByProject = (q: ReportQuery) => reportGet<{ items: RevenueRow[] }>('revenue-by-project', q)

export const fetchAging = (q: ReportQuery) => reportGet<AgingReport>('aging', q)
