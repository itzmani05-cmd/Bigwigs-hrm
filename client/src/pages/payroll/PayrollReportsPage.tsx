import { useQuery } from '@tanstack/react-query'
import { BarChart3, Clock, Download, FileStack, Landmark, ShieldCheck } from 'lucide-react'
import { useMemo, useState } from 'react'
import RequirePermission from '../../components/layout/RequirePermission'
import PayrollFilterBar from '../../components/payroll/PayrollFilterBar'
import PayrollPageHeader from '../../components/payroll/PayrollPageHeader'
import StatTile from '../../components/ui/StatTile'
import { Card } from '../../components/ui/Card'
import { EmptyState, ErrorState } from '../../components/ui/States'
import { TableSkeleton } from '../../components/ui/Skeleton'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'

interface ReportType {
  id: string
  name: string
  description: string
  category: 'PAYROLL' | 'STATUTORY' | 'FINANCE'
  supportedFormats: Array<'JSON' | 'CSV'>
  permitted: boolean
}

interface ReportSummary {
  totalReports: number
  generatedThisMonth: number
  scheduledReports: number | null
  mostUsedReport: string | null
}

const CATEGORY_META: Record<ReportType['category'], { label: string; icon: typeof FileStack; iconClass: string }> = {
  PAYROLL: { label: 'Payroll', icon: FileStack, iconClass: 'bg-primary/10 text-primary' },
  STATUTORY: { label: 'Statutory', icon: ShieldCheck, iconClass: 'bg-secondary/10 text-secondary' },
  FINANCE: { label: 'Finance', icon: Landmark, iconClass: 'bg-warning/10 text-warning-text' },
}

const TABS: Array<{ id: 'ALL' | ReportType['category']; label: string }> = [
  { id: 'ALL', label: 'All Reports' },
  { id: 'PAYROLL', label: 'Payroll Reports' },
  { id: 'STATUTORY', label: 'Statutory Reports' },
  { id: 'FINANCE', label: 'Finance Reports' },
]

const currentFinancialYear = () => {
  const now = new Date()
  const startYear = now.getMonth() >= 3 ? now.getFullYear() : now.getFullYear() - 1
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
  const { hasPermission } = useAuth()
  const canReadAll = hasPermission('payroll-reports:read-all')
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('ALL')
  const [search, setSearch] = useState('')
  const [generatingId, setGeneratingId] = useState<string | null>(null)

  const typesQuery = useQuery({
    queryKey: ['payroll-reports', 'types'],
    queryFn: async () => (await api.get<ReportType[]>('/payroll/reports/types')).data,
  })

  const summaryQuery = useQuery({
    queryKey: ['payroll-reports', 'summary'],
    queryFn: async () => (await api.get<ReportSummary>('/payroll/reports/summary')).data,
    enabled: canReadAll,
  })

  const reports = useMemo(() => typesQuery.data ?? [], [typesQuery.data])

  const filtered = useMemo(
    () =>
      reports.filter((report) => {
        const matchesTab = tab === 'ALL' || report.category === tab
        const matchesSearch = search
          ? `${report.name} ${report.description}`.toLowerCase().includes(search.toLowerCase())
          : true
        return matchesTab && matchesSearch
      }),
    [reports, tab, search],
  )

  const mostUsedReportName = useMemo(() => {
    const id = summaryQuery.data?.mostUsedReport
    if (!id) return '—'
    return reports.find((report) => report.id === id)?.name ?? id
  }, [summaryQuery.data, reports])

  const handleGenerate = async (report: ReportType) => {
    setGeneratingId(report.id)
    try {
      const params: Record<string, string | number> = { format: 'csv' }
      if (report.id === 'tds') {
        params.financialYear = currentFinancialYear()
      } else {
        const now = new Date()
        params.payrollMonth = now.getMonth() + 1
        params.payrollYear = now.getFullYear()
      }
      const response = await api.get(`/payroll/reports/${report.id}`, {
        params,
        responseType: 'blob',
      })
      downloadBlob(response.data as Blob, `${report.id}.csv`)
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

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile
          icon={FileStack}
          tone="primary"
          label="Total Reports"
          value={`${reports.length}`}
          loading={typesQuery.isLoading}
          sublabel="Available reports"
        />
        <StatTile
          icon={Download}
          tone="success"
          label="Generated This Month"
          value={summaryQuery.data ? `${summaryQuery.data.generatedThisMonth}` : canReadAll ? '—' : 'N/A'}
          loading={canReadAll && summaryQuery.isLoading}
          sublabel={canReadAll ? 'Organization-wide' : 'Requires elevated access'}
        />
        <StatTile
          icon={Clock}
          tone="warning"
          label="Scheduled Reports"
          value="—"
          sublabel="Not available yet"
        />
        <StatTile
          icon={BarChart3}
          tone="secondary"
          label="Most Used Report"
          value={canReadAll ? mostUsedReportName : 'N/A'}
          loading={canReadAll && summaryQuery.isLoading}
          sublabel={canReadAll ? 'This month' : 'Requires elevated access'}
        />
      </div>

      <div className="flex flex-wrap gap-1 rounded-lg border border-border-base bg-surface-container-lowest p-1">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`rounded-md px-3.5 py-2 text-caption font-semibold transition ${
              tab === item.id ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <PayrollFilterBar searchValue={search} onSearchChange={setSearch} searchPlaceholder="Search reports..." />

      <Card className="p-0">
        {typesQuery.isLoading ? (
          <TableSkeleton columns={4} rows={6} label="Loading reports" />
        ) : typesQuery.error ? (
          <ErrorState message={getApiErrorMessage(typesQuery.error, 'Could not load payroll reports.')} />
        ) : filtered.length === 0 ? (
          <EmptyState message="No reports match your search or filters." />
        ) : (
          <div className="overflow-x-auto table-scroll">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
                <tr>
                  <th className="px-5 py-3">Report Name</th>
                  <th className="px-5 py-3">Description</th>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Formats</th>
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {filtered.map((report) => {
                  const meta = CATEGORY_META[report.category]
                  return (
                    <tr key={report.id} className="hover:bg-surface-container-low">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${meta.iconClass}`}>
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
                      <td className="px-5 py-3 text-on-surface-variant">{report.supportedFormats.join(' / ')}</td>
                      <td className="px-5 py-3 text-right">
                        <button
                          type="button"
                          disabled={!report.permitted || generatingId === report.id}
                          onClick={() => handleGenerate(report)}
                          className="rounded-lg bg-primary px-3.5 py-1.5 text-caption font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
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
