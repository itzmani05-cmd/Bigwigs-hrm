import { useQuery } from '@tanstack/react-query'
import {
  Banknote,
  CalendarClock,
  Download,
  Eye,
  FileText,
  Headset,
  IndianRupee,
  Landmark,
  Wallet,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import PayslipDetailDrawer from '../../components/payroll/PayslipDetailDrawer'
import { payrollSelectClass } from '../../components/payroll/PayrollFilterBar'
import RequirePermission from '../../components/layout/RequirePermission'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import { EmptyState, ErrorState } from '../../components/ui/States'
import { TableSkeleton } from '../../components/ui/Skeleton'
import StatTile from '../../components/ui/StatTile'
import TableFooter from '../../components/ui/TableFooter'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import { fetchEmployeeBankDetails } from '../../lib/bankDetailsApi'
import { fetchMyDeclaration, financialYearOf, formatInr } from '../../lib/payrollApi'
import MyTaxDeclaration from '../../components/payroll/MyTaxDeclaration'
import {
  formatDate,
  fyLabel,
  monthLabel,
  openPayslipPdf,
  recentFyStartYears,
  sortByPeriodDesc,
  type PayslipRow,
} from '../../lib/payslips'
import type { PaginatedResult, PersonalInfo } from '../../types/api'
import Tabs from '../../components/ui/Tabs'

const PAGE_SIZE = 6

const TABS: Array<{ id: 'payslips' | 'salary' | 'tax'; label: string }> = [
  { id: 'payslips', label: 'Payslips' },
  { id: 'salary', label: 'Salary Details' },
  { id: 'tax', label: 'Tax Declarations' },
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
  <div className="rounded-xl border border-border-base bg-surface-container-lowest p-4">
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

  const canSeeTax = hasPermission('tax-declarations:submit')
  const taxYear = financialYearOf()
  const { data: taxData, isLoading: taxLoading } = useQuery({
    queryKey: ['my-tax-declaration', taxYear],
    queryFn: () => fetchMyDeclaration(taxYear),
    enabled: canSeeTax,
  })
  const taxDeclaration = taxData?.declaration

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
  const ytdEarnings = rows.reduce((sum, row) => sum + row.totalEarnings, 0)
  const ytdDeductions = rows.reduce((sum, row) => sum + row.totalDeductions, 0)

  const now = new Date()
  const currentMonthNum = now.getMonth() + 1
  const hasCurrentMonthPayslip = rows.some(
    (row) => row.payPeriod.payrollYear === now.getFullYear() && row.payPeriod.payrollMonth === currentMonthNum,
  )
  const nextPayrollDate = hasCurrentMonthPayslip
    ? new Date(now.getFullYear(), now.getMonth() + 2, 0)
    : new Date(now.getFullYear(), now.getMonth() + 1, 0)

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
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-page-title text-on-surface">Payroll</h1>
          <p className="mt-1 text-sm text-on-surface-variant">
            View your payslips, salary details and tax information.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2 rounded-lg border border-border-base bg-surface-container-lowest px-3.5 py-2">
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
        </div>
      </div>

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile
          icon={Wallet}
          tone="success"
          label="Last Paid Salary"
          value={latest ? formatInr(latest.netSalary) : '—'}
          sublabel={latest ? monthLabel(latest.payPeriod.payrollMonth, latest.payPeriod.payrollYear) : 'No payslips yet'}
        />
        <StatTile
          icon={CalendarClock}
          tone="warning"
          label="Next Payroll Date"
          value={formatDate(nextPayrollDate)}
          sublabel={hasCurrentMonthPayslip ? 'Upcoming' : 'Processing this month'}
        />
        <StatTile
          icon={IndianRupee}
          tone="primary"
          label="Total Earnings (YTD)"
          value={formatInr(ytdEarnings)}
          sublabel={fyLabel(fyStartYear)}
        />
        <StatTile
          icon={FileText}
          tone="secondary"
          label="Total Deductions (YTD)"
          value={formatInr(ytdDeductions)}
          sublabel={fyLabel(fyStartYear)}
        />
      </div>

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
                <select value={statusFilter} onChange={(event) => handleStatusChange(event.target.value)} className={payrollSelectClass}>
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
                      <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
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
                          <tr key={row.payPeriod.payrollRunId} className="hover:bg-surface-container-low">
                            <td className="px-5 py-3 font-semibold text-on-surface">
                              {monthLabel(row.payPeriod.payrollMonth, row.payPeriod.payrollYear)}
                            </td>
                            <td className="px-5 py-3 text-on-surface-variant">{formatDate(row.payPeriod.payDate)}</td>
                            <td className="px-5 py-3 text-on-surface-variant">{formatInr(row.grossEarnings)}</td>
                            <td className="px-5 py-3 text-on-surface-variant">{formatInr(row.totalDeductions)}</td>
                            <td className="px-5 py-3 font-semibold text-on-surface">{formatInr(row.netSalary)}</td>
                            <td className="px-5 py-3">
                              <Badge status={badgeStatusFor(row)} label={badgeStatusFor(row) === 'PAID' ? 'Paid' : 'Pending'} />
                            </td>
                            <td className="px-5 py-3">
                              <div className="flex items-center gap-3">
                                <button
                                  type="button"
                                  onClick={() => setSelectedRow(row)}
                                  className="flex items-center gap-1.5 text-caption font-semibold text-primary hover:underline"
                                >
                                  <Eye size={14} />
                                  View
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handlePdf(row)}
                                  disabled={pdfItemId === row.payrollItemId}
                                  aria-label={`Download payslip PDF for ${monthLabel(row.payPeriod.payrollMonth, row.payPeriod.payrollYear)}`}
                                  className="flex items-center gap-1.5 text-caption font-semibold text-on-surface-variant hover:text-primary disabled:opacity-50"
                                >
                                  <Download size={14} />
                                  {pdfItemId === row.payrollItemId ? 'Preparing…' : 'Download PDF'}
                                </button>
                              </div>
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
                  <LineTotals title="Employer Contributions" lines={latest.employerContributions} total={latest.totalEmployerContributions} />
                </div>
              )}
              {latest && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3">
                  <span className="text-sm font-semibold text-on-surface">Net Salary</span>
                  <span className="text-lg font-bold text-primary">{formatInr(latest.netSalary)}</span>
                </div>
              )}
            </Card>
          )}

          {tab === 'tax' &&
            (hasPermission('tax-declarations:submit') ? (
              <MyTaxDeclaration />
            ) : (
              <Card className="px-5 py-10 text-center text-sm text-on-surface-variant">
                Contact HR to submit or update your investment declarations for {fyLabel(fyStartYear)}.
              </Card>
            ))}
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
                {bank.pending && <dd className="pt-1 text-xs text-warning-text">A change is waiting for HR approval.</dd>}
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
            {!canSeeTax ? (
              <p className="mt-3 text-sm text-on-surface-variant">Contact HR for your tax details.</p>
            ) : taxLoading ? (
              <p className="mt-3 text-sm text-on-surface-variant">Loading…</p>
            ) : taxDeclaration ? (
              <dl className="mt-3 space-y-1 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-on-surface-variant">PAN</dt>
                  <dd className="font-mono text-on-surface">{maskedPan ?? 'Not added'}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-on-surface-variant">Tax regime</dt>
                  <dd className="font-semibold text-on-surface">{taxDeclaration.taxRegime === 'NEW' ? 'New regime' : 'Old regime'}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-on-surface-variant">Financial year</dt>
                  <dd className="text-on-surface">{fyLabel(Number(taxYear.slice(0, 4)))}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-on-surface-variant">Declaration</dt>
                  <dd>
                    <Badge status={taxDeclaration.status} />
                  </dd>
                </div>
              </dl>
            ) : (
              <div className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-on-surface-variant">PAN</span>
                  <span className="font-mono text-on-surface">{maskedPan ?? 'Not added'}</span>
                </div>
                <p className="text-on-surface-variant">
                  You haven&apos;t chosen a tax regime for {fyLabel(Number(taxYear.slice(0, 4)))} yet. Submit one under the Tax Declarations tab.
                </p>
              </div>
            )}
          </Card>

          <Card className="border-primary/20 bg-primary/5">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Headset size={18} />
              </span>
              <div>
                <p className="text-body-semibold text-on-surface">Need Help?</p>
                <p className="mt-0.5 text-sm text-on-surface-variant">
                  {profile?.user.fullName ? `Hi ${profile.user.fullName.split(' ')[0]}, for` : 'For'} any payroll related queries, please contact HR.
                </p>
                <a
                  href="tel:+916369925623"
                  className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                  Contact HR →
                </a>
              </div>
            </div>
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
