import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { Briefcase, Building2, Globe, Hash, Mail, MapPin, Phone, User } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { Card } from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import Avatar from '../../components/ui/Avatar'
import MiniRecordTable from '../../components/ui/MiniRecordTable'
import { useBillingAccess } from '../../components/invoiceBilling/useBillingAccess'
import { EmptyState, ErrorState } from '../../components/ui/States'
import { DetailPageSkeleton } from '../../components/ui/Skeleton'
import InvoiceBreadcrumb from '../../components/invoiceBilling/InvoiceBreadcrumb'
import SectionHeader, { ViewAllLink } from '../../components/invoiceBilling/SectionHeader'
import ClientFormModal from '../../components/invoiceBilling/ClientFormModal'
import RecordPaymentModal from '../../components/invoiceBilling/RecordPaymentModal'
import { useConfirm } from '../../context/confirmContext'
import { getApiErrorMessage, toastApiError } from '../../lib/api'
import {
  PAYMENT_METHOD_LABEL,
  deleteClient,
  fetchClient,
  formatInr,
  invalidateBilling,
} from '../../lib/billingApi'
import { formatDate } from '../../lib/format'

const DETAIL_TABS = ['Overview', 'Projects', 'Invoices', 'Payments', 'Notes'] as const
type DetailTab = (typeof DETAIL_TABS)[number]

const ClientDetailPage = () => {
  const { clientId = '' } = useParams<{ clientId: string }>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const can = useBillingAccess()
  const [tab, setTab] = useState<DetailTab>('Overview')
  const [showEdit, setShowEdit] = useState(false)
  const [showPayment, setShowPayment] = useState(false)

  const { data: client, isLoading, error } = useQuery({
    queryKey: ['clients', 'detail', clientId],
    queryFn: () => fetchClient(clientId),
    enabled: Boolean(clientId),
    retry: (count, err) => !(axios.isAxiosError(err) && [400, 404].includes(err.response?.status ?? 0)) && count < 2,
  })

  const deleteMutation = useMutation({
    mutationFn: () => deleteClient(clientId),
    onSuccess: () => {
      invalidateBilling(queryClient)
      toast.success('Client deleted')
      navigate('/invoice-billing/clients')
    },
    onError: (err) => toastApiError(err, 'Could not delete the client.'),
  })

  if (isLoading) return <DetailPageSkeleton tiles={4} label="Loading client" />

  if (!client) {
    const notFound = axios.isAxiosError(error) && [400, 404].includes(error.response?.status ?? 0)
    return (
      <div className="space-y-6">
        <InvoiceBreadcrumb trail={[{ label: 'Clients', to: '/invoice-billing/clients' }, 'Not found']} />
        {error && !notFound ? (
          <ErrorState message={getApiErrorMessage(error, 'Could not load this client.')} />
        ) : (
          <Card className="flex flex-col items-center gap-2 px-5 py-14 text-center">
            <p className="text-body-semibold text-on-surface">Client not found</p>
            <p className="text-caption text-on-surface-variant">This client may have been removed.</p>
            <Link to="/invoice-billing/clients" className="mt-2 text-sm font-semibold text-primary hover:underline">
              Back to Clients
            </Link>
          </Card>
        )}
      </div>
    )
  }

  const canDelete = client.totalInvoices === 0 && client.recentInvoices.length === 0 && client.recentPayments.length === 0
  const newInvoiceLink = `/invoice-billing/invoices?new=1&clientId=${client.id}`
  const isActive = client.status === 'ACTIVE'

  const infoRows: { icon: typeof User; label: string; value: string | null }[] = [
    { icon: User, label: 'Contact Person', value: [client.contactPerson, client.contactRole].filter(Boolean).join(' · ') || null },
    { icon: Mail, label: 'Email', value: client.email },
    { icon: Phone, label: 'Phone', value: client.phone },
    { icon: Building2, label: 'Company', value: client.name },
    { icon: Briefcase, label: 'Industry', value: client.industry?.label ?? client.industry?.name ?? null },
    { icon: Globe, label: 'Website', value: client.website },
    { icon: MapPin, label: 'Location', value: client.location },
    { icon: Hash, label: 'GSTIN', value: client.gstin },
  ]

  const invoicesTable = (
    <MiniRecordTable
      rows={client.recentInvoices}
      rowKey={(invoice) => invoice.id}
      emptyMessage="No invoices yet."
      columns={[
        {
          header: 'Invoice No',
          render: (i) => (
            <Link to={`/invoice-billing/invoices/${i.invoiceNo}`} className="text-primary hover:underline">
              {i.invoiceNo}
            </Link>
          ),
          className: 'font-semibold',
        },
        { header: 'Date', render: (i) => formatDate(i.invoiceDate) },
        { header: 'Amount', render: (i) => formatInr(i.grandTotal) },
        { header: 'Balance', render: (i) => formatInr(i.balanceDue) },
        { header: 'Status', render: (i) => <Badge status={i.status} /> },
      ]}
    />
  )

  const paymentsTable = (
    <MiniRecordTable
      rows={client.recentPayments}
      rowKey={(payment) => payment.id}
      emptyMessage="No payments yet."
      columns={[
        { header: 'Payment No', render: (p) => p.paymentNo, className: 'font-semibold text-on-surface' },
        { header: 'Date', render: (p) => formatDate(p.paymentDate) },
        { header: 'Method', render: (p) => PAYMENT_METHOD_LABEL[p.method] ?? p.method },
        { header: 'Amount', render: (p) => formatInr(p.amount) },
        { header: 'Status', render: (p) => <Badge status={p.status} /> },
      ]}
    />
  )

  return (
    <div className="space-y-6">
      <InvoiceBreadcrumb trail={[{ label: 'Clients', to: '/invoice-billing/clients' }, client.name]} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-3">
          <Avatar name={client.name} size="lg" />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-page-title text-on-surface">{client.name}</h1>
              <Badge status={client.status} />
            </div>
            {client.industry && <p className="text-sm text-on-surface-variant">{client.industry.label || client.industry.name}</p>}
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {canDelete && can.deleteClient && (
            <button
              type="button"
              onClick={async () => {
                const ok = await confirm({
                  title: `Delete ${client.name}?`,
                  message: 'The client will be removed permanently and unlinked from its projects. This cannot be undone.',
                  confirmLabel: 'Delete Client',
                })
                if (ok) deleteMutation.mutate()
              }}
              disabled={deleteMutation.isPending}
              className="rounded-lg border border-danger/30 px-4 py-2 text-sm font-semibold text-danger-text transition hover:bg-danger/10 disabled:opacity-50"
            >
              Delete
            </button>
          )}
          {can.updateClient && (
            <button
              type="button"
              onClick={() => setShowEdit(true)}
              className="rounded-lg border border-border-base bg-surface-container-lowest px-4 py-2 text-sm font-semibold text-on-surface"
            >
              Edit
            </button>
          )}
          {can.createPayment && (
            <button
              type="button"
              onClick={() => setShowPayment(true)}
              className="rounded-lg border border-border-base bg-surface-container-lowest px-4 py-2 text-sm font-semibold text-on-surface"
            >
              Record Payment
            </button>
          )}
          {isActive && can.createInvoice && (
            <Link
              to={newInvoiceLink}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
            >
              Create Invoice
            </Link>
          )}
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

      {tab === 'Projects' && (
        <Card>
          <MiniRecordTable
            rows={client.projectList}
            rowKey={(project) => project.id}
            emptyMessage="No projects are linked to this client. Link one from the project's settings."
            columns={[
              {
                header: 'Project',
                render: (p) => (
                  <Link to={`/projects/${p.id}`} className="text-primary hover:underline">
                    {p.name}
                  </Link>
                ),
                className: 'font-semibold',
              },
              { header: 'Code', render: (p) => p.projectCode },
              { header: 'Status', render: (p) => <Badge status={p.status} /> },
            ]}
          />
        </Card>
      )}

      {tab === 'Invoices' && (
        <Card>
          <SectionHeader
            title="Latest Invoices"
            action={<ViewAllLink to={`/invoice-billing/invoices?clientId=${client.id}`} />}
          />
          <div className="mt-3 overflow-x-auto">{invoicesTable}</div>
        </Card>
      )}

      {tab === 'Payments' && (
        <Card>
          <SectionHeader title="Latest Payments" action={<ViewAllLink to={`/invoice-billing/payments?clientId=${client.id}`} />} />
          <div className="mt-3 overflow-x-auto">{paymentsTable}</div>
        </Card>
      )}

      {tab === 'Notes' && (
        <Card>
          {client.notes ? (
            <p className="whitespace-pre-wrap text-sm text-on-surface">{client.notes}</p>
          ) : (
            <EmptyState message="No notes for this client. Add some with Edit." />
          )}
        </Card>
      )}

      {tab === 'Overview' && (
        // Two independent columns, so the short side cards don't stretch to the height of the wide ones.
        <div className="grid grid-cols-1 items-start gap-gutter lg:grid-cols-12">
          <div className="flex flex-col gap-gutter lg:col-span-8">
            <Card>
              <h2 className="text-section-heading text-on-surface">Client Information</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {infoRows.map((row) => (
                  <div key={row.label} className="flex items-start gap-2.5">
                    <row.icon size={16} className="mt-0.5 shrink-0 text-on-surface-variant" />
                    <div className="min-w-0">
                      <p className="text-xs text-on-surface-variant">{row.label}</p>
                      <p className="truncate text-sm font-medium text-on-surface">{row.value || '—'}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <SectionHeader
                title="Recent Invoices"
                action={<ViewAllLink to={`/invoice-billing/invoices?clientId=${client.id}`} />}
              />
              <div className="mt-3 overflow-x-auto">{invoicesTable}</div>
              {isActive && can.createInvoice && (
                <div className="mt-4 flex items-center gap-2 border-t border-border-base pt-4">
                  <Link
                    to={newInvoiceLink}
                    className="flex-1 rounded-lg bg-primary px-4 py-2 text-center text-sm font-semibold text-on-primary transition hover:bg-primary-container"
                  >
                    Create Invoice
                  </Link>
                </div>
              )}
            </Card>
          </div>

          <div className="flex flex-col gap-gutter lg:col-span-4">
            <Card>
              <h2 className="text-section-heading text-on-surface">Stats</h2>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-on-surface-variant">Total Projects</p>
                  <p className="text-lg font-bold text-on-surface">{client.projects}</p>
                </div>
                <div>
                  <p className="text-xs text-on-surface-variant">Issued Invoices</p>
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

            <Card>
              <h2 className="text-section-heading text-on-surface">Billing Address</h2>
              {client.billingAddressLines.length > 0 ? (
                <p className="mt-3 text-sm text-on-surface-variant">
                  {client.billingAddressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              ) : (
                <p className="mt-3 text-sm text-on-surface-variant">No billing address yet.</p>
              )}
            </Card>
          </div>
        </div>
      )}

      {showEdit && <ClientFormModal client={client} onClose={() => setShowEdit(false)} />}
      {showPayment && <RecordPaymentModal initialClientId={client.id} onClose={() => setShowPayment(false)} />}
    </div>
  )
}

export default ClientDetailPage
