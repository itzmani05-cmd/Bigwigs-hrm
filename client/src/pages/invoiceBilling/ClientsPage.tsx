import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { Plus } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import TableFooter from '../../components/ui/TableFooter'
import InvoiceFilterBar, { selectClass } from '../../components/invoiceBilling/InvoiceFilterBar'
import ClientFormModal from '../../components/invoiceBilling/ClientFormModal'
import { useBillingAccess } from '../../components/invoiceBilling/useBillingAccess'
import { EmptyState, ErrorState, emptyActionClass, emptyLinkClass } from '../../components/ui/States'
import { TableSkeleton } from '../../components/ui/Skeleton'
import { getApiErrorMessage } from '../../lib/api'
import { fetchClientFilters, fetchClients, formatInr, type ClientStatus } from '../../lib/billingApi'
import PageHeader from '../../components/ui/PageHeader'

const PAGE_SIZE = 10
const SEARCH_DEBOUNCE_MS = 300

const ClientsPage = () => {
  const navigate = useNavigate()
  const can = useBillingAccess()
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [status, setStatus] = useState<'' | ClientStatus>('')
  const [location, setLocation] = useState('')
  const [page, setPage] = useState(1)
  const [showAdd, setShowAdd] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), SEARCH_DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [search])

  const filters = {
    search: debouncedSearch || undefined,
    status: status || undefined,
    location: location || undefined,
  }

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: ['clients', 'list', { ...filters, page }],
    queryFn: () => fetchClients({ ...filters, page, limit: PAGE_SIZE }),
    placeholderData: keepPreviousData,
  })
  const { data: filterOptions } = useQuery({ queryKey: ['clients', 'filters'], queryFn: fetchClientFilters })

  const hasFilters = Boolean(search || status || location)
  const items = data?.items ?? []
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const rangeStart = total === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1
  const rangeEnd = Math.min(currentPage * PAGE_SIZE, total)

  const resetFilters = () => {
    setSearch('')
    setDebouncedSearch('')
    setStatus('')
    setLocation('')
    setPage(1)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Clients"
        subtitle="Manage your clients, billing information and track their projects and invoices."
        actions={
          <>
            {can.createClient && (
              <button
                type="button"
                onClick={() => setShowAdd(true)}
                className="flex items-center gap-1.5 rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
              >
                <Plus size={16} />
                Add Client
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
          hasFilters ? (
            <EmptyState
              message="No clients match these filters."
              hint="Try a different search, or clear the filters."
              action={
                <button type="button" onClick={resetFilters} className={emptyLinkClass}>
                  Clear filters
                </button>
              }
            />
          ) : (
            <EmptyState
              message="No clients yet."
              hint="Add a client before you create invoices for them."
              action={
                can.createClient ? (
                  <button type="button" onClick={() => setShowAdd(true)} className={emptyActionClass}>
                    Add client
                  </button>
                ) : undefined
              }
            />
          )
        ) : (
          <div className="overflow-x-auto table-scroll">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border-base bg-surface-container-low text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                <tr>
                  <th className="px-5 py-3">#</th>
                  <th className="px-5 py-3">Client Name</th>
                  <th className="px-5 py-3">Contact</th>
                  <th className="px-5 py-3">Projects</th>
                  <th className="px-5 py-3">Total Billed</th>
                  <th className="px-5 py-3">Outstanding</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {items.map((client, index) => (
                  <tr key={client.id} className="transition-colors hover:bg-primary/5">
                    <td className="px-5 py-3 text-on-surface-variant">{(currentPage - 1) * PAGE_SIZE + index + 1}</td>
                    <td className="px-5 py-3">
                      <Link
                        to={`/invoice-billing/clients/${client.id}`}
                        className="font-semibold text-on-surface hover:text-primary hover:underline"
                      >
                        {client.name}
                      </Link>
                      <p className="text-xs text-on-surface-variant">{client.location ?? '—'}</p>
                    </td>
                    <td className="px-5 py-3">
                      <p className="text-on-surface">
                        {client.contactPerson ?? '—'}
                        {client.contactRole && <span className="text-xs text-on-surface-variant"> · {client.contactRole}</span>}
                      </p>
                      <p className="text-xs text-on-surface-variant">{client.email ?? '—'}</p>
                    </td>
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
