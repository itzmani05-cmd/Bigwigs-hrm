import { Briefcase, Building2, Globe, Hash, Mail, MapPin, Phone, User } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import Avatar from '../../components/ui/Avatar'
import MiniRecordTable from '../../components/ui/MiniRecordTable'
import { EmptyState } from '../../components/ui/States'
import InvoiceBreadcrumb from '../../components/invoiceBilling/InvoiceBreadcrumb'
import SectionHeader, { ViewAllLink } from '../../components/invoiceBilling/SectionHeader'
import { formatInr, mockClients } from '../../lib/invoiceMockData'

const DETAIL_TABS = ['Overview', 'Projects', 'Invoices', 'Payments', 'Notes'] as const
type DetailTab = (typeof DETAIL_TABS)[number]

const ClientDetailPage = () => {
  const { clientId } = useParams<{ clientId: string }>()
  const [tab, setTab] = useState<DetailTab>('Overview')

  const client = mockClients.find((c) => String(c.id) === clientId)

  if (!client) {
    return (
      <div className="space-y-6">
        <InvoiceBreadcrumb trail={[{ label: 'Clients', to: '/invoice-billing/clients' }, 'Not found']} />
        <Card className="flex flex-col items-center gap-2 px-5 py-14 text-center">
          <p className="text-body-semibold text-on-surface">Client not found</p>
          <p className="text-caption text-on-surface-variant">This client may have been removed.</p>
          <Link to="/invoice-billing/clients" className="mt-2 text-sm font-semibold text-primary hover:underline">
            Back to Clients
          </Link>
        </Card>
      </div>
    )
  }

  const infoRows: { icon: typeof User; label: string; value: string }[] = [
    { icon: User, label: 'Contact Person', value: client.contactPerson },
    { icon: Mail, label: 'Email', value: client.email },
    { icon: Phone, label: 'Phone', value: client.phone },
    { icon: Building2, label: 'Company', value: client.name },
    { icon: Briefcase, label: 'Industry', value: client.industry },
    { icon: Globe, label: 'Website', value: client.website },
    { icon: MapPin, label: 'Location', value: client.location },
    { icon: Hash, label: 'GSTIN', value: client.gstin },
  ]

  return (
    <div className="space-y-6">
      <InvoiceBreadcrumb trail={[{ label: 'Clients', to: '/invoice-billing/clients' }, client.name]} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-3">
          <Avatar name={client.name} seed={client.id} size="lg" />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-page-title text-on-surface">{client.name}</h1>
              <Badge status={client.status} />
            </div>
            <p className="text-sm text-on-surface-variant">{client.industryLabel}</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            className="rounded-lg border border-border-base bg-surface-container-lowest px-4 py-2 text-sm font-semibold text-on-surface"
          >
            Edit
          </button>
          <button
            type="button"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
          >
            Create Invoice
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4 overflow-x-auto border-b border-border-base text-sm">
        {DETAIL_TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`shrink-0 border-b-2 pb-3 font-semibold transition-colors ${
              tab === t ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab !== 'Overview' ? (
        <Card>
          <EmptyState message={`No ${tab.toLowerCase()} to show yet.`} />
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
          <Card className="lg:col-span-8">
            <h2 className="text-section-heading text-on-surface">Client Information</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {infoRows.map((row) => (
                <div key={row.label} className="flex items-start gap-2.5">
                  <row.icon size={16} className="mt-0.5 shrink-0 text-on-surface-variant" />
                  <div className="min-w-0">
                    <p className="text-xs text-on-surface-variant">{row.label}</p>
                    <p className="truncate text-sm font-medium text-on-surface">{row.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="lg:col-span-4">
            <h2 className="text-section-heading text-on-surface">Stats</h2>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-on-surface-variant">Total Projects</p>
                <p className="text-lg font-bold text-on-surface">{client.projects}</p>
              </div>
              <div>
                <p className="text-xs text-on-surface-variant">Total Invoices</p>
                <p className="text-lg font-bold text-on-surface">{client.totalInvoices}</p>
              </div>
              <div>
                <p className="text-xs text-on-surface-variant">Total Billed</p>
                <p className="text-lg font-bold text-on-surface">{formatInr(client.totalBilled)}</p>
              </div>
              <div>
                <p className="text-xs text-on-surface-variant">Outstanding</p>
                <p className={`text-lg font-bold ${client.outstanding > 0 ? 'text-danger-text' : 'text-on-surface'}`}>
                  {formatInr(client.outstanding)}
                </p>
              </div>
            </div>
          </Card>

          <Card className="lg:col-span-4">
            <h2 className="text-section-heading text-on-surface">Billing Address</h2>
            <p className="mt-3 text-sm text-on-surface-variant">
              {client.billingAddressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </Card>

          <Card className="lg:col-span-8">
            <SectionHeader title="Recent Invoices" action={<ViewAllLink to="/invoice-billing/invoices" />} />
            <div className="mt-3 overflow-x-auto">
              <MiniRecordTable
                rows={client.recentInvoices}
                rowKey={(invoice) => invoice.invoiceNo}
                emptyMessage="No invoices yet."
                columns={[
                  { header: 'Invoice No', render: (i) => i.invoiceNo, className: 'font-semibold text-on-surface' },
                  { header: 'Date', render: (i) => i.date },
                  { header: 'Amount', render: (i) => formatInr(i.amount) },
                  { header: 'Status', render: (i) => <Badge status={i.status} /> },
                ]}
              />
            </div>
            <div className="mt-4 flex items-center gap-2 border-t border-border-base pt-4">
              <Link
                to="/invoice-billing/invoices"
                className="flex-1 rounded-lg border border-border-base bg-surface-container-lowest px-4 py-2 text-center text-sm font-semibold text-on-surface"
              >
                View All Invoices
              </Link>
              <button
                type="button"
                className="flex-1 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
              >
                Create Invoice
              </button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

export default ClientDetailPage
