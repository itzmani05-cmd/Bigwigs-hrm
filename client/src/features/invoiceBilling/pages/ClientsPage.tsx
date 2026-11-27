import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { Plus } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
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
  trClass,
} from '@/shared/components/ui/tableStyles'
import Badge from '@/shared/components/ui/Badge'
import TableFooter from '@/shared/components/ui/TableFooter'
import InvoiceFilterBar, { selectClass as baseSelectClass } from '@/features/invoiceBilling/components/InvoiceFilterBar'
import ClientFormModal from '@/features/invoiceBilling/components/ClientFormModal'
import { useBillingAccess } from '@/features/invoiceBilling/hooks/useBillingAccess'
import { EmptyState, ErrorState, emptyActionClass, emptyLinkClass } from '@/shared/components/ui/States'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import { getApiErrorMessage } from '@/shared/api/client'
import { fetchClientFilters, fetchClients, formatInr, type ClientStatus } from '@/features/invoiceBilling/api/billing'
import PageHeader from '@/shared/components/ui/PageHeader'

const selectClass = `${baseSelectClass} min-w-[9.5rem] flex-1 sm:flex-none`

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
      label: `Status: ${status === 'ACTIVE' ? 'Active' : 'Inactive'}`,
      onRemove: () => {
        setStatus('')
        setPage(1)
      },
    })
  if (location)
    filterChips.push({
      label: `Location: ${location}`,
      onRemove: () => {
        setLocation('')
        setPage(1)
      },
    })

  const resetFilters = () => {
    setSearch('')
    setDebouncedSearch('')
    setStatus('')
    setLocation('')
    setPage(1)
  }

  return (
    <div className="space-y-4">
      <PageHeader
        title="Clients"
        subtitle="Clients with their billing details, projects and invoices."
        actions={
          <>
            {can.createClient && (
              <button type="button" onClick={() => setShowAdd(true)} className={buttonClass()}>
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
        chips={filterChips}
        compact
      >
        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value as '' | ClientStatus)
            setPage(1)
          }}
          aria-label="Status"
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
          aria-label="Location"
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

      <div className={`${tableFrameClass} transition-opacity ${isFetching && !isLoading ? tableBusyClass : ''}`}>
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
          <>
            {/* Below desktop width: one card per client instead of a cut-off table. */}
            <ul className="divide-y divide-border-base lg:hidden">
              {items.map((client) => (
                <li key={client.id} className="px-4 py-3">
                  <div className="flex items-start justify-between gap-3">
                    <Link
                      to={`/invoice-billing/clients/${client.id}`}
                      className="font-semibold text-on-surface hover:text-primary hover:underline"
                    >
                      {client.name}
                    </Link>
                    <Badge status={client.status} />
                  </div>
                  <p className="text-xs text-on-surface-variant">{client.location ?? '—'}</p>
                  <p className="mt-1 text-sm text-on-surface">
                    {client.contactPerson ?? '—'}
                    {client.contactRole && (
                      <span className="text-xs text-on-surface-variant"> · {client.contactRole}</span>
                    )}
                  </p>
                  <p className="truncate text-xs text-on-surface-variant">{client.email ?? '—'}</p>
                  <dl className="mt-2 grid grid-cols-3 gap-x-3 text-xs tabular-nums">
                    <div>
                      <dt className="text-on-surface-variant">Projects</dt>
                      <dd className="text-on-surface">{client.projects}</dd>
                    </div>
                    <div>
                      <dt className="text-on-surface-variant">Total billed</dt>
                      <dd className="font-semibold text-on-surface">{formatInr(client.totalBilled)}</dd>
                    </div>
                    <div>
                      <dt className="text-on-surface-variant">Outstanding</dt>
                      <dd className={client.outstanding > 0 ? 'text-danger-text' : 'text-on-surface'}>
                        {formatInr(client.outstanding)}
                      </dd>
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
                    <th className={thClass}>Client Name</th>
                    <th className={thClass}>Contact</th>
                    <th className={`${thClass} text-right`}>Projects</th>
                    <th className={`${thClass} text-right`}>Total Billed</th>
                    <th className={`${thClass} text-right`}>Outstanding</th>
                    <th className={thClass}>Status</th>
                  </tr>
                </thead>
                <tbody className={tbodyClass}>
                  {items.map((client, index) => (
                    <tr key={client.id} className={trClass}>
                      <td className={`${tdClass} tabular-nums text-on-surface-variant`}>
                        {(currentPage - 1) * PAGE_SIZE + index + 1}
                      </td>
                      <td className={tdClass}>
                        <Link
                          to={`/invoice-billing/clients/${client.id}`}
                          className="font-semibold text-on-surface hover:text-primary hover:underline"
                        >
                          {client.name}
                        </Link>
                        <p className="text-xs text-on-surface-variant">{client.location ?? '—'}</p>
                      </td>
                      <td className={tdClass}>
                        <p className="text-on-surface">
                          {client.contactPerson ?? '—'}
                          {client.contactRole && (
                            <span className="text-xs text-on-surface-variant"> · {client.contactRole}</span>
                          )}
                        </p>
                        <p className="text-xs text-on-surface-variant">{client.email ?? '—'}</p>
                      </td>
                      <td className={`${tdClass} text-right tabular-nums text-on-surface-variant`}>
                        {client.projects}
                      </td>
                      <td
                        className={`${tdClass} whitespace-nowrap text-right font-semibold tabular-nums text-on-surface`}
                      >
                        {formatInr(client.totalBilled)}
                      </td>
                      <td
                        className={`${tdClass} whitespace-nowrap text-right tabular-nums ${client.outstanding > 0 ? 'text-danger-text' : 'text-on-surface-variant'}`}
                      >
                        {formatInr(client.outstanding)}
                      </td>
                      <td className={tdClass}>
                        <Badge status={client.status} />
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
          noun="clients"
          page={currentPage}
          totalPages={totalPages}
          onPageChange={setPage}
          compact
        />
      </div>

      {showAdd && can.createClient && (
        <ClientFormModal
          onClose={() => setShowAdd(false)}
          onSaved={(client) => navigate(`/invoice-billing/clients/${client.id}`)}
        />
      )}
    </div>
  )
}

export default ClientsPage
