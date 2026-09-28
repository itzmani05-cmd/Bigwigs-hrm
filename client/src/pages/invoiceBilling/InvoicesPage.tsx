import { CalendarDays, CreditCard, Download, FileText, Hourglass, IndianRupee, MoreHorizontal, Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import TrendStatCard from '../../components/ui/TrendStatCard'
import TableFooter from '../../components/ui/TableFooter'
import InvoiceBreadcrumb from '../../components/invoiceBilling/InvoiceBreadcrumb'
import InvoiceFilterBar, { selectClass } from '../../components/invoiceBilling/InvoiceFilterBar'
import { EmptyState } from '../../components/ui/States'
import { formatInr, invoiceRecordStatusCounts, mockInvoiceRecords, type InvoiceRecordStatus } from '../../lib/invoiceMockData'

const PAGE_SIZE = 10

const STATUS_TABS: { label: string; value: '' | InvoiceRecordStatus }[] = [
  { label: 'All Invoices', value: '' },
  { label: 'Draft', value: 'DRAFT' },
  { label: 'Sent', value: 'SENT' },
  { label: 'Partially Paid', value: 'PARTIALLY_PAID' },
  { label: 'Paid', value: 'PAID' },
  { label: 'Overdue', value: 'OVERDUE' },
]

const InvoicesPage = () => {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<'' | InvoiceRecordStatus>('')
  const [client, setClient] = useState('')
  const [page, setPage] = useState(1)

  const clientOptions = useMemo(() => Array.from(new Set(mockInvoiceRecords.map((i) => i.client))).sort(), [])
  const hasFilters = Boolean(search || status || client)

  const filtered = useMemo(
    () =>
      mockInvoiceRecords.filter((invoice) => {
        const q = search.trim().toLowerCase()
        const matchesSearch = q
          ? invoice.invoiceNo.toLowerCase().includes(q) ||
            invoice.client.toLowerCase().includes(q) ||
            invoice.project.toLowerCase().includes(q)
          : true
        const matchesStatus = status ? invoice.status === status : true
        const matchesClient = client ? invoice.client === client : true
        return matchesSearch && matchesStatus && matchesClient
      }),
    [search, status, client],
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
    setClient('')
    setPage(1)
  }

  const selectTab = (value: '' | InvoiceRecordStatus) => {
    setStatus(value)
    setPage(1)
  }

  const totalAmount = mockInvoiceRecords.reduce((sum, i) => sum + i.amount, 0)
  const paidAmount = mockInvoiceRecords.reduce((sum, i) => sum + i.amountPaid, 0)
  const outstanding = totalAmount - paidAmount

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
            className="flex items-center gap-1.5 rounded-lg border border-border-base bg-surface-container-lowest px-3.5 py-2 text-sm font-semibold text-on-surface"
          >
            <Download size={16} className="text-on-surface-variant" />
            Export
          </button>
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
          >
            <Plus size={16} />
            Create Invoice
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <TrendStatCard
          icon={FileText}
          tone="primary"
          label="Total Invoices"
          value={`${mockInvoiceRecords.length}`}
          trendDirection="up"
          trendValue="12%"
          note="vs last month"
        />
        <TrendStatCard
          icon={IndianRupee}
          tone="warning"
          label="Total Amount"
          value={formatInr(totalAmount)}
          trendDirection="up"
          trendValue="18%"
          note="vs last month"
        />
        <TrendStatCard
          icon={CreditCard}
          tone="info"
          label="Paid Amount"
          value={formatInr(paidAmount)}
          trendDirection="up"
          trendValue="22%"
          note="vs last month"
        />
        <TrendStatCard
          icon={Hourglass}
          tone="danger"
          label="Outstanding"
          value={formatInr(outstanding)}
          trendDirection="up"
          trendValue="8%"
          note="vs last month"
        />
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
          onChange={(event) => selectTab(event.target.value as '' | InvoiceRecordStatus)}
          className={selectClass}
        >
          <option value="">All Status</option>
          {STATUS_TABS.filter((t) => t.value).map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        <select
          value={client}
          onChange={(event) => {
            setClient(event.target.value)
            setPage(1)
          }}
          className={selectClass}
        >
          <option value="">All Clients</option>
          {clientOptions.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
        <button type="button" className={`${selectClass} flex items-center gap-2`}>
          <CalendarDays size={14} className="text-on-surface-variant" />
          This Year
        </button>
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
            {t.label} ({t.value ? (invoiceRecordStatusCounts[t.value] ?? 0) : mockInvoiceRecords.length})
          </button>
        ))}
      </div>

      <Card className="p-0">
        {pageItems.length === 0 ? (
          <EmptyState message="No invoices found." />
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
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {pageItems.map((invoice, index) => (
                  <tr key={invoice.invoiceNo} className="transition-colors hover:bg-surface-container-low">
                    <td className="px-5 py-3 text-on-surface-variant">{(currentPage - 1) * PAGE_SIZE + index + 1}</td>
                    <td className="px-5 py-3">
                      <Link
                        to={`/invoice-billing/invoices/${invoice.invoiceNo}`}
                        className="font-semibold text-primary hover:underline"
                      >
                        {invoice.invoiceNo}
                      </Link>
                    </td>
                    <td className="px-5 py-3 text-on-surface">{invoice.client}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{invoice.project}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{invoice.invoiceDate}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{invoice.dueDate}</td>
                    <td className="px-5 py-3 font-semibold text-on-surface">{formatInr(invoice.amount)}</td>
                    <td className="px-5 py-3">
                      <Badge status={invoice.status} />
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button
                        type="button"
                        className="rounded-md p-1.5 text-on-surface-variant transition hover:bg-surface-container-low hover:text-on-surface"
                        aria-label="Row actions"
                      >
                        <MoreHorizontal size={16} />
                      </button>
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
    </div>
  )
}

export default InvoicesPage
