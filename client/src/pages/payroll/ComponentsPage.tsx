import { CheckCircle2, Layers, MinusCircle, Plus, Upload, UserCog, XCircle } from 'lucide-react'
import { MoreHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import PayrollFilterBar, { payrollSelectClass } from '../../components/payroll/PayrollFilterBar'
import PayrollPageHeader from '../../components/payroll/PayrollPageHeader'
import StatTile from '../../components/ui/StatTile'
import { EmptyState } from '../../components/ui/States'
import { mockSalaryComponents } from '../../lib/payrollMockData'

const TYPES = ['EARNING', 'DEDUCTION', 'EMPLOYER_CONTRIBUTION']

const BoolIcon = ({ value }: { value: boolean }) =>
  value ? <CheckCircle2 size={16} className="text-success-text" /> : <XCircle size={16} className="text-danger-text" />

const ComponentsPage = () => {
  const [search, setSearch] = useState('')
  const [type, setType] = useState('')
  const hasFilters = Boolean(search || type)

  const filtered = useMemo(
    () =>
      mockSalaryComponents.filter((component) => {
        const matchesSearch = search
          ? `${component.name} ${component.code}`.toLowerCase().includes(search.toLowerCase())
          : true
        const matchesType = type ? component.type === type : true
        return matchesSearch && matchesType
      }),
    [search, type],
  )

  const earning = mockSalaryComponents.filter((c) => c.type === 'EARNING').length
  const deduction = mockSalaryComponents.filter((c) => c.type === 'DEDUCTION').length
  const employerContribution = mockSalaryComponents.filter((c) => c.type === 'EMPLOYER_CONTRIBUTION').length

  return (
    <div className="space-y-6">
      <PayrollPageHeader
        trail={['Components']}
        title="Salary Components"
        subtitle="Manage salary components used in salary structures. Define calculation rules, tax and statutory applicability."
        actions={
          <>
            <button
              type="button"
              className="flex items-center gap-1.5 rounded-lg border border-border-base bg-surface-container-lowest px-3.5 py-2 text-sm font-semibold text-on-surface"
            >
              <Upload size={16} />
              Import
            </button>
            <button
              type="button"
              className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
            >
              <Plus size={16} />
              Add Component
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile icon={Layers} tone="primary" label="Total Components" value={`${mockSalaryComponents.length}`} sublabel="All components" />
        <StatTile icon={CheckCircle2} tone="success" label="Earning Components" value={`${earning}`} sublabel="Salary credits" />
        <StatTile icon={MinusCircle} tone="danger" label="Deduction Components" value={`${deduction}`} sublabel="Employee deductions" />
        <StatTile icon={UserCog} tone="secondary" label="Employer Contributions" value={`${employerContribution}`} sublabel="Employer side contributions" />
      </div>

      <PayrollFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search components..."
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
          <EmptyState message="No components match your search or filters." />
        ) : (
          <div className="overflow-x-auto table-scroll">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
                <tr>
                  <th className="px-5 py-3">Name</th>
                  <th className="px-5 py-3">Code</th>
                  <th className="px-5 py-3">Type</th>
                  <th className="px-5 py-3">Calculation Type</th>
                  <th className="px-5 py-3 text-center">Taxable</th>
                  <th className="px-5 py-3 text-center">PF</th>
                  <th className="px-5 py-3 text-center">ESI</th>
                  <th className="px-5 py-3 text-center">PT</th>
                  <th className="px-5 py-3 text-center">TDS</th>
                  <th className="px-5 py-3">Active</th>
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {filtered.map((component) => (
                  <tr key={component.code} className="hover:bg-surface-container-low">
                    <td className="px-5 py-3 font-semibold text-on-surface">{component.name}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{component.code}</td>
                    <td className="px-5 py-3">
                      <Badge status={component.type} />
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">{component.calculationType.replace(/_/g, ' ')}</td>
                    <td className="px-5 py-3 text-center">
                      <BoolIcon value={component.taxable} />
                    </td>
                    <td className="px-5 py-3 text-center">
                      <BoolIcon value={component.pf} />
                    </td>
                    <td className="px-5 py-3 text-center">
                      <BoolIcon value={component.esi} />
                    </td>
                    <td className="px-5 py-3 text-center">
                      <BoolIcon value={component.pt} />
                    </td>
                    <td className="px-5 py-3 text-center">
                      <BoolIcon value={component.tds} />
                    </td>
                    <td className="px-5 py-3">
                      <Badge status={component.active ? 'YES' : 'NO'} label={component.active ? 'Yes' : 'No'} />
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
          Showing 1 to {filtered.length} of {mockSalaryComponents.length} components
        </div>
      </Card>
    </div>
  )
}

export default ComponentsPage
