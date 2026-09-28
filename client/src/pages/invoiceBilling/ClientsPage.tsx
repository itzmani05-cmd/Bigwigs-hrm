import { IndianRupee, Plus, UserCheck, UserMinus, Users } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import TrendStatCard from '../../components/ui/TrendStatCard'
import TableFooter from '../../components/ui/TableFooter'
import InvoiceBreadcrumb from '../../components/invoiceBilling/InvoiceBreadcrumb'
import InvoiceFilterBar, { selectClass } from '../../components/invoiceBilling/InvoiceFilterBar'
import { EmptyState } from '../../components/ui/States'
import { clientIndustries, clientLocations, formatInr, mockClients } from '../../lib/invoiceMockData'

const PAGE_SIZE = 10

const ClientsPage = () => {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [industry, setIndustry] = useState('')
  const [location, setLocation] = useState('')
  const [page, setPage] = useState(1)

  const hasFilters = Boolean(search || status || industry || location)

  const filtered = useMemo(
    () =>
      mockClients.filter((client) => {
        const q = search.trim().toLowerCase()
        const matchesSearch = q
          ? client.name.toLowerCase().includes(q) ||
            client.email.toLowerCase().includes(q) ||
            client.contactPerson.toLowerCase().includes(q)
          : true
        const matchesStatus = status ? client.status === status : true
        const matchesIndustry = industry ? client.industry === industry : true
        const matchesLocation = location ? client.location === location : true
        return matchesSearch && matchesStatus && matchesIndustry && matchesLocation
      }),
    [search, status, industry, location],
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
    setIndustry('')
    setLocation('')
    setPage(1)
  }

  const totalClients = mockClients.length
  const activeClients = mockClients.filter((c) => c.status === 'ACTIVE').length
  const inactiveClients = mockClients.filter((c) => c.status === 'INACTIVE').length
  const totalRevenue = 1842500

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
        <button
          type="button"
          className="flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
        >
          <Plus size={16} />
          Add Client
        </button>
      </div>

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <TrendStatCard
          icon={Users}
          tone="primary"
          label="Total Clients"
          value={`${totalClients}`}
          trendDirection="up"
          trendValue="25%"
          note="vs last month"
        />
        <TrendStatCard
          icon={UserCheck}
          tone="success"
          label="Active Clients"
          value={`${activeClients}`}
          trendDirection="up"
          trendValue="16%"
          note="vs last month"
        />
        <TrendStatCard
          icon={UserMinus}
          tone="warning"
          label="Inactive Clients"
          value={`${inactiveClients}`}
          trendDirection="flat"
          trendValue="0%"
          note="vs last month"
        />
        <TrendStatCard
          icon={IndianRupee}
          tone="danger"
          label="Total Revenue"
          value={formatInr(totalRevenue)}
          trendDirection="up"
          trendValue="32%"
          note="this year"
        />
      </div>

      <InvoiceFilterBar
        searchValue={search}
        onSearchChange={(value) => {
          setSearch(value)
          setPage(1)
        }}
        searchPlaceholder="Search clients by name, email, or contact person..."
        onReset={resetFilters}
        hasFilters={hasFilters}
      >
        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value)
            setPage(1)
          }}
          className={selectClass}
        >
          <option value="">All Status</option>
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
        </select>
        <select
          value={industry}
          onChange={(event) => {
            setIndustry(event.target.value)
            setPage(1)
          }}
          className={selectClass}
        >
          <option value="">All Industry</option>
          {clientIndustries.map((ind) => (
            <option key={ind} value={ind}>
              {ind}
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
          {clientLocations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </InvoiceFilterBar>

      <Card className="p-0">
        {pageItems.length === 0 ? (
          <EmptyState message="No clients found." />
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
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {pageItems.map((client, index) => (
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
                      <p className="text-on-surface">{client.contactPerson}</p>
                      <p className="text-xs text-on-surface-variant">{client.contactRole}</p>
                    </td>
                    <td className="px-5 py-3">
                      <p className="text-on-surface-variant">{client.email}</p>
                      <p className="text-xs text-on-surface-variant">{client.phone}</p>
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">{client.location}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{client.projects}</td>
                    <td className="px-5 py-3 font-semibold text-on-surface">{formatInr(client.totalBilled)}</td>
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
    </div>
  )
}

export default ClientsPage
