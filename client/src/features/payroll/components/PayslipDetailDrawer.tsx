import { Download } from 'lucide-react'
import Badge from '@/shared/components/ui/Badge'
import Drawer from '@/shared/components/ui/Drawer'
import { formatInr } from '@/features/payroll/api/payroll'
import { formatDate, monthLabel, type PayslipRow } from '@/features/payroll/utils/payslips'

const SectionLabel = ({ children }: { children: string }) => (
  <h3 className="text-label-caps mb-2 uppercase text-on-surface-variant">{children}</h3>
)

const LineList = ({ lines }: { lines: PayslipRow['earnings'] }) =>
  lines.length === 0 ? (
    <p className="text-sm text-on-surface-variant">None</p>
  ) : (
    <ul className="flex flex-col gap-1.5">
      {lines.map((line) => (
        <li key={line.code} className="flex items-center justify-between text-sm">
          <span className="text-on-surface-variant">{line.name}</span>
          <span className="font-semibold text-on-surface">{formatInr(line.amount)}</span>
        </li>
      ))}
    </ul>
  )

const PayslipDetailDrawer = ({
  row,
  onClose,
  onDownload,
  isDownloading,
  onDownloadPdf,
  isDownloadingPdf,
}: {
  row: PayslipRow
  onClose: () => void
  /** The CSV export, kept for people who want the figures in a spreadsheet. */
  onDownload: (row: PayslipRow) => void
  isDownloading: boolean
  onDownloadPdf: (row: PayslipRow) => void
  isDownloadingPdf: boolean
}) => (
  <Drawer
    title={monthLabel(row.payPeriod.payrollMonth, row.payPeriod.payrollYear)}
    subtitle={
      <span className="flex items-center gap-2">
        {row.payslip?.payslipNumber ?? '—'}
        <Badge
          status={row.payslip?.status === 'PUBLISHED' ? 'PAID' : 'PENDING'}
          label={row.payslip?.status === 'PUBLISHED' ? 'Paid' : 'Pending'}
        />
      </span>
    }
    onClose={onClose}
    footer={
      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={() => onDownloadPdf(row)}
          disabled={isDownloadingPdf}
          className="flex w-full items-center justify-center gap-2 rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Download size={16} />
          {isDownloadingPdf ? 'Preparing…' : 'Download Payslip (PDF)'}
        </button>
        <button
          type="button"
          onClick={() => onDownload(row)}
          disabled={isDownloading}
          className="flex w-full items-center justify-center gap-2 rounded-control border border-border-base px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isDownloading ? 'Preparing…' : 'Download as CSV'}
        </button>
      </div>
    }
  >
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-surface border border-border-base bg-surface-container-lowest shadow-sm p-3">
          <p className="text-xs text-on-surface-variant">Pay Date</p>
          <p className="text-sm font-semibold text-on-surface">{formatDate(row.payPeriod.payDate)}</p>
        </div>
        <div className="rounded-surface border border-success/20 bg-success/5 p-3">
          <p className="text-xs text-on-surface-variant">Net Salary</p>
          <p className="text-sm font-semibold text-success-text">{formatInr(row.netSalary)}</p>
        </div>
      </div>

      <div className="border-t border-border-base pt-4">
        <SectionLabel>Earnings</SectionLabel>
        <LineList lines={row.earnings} />
        {row.reimbursements.length > 0 && (
          <div className="mt-3">
            <p className="text-xs font-semibold text-on-surface-variant">Reimbursements</p>
            <div className="mt-1.5">
              <LineList lines={row.reimbursements} />
            </div>
          </div>
        )}
        <div className="mt-3 flex items-center justify-between border-t border-dashed border-border-base pt-2 text-sm font-semibold text-on-surface">
          <span>Gross Earnings</span>
          <span>{formatInr(row.grossEarnings)}</span>
        </div>
      </div>

      <div className="border-t border-border-base pt-4">
        <SectionLabel>Deductions</SectionLabel>
        <LineList lines={row.deductions} />
        {row.lop.days > 0 && (
          <div className="mt-1.5 flex items-center justify-between text-sm">
            <span className="text-on-surface-variant">
              Loss of Pay ({row.lop.days} day{row.lop.days === 1 ? '' : 's'})
            </span>
            <span className="font-semibold text-danger-text">{formatInr(row.lop.amount)}</span>
          </div>
        )}
        <div className="mt-3 flex items-center justify-between border-t border-dashed border-border-base pt-2 text-sm font-semibold text-on-surface">
          <span>Total Deductions</span>
          <span>{formatInr(row.totalDeductions)}</span>
        </div>
      </div>

      <div className="border-t border-border-base pt-4">
        <SectionLabel>Employer Contributions</SectionLabel>
        <LineList lines={row.employerContributions} />
        <div className="mt-3 flex items-center justify-between border-t border-dashed border-border-base pt-2 text-sm font-semibold text-on-surface">
          <span>Monthly CTC</span>
          <span>{formatInr(row.monthlyCtc)}</span>
        </div>
      </div>
    </div>
  </Drawer>
)

export default PayslipDetailDrawer
