import { useQuery } from '@tanstack/react-query'
import { Banknote, CalendarClock, Download, Eye, Landmark } from 'lucide-react'
import { useMemo, useState } from 'react'
import PayslipDetailDrawer from '@/features/payroll/components/PayslipDetailDrawer'
import { payrollSelectClass } from '@/features/payroll/components/PayrollFilterBar'
import RequirePermission from '@/features/layout/components/RequirePermission'
import Badge from '@/shared/components/ui/Badge'
import RowMenu from '@/shared/components/ui/RowMenu'
import { Card } from '@/shared/components/ui/Card'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import TableFooter from '@/shared/components/ui/TableFooter'
import { useAuth } from '@/shared/context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import { fetchEmployeeBankDetails } from '@/features/employees/api/bankDetails'
import { formatInr } from '@/features/payroll/api/payroll'
import {
  formatDate,
  fyLabel,
  monthLabel,
  openPayslipPdf,
  recentFyStartYears,
  sortByPeriodDesc,
  type PayslipRow,
} from '@/features/payroll/utils/payslips'
import type { PaginatedResult, PersonalInfo } from '@/shared/types/api'
import Tabs from '@/shared/components/ui/Tabs'
import PageHeader from '@/shared/components/ui/PageHeader'

const PAGE_SIZE = 6

const TABS: Array<{ id: 'payslips' | 'salary'; label: string }> = [
  { id: 'payslips', label: 'Payslips' },
  { id: 'salary', label: 'Salary Details' },
]

const downloadBlob = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

const badgeStatusFor = (row: PayslipRow) => (row.payslip?.status === 'PUBLISHED' ? 'PAID' : 'PENDING')

const LineTotals = ({ title, lines, total }: { title: string; lines: PayslipRow['earnings']; total: number }) => (
  <div className="rounded-surface border border-border-base bg-surface-container-lowest shadow-sm p-4">
    <p className="text-body-semibold text-on-surface">{title}</p>
    <div className="mt-3 flex flex-col gap-2">
      {lines.length === 0 ? (
        <p className="text-sm text-on-surface-variant">None</p>
      ) : (
        lines.map((line) => (
          <div key={line.code} className="flex items-center justify-between text-sm">
            <span className="text-on-surface-variant">{line.name}</span>
            <span className="font-semibold text-on-surface">{formatInr(line.amount)}</span>
          </div>
        ))
      )}
    </div>
    <div className="mt-3 flex items-center justify-between border-t border-dashed border-border-base pt-2 text-sm font-bold text-on-surface">
      <span>Total</span>
      <span>{formatInr(total)}</span>
    </div>
  </div>
)

const MyPayslipsPageContent = () => {
  const { profile, hasPermission } = useAuth()

  const canReadPersonalInfo = hasPermission('employee-personal-info:read') && Boolean(profile?.employeeId)
  const { data: personalInfo } = useQuery({
    queryKey: ['personal-info', profile?.employeeId],
    queryFn: async () => (await api.get<PersonalInfo | null>(`/employees/${profile!.employeeId}/personal-info`)).data,
    enabled: canReadPersonalInfo,
  })
  const maskedPan = personalInfo?.panNumber ? `XXXXX${personalInfo.panNumber.slice(5)}` : null

  const canReadBank = hasPermission('employee-bank-details:read') && Boolean(profile?.employeeId)
  const { data: bank, isLoading: bankLoading } = useQuery({
    queryKey: ['bank-details', profile?.employeeId],
    queryFn: () => fetchEmployeeBankDetails(profile!.employeeId!),
    enabled: canReadBank,
  })
  const fyOptions = useMemo(() => recentFyStartYears(4), [])
  const [fyStartYear, setFyStartYear] = useState(fyOptions[0])
  const [statusFilter, setStatusFilter] = useState<'' | 'PAID' | 'PENDING'>('')
  const [page, setPage] = useState(1)
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('payslips')
  const [selectedRow, setSelectedRow] = useState<PayslipRow | null>(null)
  const [downloadingRunId, setDownloadingRunId] = useState<string | null>(null)
  const [pdfItemId, setPdfItemId] = useState<string | null>(null)

  const payslipsQuery = useQuery({
    queryKey: ['my-payslips', fyStartYear],
    queryFn: async () => {
      const { data } = await api.get<PaginatedResult<PayslipRow>>('/payroll/reports/payslips', {
        params: {
          periodStart: `${fyStartYear}-04-01`,
          periodEnd: `${fyStartYear + 1}-03-31`,
          limit: 100,
          // The list is shown on screen, so ask for rows; without this the server sends a CSV file.
          format: 'json',
        },
      })
      return data
    },
  })

  const rows = useMemo(() => sortByPeriodDesc(payslipsQuery.data?.items ?? []), [payslipsQuery.data])
  const filteredRows = useMemo(
    () => (statusFilter ? rows.filter((row) => badgeStatusFor(row) === statusFilter) : rows),
    [rows, statusFilter],
  )

  const total = filteredRows.length
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const rangeStart = total === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1
  const rangeEnd = Math.min(currentPage * PAGE_SIZE, total)
  const pageRows = filteredRows.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const latest = rows[0]

  const handleFyChange = (value: string) => {
    setFyStartYear(Number(value))
    setPage(1)
  }
  const handleStatusChange = (value: string) => {
    setStatusFilter(value as '' | 'PAID' | 'PENDING')
    setPage(1)
  }

  const handlePdf = async (row: PayslipRow) => {
    setPdfItemId(row.payrollItemId)
    try {
      await openPayslipPdf(row.payrollItemId, { download: true })
    } catch (error) {
      toastApiError(error, 'Could not download this payslip.')
    } finally {
      setPdfItemId(null)
    }
  }

  const handleDownload = async (row: PayslipRow) => {
    setDownloadingRunId(row.payPeriod.payrollRunId)
    try {
      const response = await api.get('/payroll/reports/payslips', {
        params: { payrollRunId: row.payPeriod.payrollRunId, format: 'csv' },
        responseType: 'blob',
      })
      downloadBlob(
        response.data as Blob,
        `payslip-${monthLabel(row.payPeriod.payrollMonth, row.payPeriod.payrollYear).replace(' ', '-')}.csv`,
      )
    } catch (error) {
      toastApiError(error, 'Could not download this payslip.')
    } finally {
      setDownloadingRunId(null)
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Payroll"
        subtitle="View your payslips, salary details and tax information."
        actions={
          <>
            <CalendarClock size={16} className="text-on-surface-variant" />
            <div className="text-sm">
              <p className="text-xs text-on-surface-variant">Financial Year</p>
              <select
                value={fyStartYear}
                onChange={(event) => handleFyChange(event.target.value)}
                className="-ml-0.5 bg-transparent font-semibold text-on-surface focus:outline-none"
              >
                {fyOptions.map((year) => (
                  <option key={year} value={year}>
                    {fyLabel(year)}
                  </option>
                ))}
              </select>
            </div>
          </>
        }
      />

      <Tabs tabs={TABS} value={tab} onChange={setTab} />

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="lg:col-span-8">
          {tab === 'payslips' && (
            <Card className="p-0">
              <div className="flex flex-col gap-3 p-5 pb-0 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="text-section-heading text-on-surface">Payslip History</h2>
                  <p className="mt-1 text-caption text-on-surface-variant">View and download your monthly payslips.</p>
                </div>
                <select
                  value={statusFilter}
                  onChange={(event) => handleStatusChange(event.target.value)}
                  className={payrollSelectClass}
                >
                  <option value="">All Status</option>
                  <option value="PAID">Paid</option>
                  <option value="PENDING">Pending</option>
                </select>
              </div>

              <div className="mt-4">
                {payslipsQuery.isLoading ? (
                  <TableSkeleton columns={5} rows={6} label="Loading payslips" />
                ) : payslipsQuery.error ? (
                  <div className="px-5 pb-5">
                    <ErrorState message={getApiErrorMessage(payslipsQuery.error, 'Could not load your payslips.')} />
                  </div>
                ) : pageRows.length === 0 ? (
                  <div className="px-5 pb-5">
                    <EmptyState message="No payslips found for this financial year." />
                  </div>
                ) : (
                  <div className="overflow-x-auto table-scroll">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-border-base bg-surface-container-low text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                        <tr>
                          <th className="px-5 py-3">Month</th>
                          <th className="px-5 py-3">Pay Date</th>
                          <th className="px-5 py-3">Gross Salary</th>
                          <th className="px-5 py-3">Deductions</th>
                          <th className="px-5 py-3">Net Salary</th>
                          <th className="px-5 py-3">Status</th>
                          <th className="px-5 py-3">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-base">
                        {pageRows.map((row) => (
                          <tr key={row.payPeriod.payrollRunId} className="hover:bg-primary/5">
                            <td className="px-5 py-3 font-semibold text-on-surface">
                              {monthLabel(row.payPeriod.payrollMonth, row.payPeriod.payrollYear)}
                            </td>
                            <td className="px-5 py-3 text-on-surface-variant">{formatDate(row.payPeriod.payDate)}</td>
                            <td className="px-5 py-3 text-on-surface-variant">{formatInr(row.grossEarnings)}</td>
                            <td className="px-5 py-3 text-on-surface-variant">{formatInr(row.totalDeductions)}</td>
                            <td className="px-5 py-3 font-semibold text-on-surface">{formatInr(row.netSalary)}</td>
                            <td className="px-5 py-3">
                              <Badge
                                status={badgeStatusFor(row)}
                                label={badgeStatusFor(row) === 'PAID' ? 'Paid' : 'Pending'}
                              />
                            </td>
                            <td className="px-5 py-3">
                              <RowMenu
                                label={`Actions for ${monthLabel(row.payPeriod.payrollMonth, row.payPeriod.payrollYear)}`}
                                items={[
                                  { label: 'View', icon: Eye, onSelect: () => setSelectedRow(row) },
                                  {
                                    label: pdfItemId === row.payrollItemId ? 'Preparing…' : 'Download PDF',
                                    icon: Download,
                                    disabled: pdfItemId === row.payrollItemId,
                                    ariaLabel: `Download payslip PDF for ${monthLabel(row.payPeriod.payrollMonth, row.payPeriod.payrollYear)}`,
                                    onSelect: () => handlePdf(row),
                                  },
                                ]}
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <TableFooter
                total={total}
                rangeStart={rangeStart}
                rangeEnd={rangeEnd}
                noun="entries"
                page={currentPage}
                totalPages={totalPages}
                onPageChange={setPage}
              />
            </Card>
          )}

          {tab === 'salary' && (
            <Card>
              <h2 className="text-section-heading text-on-surface">Salary Breakup</h2>
              <p className="mt-1 text-caption text-on-surface-variant">
                {latest
                  ? `Based on your latest processed payslip — ${monthLabel(latest.payPeriod.payrollMonth, latest.payPeriod.payrollYear)}.`
                  : 'No processed payslip yet for this financial year.'}
              </p>
              {!latest ? (
                <div className="mt-4">
                  <EmptyState message="Your salary breakup will appear here once your first payslip is published." />
                </div>
              ) : (
                <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
                  <LineTotals title="Earnings" lines={latest.earnings} total={latest.grossEarnings} />
                  <LineTotals title="Deductions" lines={latest.deductions} total={latest.totalDeductions} />
                  <LineTotals
                    title="Employer Contributions"
                    lines={latest.employerContributions}
                    total={latest.totalEmployerContributions}
                  />
                </div>
              )}
              {latest && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-surface border border-primary/20 bg-primary/5 px-4 py-3">
                  <span className="text-sm font-semibold text-on-surface">Net Salary</span>
                  <span className="text-lg font-bold text-primary">{formatInr(latest.netSalary)}</span>
                </div>
              )}
            </Card>
          )}
        </div>

        <div className="flex flex-col gap-gutter lg:col-span-4">
          <Card>
            <div className="flex items-center justify-between">
              <h2 className="text-section-heading text-on-surface">Bank Information</h2>
              <Landmark size={18} className="text-on-surface-variant" />
            </div>
            {bankLoading ? (
              <p className="mt-3 text-sm text-on-surface-variant">Loading…</p>
            ) : bank?.current ? (
              <dl className="mt-3 space-y-1 text-sm">
                <dd className="font-semibold text-on-surface">{bank.current.accountHolderName}</dd>
                <dd className="text-on-surface-variant">
                  {bank.current.bankName}
                  {bank.current.branchName ? ` · ${bank.current.branchName}` : ''}
                </dd>
                <dd className="font-mono text-on-surface">{bank.current.accountNumberMasked}</dd>
                <dd className="text-on-surface-variant">
                  {bank.current.ifsc} · {bank.current.accountType === 'SAVINGS' ? 'Savings' : 'Current'}
                </dd>
                {bank.pending && (
                  <dd className="pt-1 text-xs text-warning-text">A change is waiting for HR approval.</dd>
                )}
              </dl>
            ) : (
              <p className="mt-3 text-sm text-on-surface-variant">
                {bank?.pending
                  ? 'Your bank details are waiting for HR approval.'
                  : 'No bank details on file yet. Add them under Settings → Bank Details.'}
              </p>
            )}
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <h2 className="text-section-heading text-on-surface">Tax Information</h2>
              <Banknote size={18} className="text-on-surface-variant" />
            </div>
            <dl className="mt-3 space-y-1 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-on-surface-variant">PAN</dt>
                <dd className="font-mono text-on-surface">{maskedPan ?? 'Not added'}</dd>
              </div>
            </dl>
          </Card>
        </div>
      </div>

      {selectedRow && (
        <PayslipDetailDrawer
          row={selectedRow}
          onClose={() => setSelectedRow(null)}
          onDownload={handleDownload}
          isDownloading={downloadingRunId === selectedRow.payPeriod.payrollRunId}
          onDownloadPdf={handlePdf}
          isDownloadingPdf={pdfItemId === selectedRow.payrollItemId}
        />
      )}
    </div>
  )
}

const MyPayslipsPage = () => (
  <RequirePermission permission="payroll-reports:read">
    <MyPayslipsPageContent />
  </RequirePermission>
)

export default MyPayslipsPage
