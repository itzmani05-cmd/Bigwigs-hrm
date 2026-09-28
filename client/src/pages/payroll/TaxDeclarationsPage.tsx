import { CheckCircle2, Clock, Download, FileText, Plus, XCircle } from 'lucide-react'
import { MoreHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import PayrollFilterBar, { payrollSelectClass } from '../../components/payroll/PayrollFilterBar'
import PayrollPageHeader from '../../components/payroll/PayrollPageHeader'
import StatTile from '../../components/ui/StatTile'
import { EmptyState } from '../../components/ui/States'
import { avatarPalette, formatInr, initials, mockTaxDeclarations } from '../../lib/payrollMockData'

const STATUSES = ['SUBMITTED', 'PENDING', 'REJECTED']
const REGIMES = ['OLD', 'NEW']

const TaxDeclarationsPage = () => {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [regime, setRegime] = useState('')
  const hasFilters = Boolean(search || status || regime)

  const filtered = useMemo(
    () =>
      mockTaxDeclarations.filter((declaration) => {
        const matchesSearch = search
          ? `${declaration.name} ${declaration.employeeId} ${declaration.email}`.toLowerCase().includes(search.toLowerCase())
          : true
        const matchesStatus = status ? declaration.status === status : true
        const matchesRegime = regime ? declaration.regime === regime : true
        return matchesSearch && matchesStatus && matchesRegime
      }),
    [search, status, regime],
  )

  const submitted = mockTaxDeclarations.filter((d) => d.status === 'SUBMITTED').length
  const pending = mockTaxDeclarations.filter((d) => d.status === 'PENDING').length
  const rejected = mockTaxDeclarations.filter((d) => d.status === 'REJECTED').length
  const pct = (n: number) => `${((n / mockTaxDeclarations.length) * 100).toFixed(1)}%`

  return (
    <div className="space-y-6">
      <PayrollPageHeader
        trail={['Tax Declarations']}
        title="Tax Declarations"
        subtitle="Manage employee tax declarations, investments and exemptions for TDS calculation."
        actions={
          <>
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg border border-border-base bg-surface-container-lowest px-3.5 py-2 text-sm font-semibold text-on-surface"
            >
              FY 2025-26
            </button>
            <button
              type="button"
              className="flex items-center gap-1.5 rounded-lg border border-border-base bg-surface-container-lowest px-3.5 py-2 text-sm font-semibold text-on-surface"
            >
              <Download size={16} />
              Export
            </button>
            <button
              type="button"
              className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
            >
              <Plus size={16} />
              Add Declaration
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile icon={FileText} tone="primary" label="Total Employees" value={`${mockTaxDeclarations.length}`} sublabel="For FY 2025-26" />
        <StatTile icon={CheckCircle2} tone="success" label="Submitted" value={`${submitted}`} sublabel={pct(submitted)} />
        <StatTile icon={Clock} tone="warning" label="Pending" value={`${pending}`} sublabel={pct(pending)} />
        <StatTile icon={XCircle} tone="danger" label="Rejected" value={`${rejected}`} sublabel={pct(rejected)} />
      </div>

      <PayrollFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search by employee name, ID or email..."
        onReset={() => {
          setSearch('')
          setStatus('')
          setRegime('')
        }}
        hasFilters={hasFilters}
      >
        <select value={status} onChange={(event) => setStatus(event.target.value)} className={payrollSelectClass}>
          <option value="">All Statuses</option>
          {STATUSES.map((option) => (
            <option key={option} value={option}>
              {option.replace(/_/g, ' ')}
            </option>
          ))}
        </select>
        <select value={regime} onChange={(event) => setRegime(event.target.value)} className={payrollSelectClass}>
          <option value="">All Regimes</option>
          {REGIMES.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </PayrollFilterBar>

      <Card className="p-0">
        {filtered.length === 0 ? (
          <EmptyState message="No tax declarations match your search or filters." />
        ) : (
          <div className="overflow-x-auto table-scroll">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
                <tr>
                  <th className="px-5 py-3">Employee</th>
                  <th className="px-5 py-3">Employee ID</th>
                  <th className="px-5 py-3">Department</th>
                  <th className="px-5 py-3">Tax Regime</th>
                  <th className="px-5 py-3">Declaration Amount</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Submitted On</th>
                  <th className="px-5 py-3">Verified By</th>
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {filtered.map((declaration, index) => (
                  <tr key={declaration.employeeId} className="hover:bg-surface-container-low">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${avatarPalette[index % avatarPalette.length]}`}
                        >
                          {initials(declaration.name)}
                        </span>
                        <div className="min-w-0">
                          <p className="font-semibold text-on-surface">{declaration.name}</p>
                          <p className="truncate text-xs text-on-surface-variant">{declaration.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">{declaration.employeeId}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{declaration.department}</td>
                    <td className="px-5 py-3">
                      <Badge status={declaration.regime} label={declaration.regime} />
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">{formatInr(declaration.declarationAmount)}</td>
                    <td className="px-5 py-3">
                      <Badge status={declaration.status} />
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">{declaration.submittedOn}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{declaration.verifiedBy}</td>
                    <td className="px-5 py-3 text-right">
                      <button type="button" className="text-on-surface-variant hover:text-on-surface" aria-label="Row actions">
                        <MoreHorizontal size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="border-t border-border-base px-5 py-3 text-caption text-on-surface-variant">
          Showing 1 to {filtered.length} of {mockTaxDeclarations.length} employees
        </div>
      </Card>
    </div>
  )
}

export default TaxDeclarationsPage
