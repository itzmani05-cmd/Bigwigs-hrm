import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { Download, Plus } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { buttonClass } from '@/shared/components/ui/Button'
import Tabs from '@/shared/components/ui/Tabs'
import type { FilterChip } from '@/shared/components/ui/FilterBar'
import {
  tableBusyClass,
  tableClass,
  tableFrameClass,
  tbodyClass,
  tdClass,
  thClass,
  theadClass,
  trClass,
} from '@/shared/components/ui/tableStyles'
import Badge from '@/shared/components/ui/Badge'
import TableFooter from '@/shared/components/ui/TableFooter'
import InvoiceFilterBar, { selectClass as baseSelectClass } from '@/features/invoiceBilling/components/InvoiceFilterBar'
import InvoiceFormModal from '@/features/invoiceBilling/components/InvoiceFormModal'
import { useBillingAccess } from '@/features/invoiceBilling/hooks/useBillingAccess'
import { EmptyState, ErrorState, emptyActionClass, emptyLinkClass } from '@/shared/components/ui/States'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import { getApiErrorMessage, toastApiError } from '@/shared/api/client'
import {
  INVOICES_QUERY_KEY,
  downloadCsv,
  fetchClientOptions,
  fetchInvoices,
  formatInr,
  todayKey,
  type InvoiceStatus,
} from '@/features/invoiceBilling/api/billing'
import { formatDate } from '@/shared/utils/format'
import PageHeader from '@/shared/components/ui/PageHeader'

const PAGE_SIZE = 10
const SEARCH_DEBOUNCE_MS = 300

const selectClass = `${baseSelectClass} min-w-[9.5rem] flex-1 sm:flex-none`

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

  const statusLabel = STATUS_TABS.find((tab) => tab.value === status)?.label
  const clientName = clients.find((client) => client.id === clientId)?.name
  const filterChips: FilterChip[] = []
  if (search)
    filterChips.push({
      label: `Search: ${search}`,
      onRemove: () => {
        setSearch('')
        setDebouncedSearch('')
        setPage(1)
      },
    })
  if (status && statusLabel) filterChips.push({ label: `Status: ${statusLabel}`, onRemove: () => selectTab('') })
  if (clientId && clientName)
    filterChips.push({
      label: `Client: ${clientName}`,
      onRemove: () => {
        setClientId('')
        setPage(1)
      },
    })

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
    <div className="space-y-4">
      <PageHeader
        title="Invoices"
        subtitle="Create, manage and track all your client invoices."
        actions={
          <>
            <button type="button" onClick={exportCsv} disabled={exporting} className={buttonClass('secondary')}>
              <Download size={16} className="text-on-surface-variant" />
              {exporting ? 'Exporting...' : 'Export'}
            </button>
            {can.createInvoice && (
              <button type="button" onClick={() => setShowCreate(true)} className={buttonClass()}>
                <Plus size={16} />
                Create Invoice
              </button>
            )}
          </>
        }
      />

      <InvoiceFilterBar
        searchValue={search}
        onSearchChange={(value) => {
          setSearch(value)
          setPage(1)
        }}
        searchPlaceholder="Search by invoice no, client, project..."
        onReset={resetFilters}
        hasFilters={hasFilters}
        chips={filterChips}
        compact
      >
        <select
          value={status}
          onChange={(event) => selectTab(event.target.value as '' | InvoiceStatus)}
          aria-label="Status"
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
            aria-label="Client"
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

      <Tabs
        tabs={STATUS_TABS.map((t) => ({
          id: t.value,
          label: `${t.label} (${data?.statusCounts[t.value || 'ALL'] ?? 0})`,
        }))}
        value={status}
        onChange={selectTab}
      />

      {error && <ErrorState message={getApiErrorMessage(error, 'Could not load invoices.')} />}

      <div className={`${tableFrameClass} transition-opacity ${isFetching && !isLoading ? tableBusyClass : ''}`}>
        {isLoading ? (
          <TableSkeleton columns={7} rows={8} label="Loading invoices" />
        ) : items.length === 0 ? (
          hasFilters ? (
            <EmptyState
              message="No invoices match these filters."
              hint="Try a different search, or clear the filters."
              action={
                <button type="button" onClick={resetFilters} className={emptyLinkClass}>
                  Clear filters
                </button>
              }
            />
          ) : (
            <EmptyState
              message="No invoices yet."
              hint="Create an invoice for a client to start tracking what you are owed."
              action={
                can.createInvoice ? (
                  <button type="button" onClick={() => setShowCreate(true)} className={emptyActionClass}>
                    Create invoice
                  </button>
                ) : undefined
              }
            />
          )
        ) : (
          <>
            {/* Below desktop width: one card per invoice instead of a cut-off table. */}
            <ul className="divide-y divide-border-base lg:hidden">
              {items.map((invoice) => (
                <li key={invoice.id} className="px-4 py-3">
                  <div className="flex items-start justify-between gap-3">
                    <Link
                      to={`/invoice-billing/invoices/${invoice.invoiceNo}`}
                      className="font-semibold text-primary hover:underline"
                    >
                      {invoice.invoiceNo}
                    </Link>
                    <Badge status={invoice.status} />
                  </div>
                  <p className="mt-0.5 text-sm text-on-surface">{invoice.client.name}</p>
                  <p className="text-xs text-on-surface-variant">
                    {invoice.projects.map((p) => p.name).join(', ') || '—'}
                  </p>
                  <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-xs tabular-nums">
                    <div>
                      <dt className="text-on-surface-variant">Amount</dt>
                      <dd className="font-semibold text-on-surface">{formatInr(invoice.grandTotal)}</dd>
                    </div>
                    <div>
                      <dt className="text-on-surface-variant">Balance due</dt>
                      <dd className="text-on-surface">{formatInr(invoice.balanceDue)}</dd>
                    </div>
                    <div>
                      <dt className="text-on-surface-variant">Invoice date</dt>
                      <dd className="text-on-surface">{formatDate(invoice.invoiceDate)}</dd>
                    </div>
                    <div>
                      <dt className="text-on-surface-variant">Due date</dt>
                      <dd className="text-on-surface">{formatDate(invoice.dueDate)}</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ul>
            <div className="hidden overflow-x-auto table-scroll lg:block">
              <table className={tableClass}>
                <thead className={theadClass}>
                  <tr>
                    <th className={`${thClass} w-12`}>#</th>
                    <th className={thClass}>Invoice No</th>
                    <th className={thClass}>Client / Project</th>
                    <th className={thClass}>Invoice Date</th>
                    <th className={thClass}>Due Date</th>
                    <th className={`${thClass} text-right`}>Amount</th>
                    <th className={`${thClass} text-right`}>Balance Due</th>
                    <th className={thClass}>Status</th>
                  </tr>
                </thead>
                <tbody className={tbodyClass}>
                  {items.map((invoice, index) => (
                    <tr key={invoice.id} className={trClass}>
                      <td className={`${tdClass} tabular-nums text-on-surface-variant`}>
                        {(currentPage - 1) * PAGE_SIZE + index + 1}
                      </td>
                      <td className={`${tdClass} whitespace-nowrap`}>
                        <Link
                          to={`/invoice-billing/invoices/${invoice.invoiceNo}`}
                          className="font-semibold tabular-nums text-primary hover:underline"
                        >
                          {invoice.invoiceNo}
                        </Link>
                      </td>
                      <td className={tdClass}>
                        <div className="text-on-surface">{invoice.client.name}</div>
                        <div className="text-xs text-on-surface-variant">
                          {invoice.projects.map((p) => p.name).join(', ') || '—'}
                        </div>
                      </td>
                      <td className={`${tdClass} whitespace-nowrap tabular-nums text-on-surface-variant`}>
                        {formatDate(invoice.invoiceDate)}
                      </td>
                      <td className={`${tdClass} whitespace-nowrap tabular-nums text-on-surface-variant`}>
                        {formatDate(invoice.dueDate)}
                      </td>
                      <td
                        className={`${tdClass} whitespace-nowrap text-right font-semibold tabular-nums text-on-surface`}
                      >
                        {formatInr(invoice.grandTotal)}
                      </td>
                      <td className={`${tdClass} whitespace-nowrap text-right tabular-nums text-on-surface-variant`}>
                        {formatInr(invoice.balanceDue)}
                      </td>
                      <td className={tdClass}>
                        <Badge status={invoice.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        <TableFooter
          total={total}
          rangeStart={rangeStart}
          rangeEnd={rangeEnd}
          noun="invoices"
          page={currentPage}
          totalPages={totalPages}
          onPageChange={setPage}
          compact
        />
      </div>

      {showCreate && can.createInvoice && (
        <InvoiceFormModal initialClientId={createForClientId} onClose={() => setShowCreate(false)} />
      )}
    </div>
  )
}

export default InvoicesPage
