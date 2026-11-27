import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { CreditCard, Download, Plus } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Card } from '@/shared/components/ui/Card'
import Badge from '@/shared/components/ui/Badge'
import { buttonClass } from '@/shared/components/ui/Button'
import type { FilterChip } from '@/shared/components/ui/FilterBar'
import {
  tableBusyClass,
  tableClass,
  tableFrameClass,
  tbodyClass,
  tdClass,
  thClass,
  theadClass,
} from '@/shared/components/ui/tableStyles'
import TableFooter from '@/shared/components/ui/TableFooter'
import InvoiceFilterBar from '@/features/invoiceBilling/components/InvoiceFilterBar'
import RecordPaymentModal from '@/features/invoiceBilling/components/RecordPaymentModal'
import { useBillingAccess } from '@/features/invoiceBilling/hooks/useBillingAccess'
import { EmptyState, ErrorState, emptyActionClass, emptyLinkClass } from '@/shared/components/ui/States'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import { getApiErrorMessage, toastApiError } from '@/shared/api/client'
import {
  PAYMENT_METHOD_LABEL,
  downloadCsv,
  fetchClientOptions,
  fetchPayments,
  formatInr,
  todayKey,
  type PaymentMethod,
  type PaymentStatus,
} from '@/features/invoiceBilling/api/billing'
import { formatDate } from '@/shared/utils/format'
import PageHeader from '@/shared/components/ui/PageHeader'
import { PaymentDetailPanel } from '@/features/invoiceBilling/components/PaymentDetailPanel'
import { STATUS_LABEL, selectClass, statusBadge } from '@/features/invoiceBilling/utils/paymentStatus'

const PAGE_SIZE = 10
const SEARCH_DEBOUNCE_MS = 300

const PaymentsPage = () => {
  const [searchParams] = useSearchParams()
  const can = useBillingAccess()
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [status, setStatus] = useState<'' | PaymentStatus>('')
  const [method, setMethod] = useState<'' | PaymentMethod>('')
  // A client page links here with ?clientId=… to list that client's payments.
  const [clientId, setClientId] = useState(searchParams.get('clientId') ?? '')
  const [page, setPage] = useState(1)
  const [selectedNo, setSelectedNo] = useState<string | null>(null)
  const [showRecord, setShowRecord] = useState(false)
  const [exporting, setExporting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), SEARCH_DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [search])

  const filters = {
    search: debouncedSearch || undefined,
    status: status || undefined,
    method: method || undefined,
    clientId: clientId || undefined,
  }

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: ['payments', 'list', { ...filters, page }],
    queryFn: () => fetchPayments({ ...filters, page, limit: PAGE_SIZE }),
    placeholderData: keepPreviousData,
  })
  const { data: clients = [] } = useQuery({
    queryKey: ['clients', 'options', 'all'],
    queryFn: () => fetchClientOptions(false),
    enabled: can.readClients,
  })

  const hasFilters = Boolean(search || status || method || clientId)
  const items = data?.items ?? []
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const rangeStart = total === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1
  const rangeEnd = Math.min(currentPage * PAGE_SIZE, total)

  // Show the first row until the user picks one.
  const activeNo = selectedNo ?? items[0]?.paymentNo ?? null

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
  if (status)
    filterChips.push({
      label: `Status: ${STATUS_LABEL[status]}`,
      onRemove: () => {
        setStatus('')
        setPage(1)
      },
    })
  if (method)
    filterChips.push({
      label: `Method: ${PAYMENT_METHOD_LABEL[method] ?? method}`,
      onRemove: () => {
        setMethod('')
        setPage(1)
      },
    })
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
    setMethod('')
    setClientId('')
    setPage(1)
  }

  const exportCsv = async () => {
    setExporting(true)
    try {
      await downloadCsv('/payments/export', filters, `payments-${todayKey()}.csv`)
    } catch (err) {
      toastApiError(err, 'Could not export payments.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="space-y-4">
      <PageHeader
        title="Payments"
        subtitle="Track all client payments, manage receivables and reconcile invoices."
        actions={
          <>
            <button type="button" onClick={exportCsv} disabled={exporting} className={buttonClass('secondary')}>
              <Download size={16} className="text-on-surface-variant" />
              {exporting ? 'Exporting...' : 'Export'}
            </button>
            {can.createPayment && (
              <button type="button" onClick={() => setShowRecord(true)} className={buttonClass()}>
                <Plus size={16} />
                Record Payment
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
        searchPlaceholder="Search by client, payment no, reference, invoice no..."
        onReset={resetFilters}
        hasFilters={hasFilters}
        chips={filterChips}
        compact
      >
        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value as '' | PaymentStatus)
            setPage(1)
          }}
          aria-label="Status"
          className={selectClass}
        >
          <option value="">All Status</option>
          {Object.entries(STATUS_LABEL).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <select
          value={method}
          onChange={(event) => {
            setMethod(event.target.value as '' | PaymentMethod)
            setPage(1)
          }}
          aria-label="Method"
          className={selectClass}
        >
          <option value="">All Methods</option>
          {Object.entries(PAYMENT_METHOD_LABEL).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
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
      </InvoiceFilterBar>

      {error && <ErrorState message={getApiErrorMessage(error, 'Could not load payments.')} />}

      <div className="grid grid-cols-1 items-start gap-gutter lg:grid-cols-12">
        <div className="flex flex-col gap-gutter lg:col-span-8">
          <div className={`${tableFrameClass} transition-opacity ${isFetching && !isLoading ? tableBusyClass : ''}`}>
            {isLoading ? (
              <TableSkeleton columns={5} rows={8} label="Loading payments" />
            ) : items.length === 0 ? (
              hasFilters ? (
                <EmptyState
                  message="No payments match these filters."
                  hint="Try a different search, or clear the filters."
                  action={
                    <button type="button" onClick={resetFilters} className={emptyLinkClass}>
                      Clear filters
                    </button>
                  }
                />
              ) : (
                <EmptyState
                  message="No payments yet."
                  hint="Record a payment when a client pays an invoice."
                  action={
                    can.createPayment ? (
                      <button type="button" onClick={() => setShowRecord(true)} className={emptyActionClass}>
                        Record payment
                      </button>
                    ) : undefined
                  }
                />
              )
            ) : (
              <>
                {/* Below desktop width: one tappable card per payment instead of a cut-off table. */}
                <ul className="divide-y divide-border-base xl:hidden">
                  {items.map((payment) => {
                    const badge = statusBadge(payment.status)
                    return (
                      <li
                        key={payment.id}
                        onClick={() => setSelectedNo(payment.paymentNo)}
                        className={`cursor-pointer px-4 py-3 transition-colors hover:bg-surface-container-low ${activeNo === payment.paymentNo ? 'bg-primary/5' : ''}`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-semibold tabular-nums text-on-surface">{payment.paymentNo}</p>
                            <p className="text-xs tabular-nums text-on-surface-variant">
                              {formatDate(payment.paymentDate)}
                            </p>
                          </div>
                          <Badge status={badge.status} label={badge.label} />
                        </div>
                        <p className="mt-1 truncate text-sm text-on-surface">{payment.client.name}</p>
                        <p className="truncate text-xs text-on-surface-variant">
                          {payment.allocations.map((a) => a.invoiceNo).join(', ') || 'Not applied yet'}
                          {payment.allocations.length > 0 && payment.unallocatedAmount > 0 && (
                            <span className="text-warning-text">
                              {' '}
                              · {formatInr(payment.unallocatedAmount)} unapplied
                            </span>
                          )}
                        </p>
                        <div className="mt-1.5 flex items-baseline justify-between gap-3 text-xs">
                          <span className="text-on-surface-variant">
                            {PAYMENT_METHOD_LABEL[payment.method] ?? payment.method}
                            {payment.referenceNo ? ` · ${payment.referenceNo}` : ''}
                          </span>
                          <span className="text-sm font-semibold tabular-nums text-on-surface">
                            {formatInr(payment.amount)}
                          </span>
                        </div>
                      </li>
                    )
                  })}
                </ul>
                <div className="hidden overflow-x-auto table-scroll xl:block">
                  <table className={tableClass}>
                    <thead className={theadClass}>
                      <tr>
                        <th className={thClass}>Payment</th>
                        <th className={thClass}>Client / Invoices</th>
                        <th className={thClass}>Method</th>
                        <th className={`${thClass} text-right`}>Amount</th>
                        <th className={thClass}>Status</th>
                      </tr>
                    </thead>
                    <tbody className={tbodyClass}>
                      {items.map((payment) => {
                        const badge = statusBadge(payment.status)
                        return (
                          <tr
                            key={payment.id}
                            onClick={() => setSelectedNo(payment.paymentNo)}
                            className={`cursor-pointer transition-colors hover:bg-surface-container-low ${
                              activeNo === payment.paymentNo ? 'bg-primary/5' : ''
                            }`}
                          >
                            <td className={`${tdClass} whitespace-nowrap`}>
                              <p className="font-semibold tabular-nums text-on-surface">{payment.paymentNo}</p>
                              <p className="text-xs tabular-nums text-on-surface-variant">
                                {formatDate(payment.paymentDate)}
                              </p>
                            </td>
                            <td className={`${tdClass} max-w-[240px]`}>
                              <p className="truncate text-on-surface">{payment.client.name}</p>
                              <p className="truncate text-xs text-on-surface-variant">
                                {payment.allocations.map((a) => a.invoiceNo).join(', ') || 'Not applied yet'}
                                {payment.allocations.length > 0 && payment.unallocatedAmount > 0 && (
                                  <span className="text-warning-text">
                                    {' '}
                                    · {formatInr(payment.unallocatedAmount)} unapplied
                                  </span>
                                )}
                              </p>
                            </td>
                            <td className={`${tdClass} whitespace-nowrap`}>
                              <p className="text-on-surface">
                                {PAYMENT_METHOD_LABEL[payment.method] ?? payment.method}
                              </p>
                              {payment.referenceNo && (
                                <p className="font-mono text-xs tabular-nums text-on-surface-variant">
                                  {payment.referenceNo}
                                </p>
                              )}
                            </td>
                            <td
                              className={`${tdClass} whitespace-nowrap text-right font-semibold tabular-nums text-on-surface`}
                            >
                              {formatInr(payment.amount)}
                            </td>
                            <td className={tdClass}>
                              <Badge status={badge.status} label={badge.label} />
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            <TableFooter
              total={total}
              rangeStart={rangeStart}
              rangeEnd={rangeEnd}
              noun="payments"
              page={currentPage}
              totalPages={totalPages}
              onPageChange={setPage}
              compact
            />
          </div>
        </div>

        <div className="lg:sticky lg:top-4 lg:col-span-4">
          {activeNo ? (
            <PaymentDetailPanel key={activeNo} paymentNo={activeNo} onDeleted={() => setSelectedNo(null)} />
          ) : (
            <Card className="flex flex-col items-center justify-center gap-2 px-5 py-14 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-container-high text-on-surface-variant">
                <CreditCard size={20} />
              </span>
              <p className="text-body-semibold text-on-surface">No payment selected</p>
              <p className="max-w-[220px] text-caption text-on-surface-variant">
                Select a payment from the list to view its details.
              </p>
            </Card>
          )}
        </div>
      </div>

      {showRecord && can.createPayment && (
        <RecordPaymentModal
          initialClientId={clientId || undefined}
          onClose={() => setShowRecord(false)}
          onRecorded={(payment) => setSelectedNo(payment.paymentNo)}
        />
      )}
    </div>
  )
}

export default PaymentsPage
