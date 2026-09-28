import { CalendarDays, Clock3, CreditCard, FileText, MoreHorizontal, Plus, Users } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Card } from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import TrendStatCard from '../../components/ui/TrendStatCard'
import MiniRecordTable from '../../components/ui/MiniRecordTable'
import TableFooter from '../../components/ui/TableFooter'
import InvoiceBreadcrumb from '../../components/invoiceBilling/InvoiceBreadcrumb'
import InvoiceFilterBar, { selectClass } from '../../components/invoiceBilling/InvoiceFilterBar'
import SectionHeader, { ViewAllLink } from '../../components/invoiceBilling/SectionHeader'
import { EmptyState } from '../../components/ui/States'
import { formatInr, mockPayments, paymentMethods, type MockPayment, type PaymentStatus } from '../../lib/invoiceMockData'

const PAGE_SIZE = 10

const STATUS_OPTIONS: PaymentStatus[] = ['COMPLETED', 'PENDING', 'FAILED']

const paymentStatusBadge = (status: PaymentStatus) => {
  if (status === 'COMPLETED') return { status: 'PAID', label: 'Completed' }
  if (status === 'PENDING') return { status: 'PENDING', label: 'Pending' }
  return { status: 'REJECTED', label: 'Failed' }
}

const PaymentDetailPanel = ({ payment }: { payment: MockPayment }) => {
  const badge = paymentStatusBadge(payment.status)
  const invoiceAmount = payment.amount
  const totalPaid = payment.status === 'COMPLETED' ? payment.amount : 0
  const balanceDue = invoiceAmount - totalPaid
  const progressPct = invoiceAmount === 0 ? 0 : Math.round((totalPaid / invoiceAmount) * 100)

  const clientHistory = useMemo(
    () => mockPayments.filter((p) => p.client === payment.client).slice(0, 3),
    [payment.client],
  )

  return (
    <div className="flex flex-col gap-gutter">
      <Card>
        <div className="flex items-center justify-between">
          <h2 className="text-section-heading text-on-surface">Payment Details</h2>
          <Badge status={badge.status} label={badge.label} />
        </div>
        <dl className="mt-4 space-y-3 text-sm">
          {[
            ['Transaction ID', payment.transactionId],
            ['Invoice No', payment.invoiceNo],
            ['Client', payment.client],
            ['Payment Date', payment.paymentDate],
            ['Payment Method', payment.method],
            ['Reference No', payment.referenceNo],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-3">
              <dt className="text-on-surface-variant">{label}</dt>
              <dd className={`truncate font-medium ${label === 'Invoice No' ? 'text-primary' : 'text-on-surface'}`}>{value}</dd>
            </div>
          ))}
          <div className="flex items-center justify-between gap-3">
            <dt className="text-on-surface-variant">Amount</dt>
            <dd className="font-bold text-on-surface">{formatInr(payment.amount)}</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-on-surface-variant">Status</dt>
            <dd>
              <Badge status={badge.status} label={badge.label} />
            </dd>
          </div>
        </dl>
        <div className="mt-4">
          <p className="text-xs text-on-surface-variant">Notes</p>
          <div className="mt-1.5 rounded-lg bg-surface-container-high px-3 py-2.5 text-sm text-on-surface">{payment.notes}</div>
        </div>
      </Card>

      <Card>
        <h2 className="text-section-heading text-on-surface">Invoice Amount vs Paid</h2>
        <div className="mt-3 flex items-center gap-3">
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-surface-container-high">
            <div className="h-full rounded-full bg-primary" style={{ width: `${progressPct}%` }} />
          </div>
          <span className="shrink-0 text-sm font-semibold text-on-surface">{progressPct}%</span>
        </div>
        <div className="mt-4 space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-on-surface-variant">Invoice Amount</span>
            <span className="font-semibold text-on-surface">{formatInr(invoiceAmount)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-on-surface-variant">Total Paid</span>
            <span className="font-semibold text-on-surface">{formatInr(totalPaid)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-on-surface-variant">Balance Due</span>
            <span className={`font-semibold ${balanceDue > 0 ? 'text-danger-text' : 'text-on-surface'}`}>{formatInr(balanceDue)}</span>
          </div>
        </div>
      </Card>

      <Card className="p-0">
        <div className="p-5 pb-0">
          <SectionHeader title={`Recent Payments from ${payment.client}`} action={<ViewAllLink />} />
        </div>
        <div className="mt-3 overflow-x-auto px-5 pb-5">
          <MiniRecordTable
            rows={clientHistory}
            rowKey={(p) => p.transactionId}
            columns={[
              { header: 'Date', render: (p) => p.paymentDate },
              { header: 'Invoice No', render: (p) => p.invoiceNo, className: 'font-semibold text-primary' },
              { header: 'Amount', render: (p) => formatInr(p.amount) },
              {
                header: 'Status',
                render: (p) => {
                  const b = paymentStatusBadge(p.status)
                  return <Badge status={b.status} label={b.label} />
                },
              },
            ]}
          />
        </div>
      </Card>
    </div>
  )
}

const PaymentsPage = () => {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<'' | PaymentStatus>('')
  const [method, setMethod] = useState('')
  const [page, setPage] = useState(1)
  const [selectedTxnId, setSelectedTxnId] = useState<string | null>(mockPayments[0]?.transactionId ?? null)

  const hasFilters = Boolean(search || status || method)

  const filtered = useMemo(
    () =>
      mockPayments.filter((payment) => {
        const q = search.trim().toLowerCase()
        const matchesSearch = q
          ? payment.client.toLowerCase().includes(q) ||
            payment.transactionId.toLowerCase().includes(q) ||
            payment.invoiceNo.toLowerCase().includes(q)
          : true
        const matchesStatus = status ? payment.status === status : true
        const matchesMethod = method ? payment.method === method : true
        return matchesSearch && matchesStatus && matchesMethod
      }),
    [search, status, method],
  )

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const rangeStart = total === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1
  const rangeEnd = Math.min(currentPage * PAGE_SIZE, total)
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const resetFilters = () => {
    setSearch('')
    setStatus('')
    setMethod('')
    setPage(1)
  }

  const totalReceived = mockPayments.reduce((sum, p) => sum + p.amount, 0)
  const clientsPaid = new Set(mockPayments.map((p) => p.client)).size

  const selectedPayment = mockPayments.find((p) => p.transactionId === selectedTxnId) ?? mockPayments[0] ?? null

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <InvoiceBreadcrumb trail={['Payments']} />
          <h1 className="mt-1 text-page-title text-on-surface">Payments</h1>
          <p className="mt-1 text-sm text-on-surface-variant">Track all client payments, manage receivables and reconcile invoices.</p>
        </div>
        <button
          type="button"
          className="flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
        >
          <Plus size={16} />
          Record Payment
        </button>
      </div>

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <TrendStatCard
          icon={CreditCard}
          tone="success"
          label="Total Payments Received"
          value={formatInr(totalReceived)}
          trendDirection="up"
          trendValue="18%"
          note="vs last month"
        />
        <TrendStatCard
          icon={FileText}
          tone="info"
          label="Pending Payments"
          value={formatInr(1045000)}
          trendDirection="up"
          trendValue="8%"
          note="vs last month"
          pillTone="down"
        />
        <TrendStatCard
          icon={Clock3}
          tone="warning"
          label="Overdue Payments"
          value={formatInr(525000)}
          trendDirection="up"
          trendValue="25%"
          note="vs last month"
          pillTone="down"
        />
        <TrendStatCard
          icon={Users}
          tone="secondary"
          label="Clients Paid"
          value={`${clientsPaid}`}
          trendDirection="up"
          trendValue="20%"
          note="vs last month"
        />
      </div>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="flex flex-col gap-gutter lg:col-span-8">
          <InvoiceFilterBar
            searchValue={search}
            onSearchChange={(value) => {
              setSearch(value)
              setPage(1)
            }}
            searchPlaceholder="Search by client, transaction ID, invoice no..."
            onReset={resetFilters}
            hasFilters={hasFilters}
          >
            <select
              value={status}
              onChange={(event) => {
                setStatus(event.target.value as '' | PaymentStatus)
                setPage(1)
              }}
              className={selectClass}
            >
              <option value="">All Status</option>
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {paymentStatusBadge(s).label}
                </option>
              ))}
            </select>
            <select
              value={method}
              onChange={(event) => {
                setMethod(event.target.value)
                setPage(1)
              }}
              className={selectClass}
            >
              <option value="">All Methods</option>
              {paymentMethods.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
            <button type="button" className={`${selectClass} flex items-center gap-2`}>
              <CalendarDays size={14} className="text-on-surface-variant" />
              This Month
            </button>
          </InvoiceFilterBar>

          <Card className="p-0">
            {pageItems.length === 0 ? (
              <EmptyState message="No payments found." />
            ) : (
              <div className="overflow-x-auto table-scroll">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
                    <tr>
                      <th className="px-5 py-3">#</th>
                      <th className="px-5 py-3">Payment Date</th>
                      <th className="px-5 py-3">Client</th>
                      <th className="px-5 py-3">Invoice No</th>
                      <th className="px-5 py-3">Amount</th>
                      <th className="px-5 py-3">Method</th>
                      <th className="px-5 py-3">Reference No</th>
                      <th className="px-5 py-3">Status</th>
                      <th className="px-5 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-base">
                    {pageItems.map((payment, index) => {
                      const badge = paymentStatusBadge(payment.status)
                      return (
                        <tr
                          key={payment.transactionId}
                          onClick={() => setSelectedTxnId(payment.transactionId)}
                          className={`cursor-pointer transition-colors hover:bg-surface-container-low ${
                            selectedTxnId === payment.transactionId ? 'bg-primary/5' : ''
                          }`}
                        >
                          <td className="px-5 py-3 text-on-surface-variant">{(currentPage - 1) * PAGE_SIZE + index + 1}</td>
                          <td className="px-5 py-3 text-on-surface-variant">{payment.paymentDate}</td>
                          <td className="px-5 py-3 text-on-surface">{payment.client}</td>
                          <td className="px-5 py-3 font-semibold text-primary">{payment.invoiceNo}</td>
                          <td className="px-5 py-3 font-semibold text-on-surface">{formatInr(payment.amount)}</td>
                          <td className="px-5 py-3 text-on-surface-variant">{payment.method}</td>
                          <td className="px-5 py-3 text-on-surface-variant">{payment.referenceNo}</td>
                          <td className="px-5 py-3">
                            <Badge status={badge.status} label={badge.label} />
                          </td>
                          <td className="px-5 py-3 text-right">
                            <button
                              type="button"
                              onClick={(event) => event.stopPropagation()}
                              className="rounded-md p-1.5 text-on-surface-variant transition hover:bg-surface-container-low hover:text-on-surface"
                              aria-label="Row actions"
                            >
                              <MoreHorizontal size={16} />
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}

            <TableFooter
              total={total}
              rangeStart={rangeStart}
              rangeEnd={rangeEnd}
              noun="payments"
              page={currentPage}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </Card>
        </div>

        <div className="lg:col-span-4">
          {selectedPayment ? (
            <PaymentDetailPanel payment={selectedPayment} />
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
    </div>
  )
}

export default PaymentsPage
