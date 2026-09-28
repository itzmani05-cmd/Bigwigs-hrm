import { CheckCircle2, Clock, Download, Layers, Plus, Users } from 'lucide-react'
import { MoreHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import PayrollFilterBar, { payrollSelectClass } from '../../components/payroll/PayrollFilterBar'
import PayrollPageHeader from '../../components/payroll/PayrollPageHeader'
import StatTile from '../../components/ui/StatTile'
import { EmptyState } from '../../components/ui/States'
import { mockSalaryStructures } from '../../lib/payrollMockData'

const STATUSES = ['ACTIVE', 'INACTIVE']

const SalaryStructuresPage = () => {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const hasFilters = Boolean(search || status)

  const filtered = useMemo(
    () =>
      mockSalaryStructures.filter((structure) => {
        const matchesSearch = search
          ? `${structure.name} ${structure.code}`.toLowerCase().includes(search.toLowerCase())
          : true
        const matchesStatus = status ? structure.status === status : true
        return matchesSearch && matchesStatus
      }),
    [search, status],
  )

  const active = mockSalaryStructures.filter((s) => s.status === 'ACTIVE').length
  const inactive = mockSalaryStructures.filter((s) => s.status === 'INACTIVE').length
  const assignedEmployees = mockSalaryStructures.reduce((sum, s) => sum + s.employees, 0)

  return (
    <div className="space-y-6">
      <PayrollPageHeader
        trail={['Salary Structures']}
        title="Salary Structures"
        subtitle="Create and manage salary structures with components, rules and effective dates."
        actions={
          <>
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
              Create Salary Structure
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile icon={Layers} tone="primary" label="Total Structures" value={`${mockSalaryStructures.length}`} sublabel="All salary structures" />
        <StatTile icon={CheckCircle2} tone="success" label="Active Structures" value={`${active}`} sublabel="Currently in use" />
        <StatTile icon={Clock} tone="warning" label="Inactive Structures" value={`${inactive}`} sublabel="Not in use" />
        <StatTile icon={Users} tone="danger" label="Assigned Employees" value={`${assignedEmployees}`} sublabel="Across all structures" />
      </div>

      <PayrollFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search salary structures..."
        onReset={() => {
          setSearch('')
          setStatus('')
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
      </PayrollFilterBar>

      <Card className="p-0">
        {filtered.length === 0 ? (
          <EmptyState message="No salary structures match your search or filters." />
        ) : (
          <div className="overflow-x-auto table-scroll">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
                <tr>
                  <th className="px-5 py-3">Name</th>
                  <th className="px-5 py-3">Code</th>
                  <th className="px-5 py-3">Employment Type</th>
                  <th className="px-5 py-3">Departments</th>
                  <th className="px-5 py-3">Components</th>
                  <th className="px-5 py-3">Effective Period</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Employees</th>
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {filtered.map((structure) => (
                  <tr key={structure.code} className="hover:bg-surface-container-low">
                    <td className="px-5 py-3">
                      <p className="font-semibold text-on-surface">{structure.name}</p>
                      <p className="text-xs text-on-surface-variant">{structure.description}</p>
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">{structure.code}</td>
                    <td className="px-5 py-3">
                      <Badge status={structure.employmentType} />
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">{structure.departments}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{structure.totalComponents}</td>
                    <td className="px-5 py-3 text-on-surface-variant">
                      {structure.effectiveFrom} – {structure.effectiveTo}
                    </td>
                    <td className="px-5 py-3">
                      <Badge status={structure.status} />
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">{structure.employees}</td>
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
          Showing 1 to {filtered.length} of {mockSalaryStructures.length} salary structures
        </div>
      </Card>
    </div>
  )
}

export default SalaryStructuresPage
