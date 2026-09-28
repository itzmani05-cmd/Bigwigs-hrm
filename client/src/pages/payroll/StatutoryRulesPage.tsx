import { CheckCircle2, Clock, Plus, ShieldCheck, XCircle } from 'lucide-react'
import { MoreHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import PayrollFilterBar, { payrollSelectClass } from '../../components/payroll/PayrollFilterBar'
import PayrollPageHeader from '../../components/payroll/PayrollPageHeader'
import StatTile from '../../components/ui/StatTile'
import { EmptyState } from '../../components/ui/States'
import { mockStatutoryRules } from '../../lib/payrollMockData'

const TYPES = ['PF', 'ESI', 'PROFESSIONAL_TAX', 'TDS']

const StatutoryRulesPage = () => {
  const [search, setSearch] = useState('')
  const [type, setType] = useState('')
  const hasFilters = Boolean(search || type)

  const filtered = useMemo(
    () =>
      mockStatutoryRules.filter((rule) => {
        const matchesSearch = search ? rule.name.toLowerCase().includes(search.toLowerCase()) : true
        const matchesType = type ? rule.type === type : true
        return matchesSearch && matchesType
      }),
    [search, type],
  )

  const active = mockStatutoryRules.filter((r) => r.status === 'ACTIVE').length
  const inactive = mockStatutoryRules.filter((r) => r.status === 'EXPIRED').length

  return (
    <div className="space-y-6">
      <PayrollPageHeader
        trail={['Statutory Rules']}
        title="Statutory Rules"
        subtitle="Configure PF, ESI, Professional Tax and other statutory rules used in payroll calculations."
        actions={
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
          >
            <Plus size={16} />
            Add Statutory Rule
          </button>
        }
      />

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile icon={ShieldCheck} tone="primary" label="Total Rules" value={`${mockStatutoryRules.length}`} sublabel="All statutory rules" />
        <StatTile icon={CheckCircle2} tone="success" label="Active Rules" value={`${active}`} sublabel="Currently applicable" />
        <StatTile icon={Clock} tone="warning" label="Expiring Soon" value="1" sublabel="Within 30 days" />
        <StatTile icon={XCircle} tone="danger" label="Inactive Rules" value={`${inactive}`} sublabel="Not in use" />
      </div>

      <PayrollFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search statutory rules..."
        onReset={() => {
          setSearch('')
          setType('')
        }}
        hasFilters={hasFilters}
      >
        <select value={type} onChange={(event) => setType(event.target.value)} className={payrollSelectClass}>
          <option value="">All Types</option>
          {TYPES.map((option) => (
            <option key={option} value={option}>
              {option.replace(/_/g, ' ')}
            </option>
          ))}
        </select>
      </PayrollFilterBar>

      <Card className="p-0">
        {filtered.length === 0 ? (
          <EmptyState message="No statutory rules match your search or filters." />
        ) : (
          <div className="overflow-x-auto table-scroll">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
                <tr>
                  <th className="px-5 py-3">Name</th>
                  <th className="px-5 py-3">Type</th>
                  <th className="px-5 py-3">Applicability</th>
                  <th className="px-5 py-3">Threshold / Range</th>
                  <th className="px-5 py-3">Rate / Slab</th>
                  <th className="px-5 py-3">Effective From</th>
                  <th className="px-5 py-3">Effective To</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {filtered.map((rule) => (
                  <tr key={rule.name} className="hover:bg-surface-container-low">
                    <td className="px-5 py-3 font-semibold text-on-surface">{rule.name}</td>
                    <td className="px-5 py-3">
                      <Badge status={rule.type} />
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">{rule.applicability}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{rule.thresholdRange}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{rule.rateSlab}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{rule.effectiveFrom}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{rule.effectiveTo}</td>
                    <td className="px-5 py-3">
                      <Badge status={rule.status} />
                    </td>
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
          Showing 1 to {filtered.length} of {mockStatutoryRules.length} statutory rules
        </div>
      </Card>
    </div>
  )
}

export default StatutoryRulesPage
