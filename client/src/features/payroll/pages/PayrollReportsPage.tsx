import { useQuery } from '@tanstack/react-query'
import { FileStack, Landmark, ShieldCheck } from 'lucide-react'
import { useMemo, useState } from 'react'
import RequirePermission from '@/features/layout/components/RequirePermission'
import PayrollFilterBar, { payrollSelectClass } from '@/features/payroll/components/PayrollFilterBar'
import PayrollPageHeader from '@/features/payroll/components/PayrollPageHeader'
import { Card } from '@/shared/components/ui/Card'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'

interface ReportType {
  id: string
  name: string
  description: string
  category: 'PAYROLL' | 'STATUTORY' | 'FINANCE'
  permitted: boolean
}

const CATEGORY_META: Record<ReportType['category'], { label: string; icon: typeof FileStack; iconClass: string }> = {
  PAYROLL: { label: 'Payroll', icon: FileStack, iconClass: 'bg-primary/10 text-primary' },
  STATUTORY: { label: 'Statutory', icon: ShieldCheck, iconClass: 'bg-secondary/10 text-secondary' },
  FINANCE: { label: 'Finance', icon: Landmark, iconClass: 'bg-warning/10 text-warning-text' },
}

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

/** Indian financial year (April–March) that a calendar month falls in, e.g. "2026-2027". */
const financialYearOf = (month: number, year: number) => {
  const startYear = month >= 4 ? year : year - 1
  return `${startYear}-${startYear + 1}`
}

const downloadBlob = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

const PayrollReportsPageContent = () => {
  const [search, setSearch] = useState('')
  const now = new Date()
  const [month, setMonth] = useState(now.getMonth() + 1)
  const [year, setYear] = useState(now.getFullYear())
  const years = Array.from({ length: 6 }, (_, i) => now.getFullYear() - i)
  const [generatingId, setGeneratingId] = useState<string | null>(null)

  const typesQuery = useQuery({
    queryKey: ['payroll-reports', 'types'],
    queryFn: async () => (await api.get<ReportType[]>('/payroll/reports/types')).data,
  })

  const reports = useMemo(() => typesQuery.data ?? [], [typesQuery.data])

  const filtered = useMemo(
    () =>
      reports.filter((report) =>
        search ? `${report.name} ${report.description}`.toLowerCase().includes(search.toLowerCase()) : true,
      ),
    [reports, search],
  )

  const handleGenerate = async (report: ReportType) => {
    setGeneratingId(report.id)
    try {
      const params: Record<string, string | number> = {}
      if (report.id === 'tds') {
        params.financialYear = financialYearOf(month, year)
      } else {
        params.payrollMonth = month
        params.payrollYear = year
      }
      const response = await api.get(`/payroll/reports/${report.id}`, {
        params,
        responseType: 'blob',
      })
      const period = report.id === 'tds' ? financialYearOf(month, year) : `${year}-${String(month).padStart(2, '0')}`
      downloadBlob(response.data as Blob, `${report.id}-${period}.csv`)
    } catch (error) {
      toastApiError(error, `Could not generate ${report.name}.`)
    } finally {
      setGeneratingId(null)
    }
  }

  return (
    <div className="space-y-6">
      <PayrollPageHeader
        trail={['Reports']}
        title="Payroll Reports"
        subtitle="Generate and download payroll reports for payroll processing, compliance and analysis."
      />

      <PayrollFilterBar searchValue={search} onSearchChange={setSearch} searchPlaceholder="Search reports...">
        <select
          value={month}
          onChange={(e) => setMonth(Number(e.target.value))}
          aria-label="Payroll month"
          className={payrollSelectClass}
        >
          {MONTHS.map((name, i) => (
            <option key={name} value={i + 1}>
              {name}
            </option>
          ))}
        </select>
        <select
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          aria-label="Payroll year"
          className={payrollSelectClass}
        >
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </PayrollFilterBar>
      <p className="-mt-3 text-xs text-on-surface-variant">
        Reports are generated for{' '}
        <span className="font-semibold text-on-surface">
          {MONTHS[month - 1]} {year}
        </span>
        . The TDS report covers financial year {financialYearOf(month, year)}.
      </p>

      <Card className="p-0">
        {typesQuery.isLoading ? (
          <TableSkeleton columns={4} rows={6} label="Loading reports" />
        ) : typesQuery.error ? (
          <ErrorState message={getApiErrorMessage(typesQuery.error, 'Could not load payroll reports.')} />
        ) : filtered.length === 0 ? (
          <EmptyState message="No reports match." hint="Try a different search, or clear the filters." />
        ) : (
          <div className="overflow-x-auto table-scroll">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border-base bg-surface-container-low text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                <tr>
                  <th className="px-5 py-3">Report Name</th>
                  <th className="px-5 py-3">Description</th>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {filtered.map((report) => {
                  const meta = CATEGORY_META[report.category]
                  return (
                    <tr key={report.id} className="hover:bg-primary/5">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-control ${meta.iconClass}`}
                          >
                            <meta.icon size={16} />
                          </span>
                          <span className="font-semibold text-on-surface">{report.name}</span>
                        </div>
                      </td>
                      <td className="max-w-md px-5 py-3 text-on-surface-variant">{report.description}</td>
                      <td className="px-5 py-3">
                        <span className="inline-flex items-center rounded-full bg-surface-container-high px-2.5 py-1 text-xs font-semibold text-on-surface-variant">
                          {meta.label}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-right">
                        <button
                          type="button"
                          disabled={!report.permitted || generatingId === report.id}
                          onClick={() => handleGenerate(report)}
                          className="rounded-control bg-primary px-3.5 py-1.5 text-caption font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
                          title={report.permitted ? undefined : "You don't have permission to generate this report"}
                        >
                          {generatingId === report.id ? 'Generating…' : 'Generate'}
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}

const PayrollReportsPage = () => (
  <RequirePermission permission="payroll-reports:read">
    <PayrollReportsPageContent />
  </RequirePermission>
)

export default PayrollReportsPage
