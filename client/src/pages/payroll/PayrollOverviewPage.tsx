import {
  Banknote,
  CalendarClock,
  ChevronDown,
  Clock,
  FileCheck2,
  FileText,
  IndianRupee,
  Plus,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Link } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import StatTile from '../../components/ui/StatTile'
import { formatInr, mockPayrollRuns, payrollSummaryChart } from '../../lib/payrollMockData'

const timelineSteps = [
  { label: 'Preparation', description: 'Configure data and review attendance', state: 'current' as const },
  { label: 'Calculation', description: 'Calculate salary, deductions and contributions', state: 'upcoming' as const },
  { label: 'Approval', description: 'Review and approve payroll', state: 'upcoming' as const },
  { label: 'Finalization', description: 'Finalize and lock payroll', state: 'upcoming' as const },
  { label: 'Payment', description: 'Process salary payments', state: 'upcoming' as const },
  { label: 'Payslip', description: 'Generate and publish payslips', state: 'upcoming' as const },
]

const reminders = [
  { label: 'Process September 2026 payroll', description: 'Payroll is not yet created for this month', due: 'Sep 25, 2026', tone: 'bg-danger/10 text-danger-text', icon: Clock },
  { label: 'Collect tax declarations', description: '3 employees pending submission', due: 'Oct 15, 2026', tone: 'bg-warning/10 text-warning-text', icon: FileCheck2 },
  { label: 'Verify statutory challans', description: 'Check PF/ESI payment status', due: 'Oct 10, 2026', tone: 'bg-info/10 text-info-text', icon: ShieldCheck },
  { label: 'Generate Form 16', description: 'Prepare Form 16 for FY 2026-27', due: 'Apr 30, 2027', tone: 'bg-primary/10 text-primary', icon: FileText },
]

const chartFormatter = (value: number) => `₹${(value / 100000).toFixed(1)}L`

const PayrollOverviewPage = () => (
  <div className="space-y-6">
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="mt-1 text-page-title text-on-surface">Payroll Overview</h1>
        <p className="mt-1 text-sm text-on-surface-variant">
          Manage payroll, salary components, statutory deductions and payments.
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg border border-border-base bg-surface-container-lowest px-3.5 py-2 text-sm font-semibold text-on-surface"
        >
          <CalendarClock size={16} className="text-on-surface-variant" />
          September 2026
          <ChevronDown size={14} className="text-on-surface-variant" />
        </button>
        <Link
          to="/payroll/runs"
          className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
        >
          <Plus size={16} />
          Create Payroll Run
        </Link>
      </div>
    </div>

    <div className="grid grid-cols-2 gap-gutter lg:grid-cols-5">
      <StatTile icon={Users} tone="primary" label="Total Employees" value="6" sublabel="5 Active · 1 Inactive" />
      <StatTile icon={IndianRupee} tone="success" label="Payroll This Month" value="₹0" sublabel="Not yet processed" />
      <StatTile icon={FileText} tone="secondary" label="Total Deductions" value="₹0" sublabel="PF, ESI, PT, TDS" />
      <StatTile icon={Banknote} tone="warning" label="Employer Contribution" value="₹0" sublabel="PF, ESI, etc." />
      <StatTile icon={Clock} tone="danger" label="Pending Payments" value="0" sublabel="All payments completed" />
    </div>

    <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
      <Card className="lg:col-span-4">
        <h2 className="text-section-heading text-on-surface">Payroll Timeline</h2>
        <ol className="mt-4 space-y-5">
          {timelineSteps.map((step, index) => (
            <li key={step.label} className="relative flex gap-3 pl-1">
              {index < timelineSteps.length - 1 && (
                <span className="absolute left-[7px] top-5 h-full w-px bg-border-base" aria-hidden="true" />
              )}
              <span
                className={`relative z-10 mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border-2 ${
                  step.state === 'current' ? 'border-primary bg-primary' : 'border-outline-variant bg-surface-container-lowest'
                }`}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className={`text-body-semibold ${step.state === 'current' ? 'text-on-surface' : 'text-on-surface'}`}>
                    {step.label}
                  </p>
                  {step.state === 'current' && (
                    <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-caption text-on-surface-variant">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Card>

      <Card className="lg:col-span-8">
        <div className="flex items-center justify-between">
          <h2 className="text-section-heading text-on-surface">Payroll Summary</h2>
          <span className="rounded-lg border border-border-base px-3 py-1.5 text-caption font-semibold text-on-surface-variant">
            Last 6 Months
          </span>
        </div>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={payrollSummaryChart} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-base)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--color-on-surface-variant)' }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={chartFormatter} tick={{ fontSize: 11, fill: 'var(--color-on-surface-variant)' }} axisLine={false} tickLine={false} width={48} />
              <Tooltip formatter={(value) => formatInr(Number(value))} contentStyle={{ borderRadius: 8, borderColor: 'var(--color-border-base)', fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} formatter={(value) => value} />
              <Bar dataKey="netSalary" stackId="a" fill="var(--color-primary)" name="Net Salary" radius={[0, 0, 0, 0]} />
              <Bar dataKey="deductions" stackId="a" fill="var(--color-tertiary)" name="Deductions" />
              <Bar dataKey="employerContribution" stackId="a" fill="var(--color-secondary)" name="Employer Contribution" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>

    <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
      <Card className="p-0 lg:col-span-8">
        <div className="flex items-center justify-between p-5 pb-0">
          <h2 className="text-section-heading text-on-surface">Recent Payroll Runs</h2>
          <Link to="/payroll/runs" className="text-caption font-semibold text-primary hover:underline">
            View All
          </Link>
        </div>
        <div className="mt-4 overflow-x-auto table-scroll">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
              <tr>
                <th className="px-5 py-3">Month</th>
                <th className="px-5 py-3">Year</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Employees</th>
                <th className="px-5 py-3">Net Salary</th>
                <th className="px-5 py-3">Created On</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-base">
              {mockPayrollRuns.slice(0, 5).map((run) => (
                <tr key={`${run.month}-${run.year}`} className="hover:bg-surface-container-low">
                  <td className="px-5 py-3 font-semibold text-on-surface">{run.month}</td>
                  <td className="px-5 py-3 text-on-surface-variant">{run.year}</td>
                  <td className="px-5 py-3">
                    <Badge status={run.status} />
                  </td>
                  <td className="px-5 py-3 text-on-surface-variant">{run.employees}</td>
                  <td className="px-5 py-3 text-on-surface-variant">{formatInr(run.netSalary)}</td>
                  <td className="px-5 py-3 text-on-surface-variant">{run.createdOn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="lg:col-span-4">
        <div className="flex items-center justify-between">
          <h2 className="text-section-heading text-on-surface">Important Reminders</h2>
          <button type="button" className="text-caption font-semibold text-primary hover:underline">
            View All
          </button>
        </div>
        <div className="mt-3 flex flex-col divide-y divide-border-base">
          {reminders.map((reminder) => (
            <div key={reminder.label} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${reminder.tone}`}>
                <reminder.icon size={16} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-body-semibold text-on-surface">{reminder.label}</p>
                <p className="truncate text-caption text-on-surface-variant">{reminder.description}</p>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-surface-container-high px-2.5 py-1 text-xs font-semibold text-on-surface-variant">
                {reminder.due}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  </div>
)

export default PayrollOverviewPage
