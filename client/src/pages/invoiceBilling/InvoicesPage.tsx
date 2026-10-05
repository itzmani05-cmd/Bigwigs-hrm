import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { CreditCard, Download, FileText, Hourglass, IndianRupee, Plus } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import StatTile from '../../components/ui/StatTile'
import TableFooter from '../../components/ui/TableFooter'
import InvoiceBreadcrumb from '../../components/invoiceBilling/InvoiceBreadcrumb'
import InvoiceFilterBar, { selectClass } from '../../components/invoiceBilling/InvoiceFilterBar'
import InvoiceFormModal from '../../components/invoiceBilling/InvoiceFormModal'
import { useBillingAccess } from '../../components/invoiceBilling/useBillingAccess'
import { EmptyState, ErrorState } from '../../components/ui/States'
import { TableSkeleton } from '../../components/ui/Skeleton'
import { getApiErrorMessage, toastApiError } from '../../lib/api'
import {
  INVOICES_QUERY_KEY,
  downloadCsv,
  fetchClientOptions,
  fetchInvoices,
  formatInr,
  todayKey,
  type InvoiceStatus,
} from '../../lib/billingApi'
import { formatDate } from '../../lib/format'

const PAGE_SIZE = 10
const SEARCH_DEBOUNCE_MS = 300

const STATUS_TABS: { label: string; value: '' | InvoiceStatus }[] = [
  { label: 'All Invoices', value: '' },
  { label: 'Draft', value: 'DRAFT' },
  { label: 'Sent', value: 'SENT' },
  { label: 'Partially Paid', value: 'PARTIALLY_PAID' },
  { label: 'Paid', value: 'PAID' },
  { label: 'Overdue', value: 'OVERDUE' },
  { label: 'Cancelled', value: 'CANCELLED' },
]

const InvoicesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const can = useBillingAccess()
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [status, setStatus] = useState<'' | InvoiceStatus>('')
  // A client page links here with ?clientId=… to list that client's invoices.
  const [clientId, setClientId] = useState(() => (searchParams.get('new') ? '' : (searchParams.get('clientId') ?? '')))
  const [page, setPage] = useState(1)
  const [exporting, setExporting] = useState(false)

  // Other billing pages link here with ?new=1 (plus an optional clientId) to open the create form.
  const showCreate = searchParams.get('new') === '1'
  const createForClientId = showCreate ? (searchParams.get('clientId') ?? undefined) : undefined
  const setShowCreate = (open: boolean) =>
    setSearchParams(
      (params) => {
        if (open) params.set('new', '1')
        else params.delete('new')
        params.delete('clientId')
        return params
      },
      { replace: true },
    )

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), SEARCH_DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [search])

  const filters = {
    search: debouncedSearch || undefined,
    status: status || undefined,
    clientId: clientId || undefined,
  }

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: [...INVOICES_QUERY_KEY, 'list', { ...filters, page }],
    queryFn: () => fetchInvoices({ ...filters, page, limit: PAGE_SIZE }),
    placeholderData: keepPreviousData,
  })

  const { data: clients = [] } = useQuery({
    queryKey: ['clients', 'options', 'all'],
    queryFn: () => fetchClientOptions(false),
    enabled: can.readClients,
  })

  const hasFilters = Boolean(search || status || clientId)
  const items = data?.items ?? []
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const rangeStart = total === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1
  const rangeEnd = Math.min(currentPage * PAGE_SIZE, total)
  const summary = data?.summary

  const resetFilters = () => {
    setSearch('')
    setDebouncedSearch('')
    setStatus('')
    setClientId('')
    setPage(1)
  }

  const selectTab = (value: '' | InvoiceStatus) => {
    setStatus(value)
    setPage(1)
  }

  const exportCsv = async () => {
    setExporting(true)
    try {
      await downloadCsv('/invoices/export', filters, `invoices-${todayKey()}.csv`)
    } catch (err) {
      toastApiError(err, 'Could not export invoices.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <InvoiceBreadcrumb trail={['Invoices']} />
          <h1 className="mt-1 text-page-title text-on-surface">Invoices</h1>
          <p className="mt-1 text-sm text-on-surface-variant">Create, manage and track all your client invoices.</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={exportCsv}
            disabled={exporting}
            className="flex items-center gap-1.5 rounded-lg border border-border-base bg-surface-container-lowest px-3.5 py-2 text-sm font-semibold text-on-surface disabled:opacity-50"
          >
            <Download size={16} className="text-on-surface-variant" />
            {exporting ? 'Exporting...' : 'Export'}
          </button>
          {can.createInvoice && (
            <button
              type="button"
              onClick={() => setShowCreate(true)}
              className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
            >
              <Plus size={16} />
              Create Invoice
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile
          icon={FileText}
          tone="primary"
          label="Issued Invoices"
          value={`${summary?.issuedCount ?? 0}`}
          sublabel="Excludes drafts and cancelled"
        />
        <StatTile icon={IndianRupee} tone="warning" label="Total Amount" value={formatInr(summary?.totalAmount ?? 0)} />
        <StatTile icon={CreditCard} tone="info" label="Paid Amount" value={formatInr(summary?.paidAmount ?? 0)} />
        <StatTile icon={Hourglass} tone="danger" label="Outstanding" value={formatInr(summary?.outstanding ?? 0)} />
      </div>

      <InvoiceFilterBar
        searchValue={search}
        onSearchChange={(value) => {
          setSearch(value)
          setPage(1)
        }}
        searchPlaceholder="Search by invoice no, client, project..."
        onReset={resetFilters}
        hasFilters={hasFilters}
      >
        <select
          value={status}
          onChange={(event) => selectTab(event.target.value as '' | InvoiceStatus)}
          className={selectClass}
        >
          <option value="">All Status</option>
          {STATUS_TABS.filter((t) => t.value).map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        {can.readClients && (
          <select
            value={clientId}
            onChange={(event) => {
              setClientId(event.target.value)
              setPage(1)
            }}
            className={selectClass}
          >
            <option value="">All Clients</option>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.name}
              </option>
            ))}
          </select>
        )}
      </InvoiceFilterBar>

      <div className="flex items-center gap-4 overflow-x-auto border-b border-border-base text-sm">
        {STATUS_TABS.map((t) => (
          <button
            key={t.label}
            type="button"
            onClick={() => selectTab(t.value)}
            className={`shrink-0 whitespace-nowrap border-b-2 pb-3 font-semibold transition-colors ${
              status === t.value ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {t.label} ({data?.statusCounts[t.value || 'ALL'] ?? 0})
          </button>
        ))}
      </div>

      {error && <ErrorState message={getApiErrorMessage(error, 'Could not load invoices.')} />}

      <Card className={`p-0 transition-opacity ${isFetching && !isLoading ? 'opacity-70' : ''}`}>
        {isLoading ? (
          <TableSkeleton columns={7} rows={8} label="Loading invoices" />
        ) : items.length === 0 ? (
          <EmptyState message={hasFilters ? 'No invoices match these filters.' : 'No invoices yet. Click Create Invoice to add one.'} />
        ) : (
          <div className="overflow-x-auto table-scroll">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
                <tr>
                  <th className="px-5 py-3">#</th>
                  <th className="px-5 py-3">Invoice No</th>
                  <th className="px-5 py-3">Client</th>
                  <th className="px-5 py-3">Project</th>
                  <th className="px-5 py-3">Invoice Date</th>
                  <th className="px-5 py-3">Due Date</th>
                  <th className="px-5 py-3">Amount</th>
                  <th className="px-5 py-3">Balance Due</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {items.map((invoice, index) => (
                  <tr key={invoice.id} className="transition-colors hover:bg-surface-container-low">
                    <td className="px-5 py-3 text-on-surface-variant">{(currentPage - 1) * PAGE_SIZE + index + 1}</td>
                    <td className="px-5 py-3">
                      <Link
                        to={`/invoice-billing/invoices/${invoice.invoiceNo}`}
                        className="font-semibold text-primary hover:underline"
                      >
                        {invoice.invoiceNo}
                      </Link>
                    </td>
                    <td className="px-5 py-3 text-on-surface">{invoice.client.name}</td>
                    <td className="px-5 py-3 text-on-surface-variant">
                      {invoice.projects.map((p) => p.name).join(', ') || '—'}
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">{formatDate(invoice.invoiceDate)}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{formatDate(invoice.dueDate)}</td>
                    <td className="px-5 py-3 font-semibold text-on-surface">{formatInr(invoice.grandTotal)}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{formatInr(invoice.balanceDue)}</td>
                    <td className="px-5 py-3">
                      <Badge status={invoice.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <TableFooter
          total={total}
          rangeStart={rangeStart}
          rangeEnd={rangeEnd}
          noun="invoices"
          page={currentPage}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </Card>

      {showCreate && can.createInvoice && <InvoiceFormModal initialClientId={createForClientId} onClose={() => setShowCreate(false)} />}
    </div>
  )
}

export default InvoicesPage
