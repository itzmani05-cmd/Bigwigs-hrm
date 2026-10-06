import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { Factory, IndianRupee, Plus, UserCheck, UserMinus, Users } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import StatTile from '../../components/ui/StatTile'
import TableFooter from '../../components/ui/TableFooter'
import InvoiceBreadcrumb from '../../components/invoiceBilling/InvoiceBreadcrumb'
import InvoiceFilterBar, { selectClass } from '../../components/invoiceBilling/InvoiceFilterBar'
import ClientFormModal from '../../components/invoiceBilling/ClientFormModal'
import { clientIndustriesConfig } from '../../components/invoiceBilling/clientIndustriesConfig'
import SetupSection from '../../components/companySetup/SetupSection'
import { useBillingAccess } from '../../components/invoiceBilling/useBillingAccess'
import { EmptyState, ErrorState } from '../../components/ui/States'
import { TableSkeleton } from '../../components/ui/Skeleton'
import { getApiErrorMessage } from '../../lib/api'
import { fetchClientFilters, fetchClientOptions, fetchClients, formatInr, type ClientStatus } from '../../lib/billingApi'

const PAGE_SIZE = 10
const SEARCH_DEBOUNCE_MS = 300

const ClientsPage = () => {
  const navigate = useNavigate()
  const can = useBillingAccess()
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [status, setStatus] = useState<'' | ClientStatus>('')
  const [industryId, setIndustryId] = useState('')
  const [location, setLocation] = useState('')
  const [page, setPage] = useState(1)
  const [showAdd, setShowAdd] = useState(false)
  const [showIndustries, setShowIndustries] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), SEARCH_DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [search])

  const filters = {
    search: debouncedSearch || undefined,
    status: status || undefined,
    industryId: industryId || undefined,
    location: location || undefined,
  }

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: ['clients', 'list', { ...filters, page }],
    queryFn: () => fetchClients({ ...filters, page, limit: PAGE_SIZE }),
    placeholderData: keepPreviousData,
  })
  // Unfiltered totals for the stat tiles.
  const { data: allClients } = useQuery({
    queryKey: ['clients', 'options', 'all'],
    queryFn: () => fetchClientOptions(false),
  })
  const { data: filterOptions } = useQuery({ queryKey: ['clients', 'filters'], queryFn: fetchClientFilters })

  const hasFilters = Boolean(search || status || industryId || location)
  const items = data?.items ?? []
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const rangeStart = total === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1
  const rangeEnd = Math.min(currentPage * PAGE_SIZE, total)

  const totalClients = allClients?.length ?? 0
  const activeClients = data?.activeCount ?? 0
  const totalBilled = (allClients ?? []).reduce((sum, c) => sum + c.totalBilled, 0)

  const resetFilters = () => {
    setSearch('')
    setDebouncedSearch('')
    setStatus('')
    setIndustryId('')
    setLocation('')
    setPage(1)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <InvoiceBreadcrumb trail={['Clients']} />
          <h1 className="mt-1 text-page-title text-on-surface">Clients</h1>
          <p className="mt-1 text-sm text-on-surface-variant">
            Manage your clients, billing information and track their projects and invoices.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          {can.manageIndustries && (
            <button
              type="button"
              onClick={() => setShowIndustries((value) => !value)}
              aria-expanded={showIndustries}
              className={`flex items-center gap-1.5 rounded-lg border px-4 py-2 text-sm font-semibold transition ${
                showIndustries
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border-base text-on-surface hover:bg-surface-container-low'
              }`}
            >
              <Factory size={16} />
              Industries
            </button>
          )}
          {can.createClient && (
            <button
              type="button"
              onClick={() => setShowAdd(true)}
              className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
            >
              <Plus size={16} />
              Add Client
            </button>
          )}
        </div>
      </div>

      {showIndustries && can.manageIndustries && <SetupSection config={clientIndustriesConfig} />}

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile icon={Users} tone="primary" label="Total Clients" value={`${totalClients}`} />
        <StatTile icon={UserCheck} tone="success" label="Active Clients" value={`${activeClients}`} />
        <StatTile icon={UserMinus} tone="warning" label="Inactive Clients" value={`${Math.max(0, totalClients - activeClients)}`} />
        <StatTile
          icon={IndianRupee}
          tone="danger"
          label="Total Billed"
          value={formatInr(totalBilled)}
          sublabel="Issued invoices, all time"
        />
      </div>

      <InvoiceFilterBar
        searchValue={search}
        onSearchChange={(value) => {
          setSearch(value)
          setPage(1)
        }}
        searchPlaceholder="Search clients by name, email, contact person or GSTIN..."
        onReset={resetFilters}
        hasFilters={hasFilters}
      >
        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value as '' | ClientStatus)
            setPage(1)
          }}
          className={selectClass}
        >
          <option value="">All Status</option>
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
        </select>
        <select
          value={industryId}
          onChange={(event) => {
            setIndustryId(event.target.value)
            setPage(1)
          }}
          className={selectClass}
        >
          <option value="">All Industry</option>
          {filterOptions?.industries.map((industry) => (
            <option key={industry.id} value={industry.id}>
              {industry.label || industry.name}
            </option>
          ))}
        </select>
        <select
          value={location}
          onChange={(event) => {
            setLocation(event.target.value)
            setPage(1)
          }}
          className={selectClass}
        >
          <option value="">All Location</option>
          {filterOptions?.locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </InvoiceFilterBar>

      {error && <ErrorState message={getApiErrorMessage(error, 'Could not load clients.')} />}

      <Card className={`p-0 transition-opacity ${isFetching && !isLoading ? 'opacity-70' : ''}`}>
        {isLoading ? (
          <TableSkeleton columns={6} rows={8} label="Loading clients" />
        ) : items.length === 0 ? (
          <EmptyState message={hasFilters ? 'No clients match these filters.' : 'No clients yet. Click Add Client to create one.'} />
        ) : (
          <div className="overflow-x-auto table-scroll">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
                <tr>
                  <th className="px-5 py-3">#</th>
                  <th className="px-5 py-3">Client Name</th>
                  <th className="px-5 py-3">Contact Person</th>
                  <th className="px-5 py-3">Contact</th>
                  <th className="px-5 py-3">Location</th>
                  <th className="px-5 py-3">Projects</th>
                  <th className="px-5 py-3">Total Billed</th>
                  <th className="px-5 py-3">Outstanding</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {items.map((client, index) => (
                  <tr key={client.id} className="transition-colors hover:bg-surface-container-low">
                    <td className="px-5 py-3 text-on-surface-variant">{(currentPage - 1) * PAGE_SIZE + index + 1}</td>
                    <td className="px-5 py-3">
                      <Link
                        to={`/invoice-billing/clients/${client.id}`}
                        className="font-semibold text-on-surface hover:text-primary hover:underline"
                      >
                        {client.name}
                      </Link>
                    </td>
                    <td className="px-5 py-3">
                      <p className="text-on-surface">{client.contactPerson ?? '—'}</p>
                      {client.contactRole && <p className="text-xs text-on-surface-variant">{client.contactRole}</p>}
                    </td>
                    <td className="px-5 py-3">
                      <p className="text-on-surface-variant">{client.email ?? '—'}</p>
                      {client.phone && <p className="text-xs text-on-surface-variant">{client.phone}</p>}
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">{client.location ?? '—'}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{client.projects}</td>
                    <td className="px-5 py-3 font-semibold text-on-surface">{formatInr(client.totalBilled)}</td>
                    <td className={`px-5 py-3 ${client.outstanding > 0 ? 'text-danger-text' : 'text-on-surface-variant'}`}>
                      {formatInr(client.outstanding)}
                    </td>
                    <td className="px-5 py-3">
                      <Badge status={client.status} />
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
          noun="clients"
          page={currentPage}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </Card>

      {showAdd && can.createClient && (
        <ClientFormModal onClose={() => setShowAdd(false)} onSaved={(client) => navigate(`/invoice-billing/clients/${client.id}`)} />
      )}
    </div>
  )
}

export default ClientsPage
