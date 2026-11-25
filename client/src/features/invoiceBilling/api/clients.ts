import type { ClientStatus, InvoiceStatus, PaymentMethod, PaymentStatus } from './common'
import { api } from '@/shared/api/client'
import type { PaginatedResult } from '@/shared/types/api'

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
