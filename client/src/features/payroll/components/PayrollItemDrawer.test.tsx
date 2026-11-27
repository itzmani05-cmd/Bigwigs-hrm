import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ReactElement } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ConfirmContext } from '@/shared/context/confirmContext'
import type { RunItemDetail } from '@/features/payroll/api/payroll'
import { renderWithProviders } from '@/test/utils'
import PayrollItemDrawer from './PayrollItemDrawer'

const { fetchRunItem, failPayment } = vi.hoisted(() => ({ fetchRunItem: vi.fn(), failPayment: vi.fn() }))
vi.mock('@/features/payroll/api/payroll', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/features/payroll/api/payroll')>()),
  fetchRunItem,
  failPayment,
}))

const { openPayslipPdf } = vi.hoisted(() => ({ openPayslipPdf: vi.fn() }))
vi.mock('@/features/payroll/utils/payslips', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/features/payroll/utils/payslips')>()),
  openPayslipPdf,
}))

const permissions = new Set<string>()
vi.mock('@/shared/context/AuthContext', () => ({
  useAuth: () => ({ hasPermission: (key: string) => permissions.has(key) }),
}))

const item = (paymentStatus: string): RunItemDetail =>
  ({
    id: 'item-1',
    payrollRunId: 'run-1',
    employee: {
      id: 'emp-1',
      employeeCode: 'BW-001',
      name: 'Priya Raman',
      department: { id: 'd', name: 'Engineering' },
    },
    status: 'PROCESSED',
    attendance: {
      calendarDays: 31,
      workingDays: 22,
      paidDays: 22,
      presentDays: 22,
      absentDays: 0,
      paidLeaveDays: 0,
      unpaidLeaveDays: 0,
      halfDays: 0,
    },
    lop: { days: 0, baseAmount: 0, dailyRate: 0, amount: 0, entries: [] },
    earnings: [],
    deductions: [],
    employerContributions: [],
    adjustments: [],
    tds: null,
    totals: { totalEarnings: 50000, totalDeductions: 2000, totalEmployerContributions: 1800, netSalary: 48000 },
    payments: [
      {
        id: 'pay-1',
        amount: 48000,
        method: 'BANK_TRANSFER',
        status: paymentStatus,
        transactionRef: null,
        paidAt: null,
        failedAt: null,
        failureReason: null,
      },
    ],
    payslip: null,
  }) as unknown as RunItemDetail

const confirm = vi.fn()
const renderDrawer = (ui: ReactElement) =>
  renderWithProviders(<ConfirmContext.Provider value={confirm}>{ui}</ConfirmContext.Provider>)

const drawer = (
  <PayrollItemDrawer runId="run-1" runStatus="FINALIZED" itemId="item-1" onClose={vi.fn()} onItemReplaced={vi.fn()} />
)

describe('PayrollItemDrawer — mark payment as failed', () => {
  beforeEach(() => {
    permissions.clear()
    fetchRunItem.mockReset()
    failPayment.mockReset()
    confirm.mockReset()
  })

  it('is hidden from users who cannot approve payroll', async () => {
    fetchRunItem.mockResolvedValue(item('PENDING'))
    renderDrawer(drawer)

    await screen.findByText('Payment')
    expect(screen.queryByRole('button', { name: 'Mark as failed' })).not.toBeInTheDocument()
  })

  it.each(['PAID', 'FAILED', 'REVERSED'])('is not offered for a %s payment', async (status) => {
    permissions.add('payroll:approve')
    fetchRunItem.mockResolvedValue(item(status))
    renderDrawer(drawer)

    await screen.findByText('Payment')
    expect(screen.queryByRole('button', { name: 'Mark as failed' })).not.toBeInTheDocument()
  })

  it('requires a reason and a confirmation, then calls the existing route', async () => {
    permissions.add('payroll:approve')
    fetchRunItem.mockResolvedValue(item('PENDING'))
    failPayment.mockResolvedValue({})
    confirm.mockResolvedValue(true)
    renderDrawer(drawer)

    await userEvent.click(await screen.findByRole('button', { name: 'Mark as failed' }))
    const submit = screen.getByRole('button', { name: 'Mark as Failed' })
    expect(submit).toBeDisabled()

    await userEvent.type(screen.getByPlaceholderText(/Bank rejected/), '  Invalid account number  ')
    await userEvent.click(submit)

    await waitFor(() => expect(failPayment).toHaveBeenCalledWith('run-1', 'pay-1', 'Invalid account number'))
    expect(confirm).toHaveBeenCalledWith(expect.objectContaining({ tone: 'danger' }))
  })

  it('does nothing when the confirmation is cancelled', async () => {
    permissions.add('payroll:approve')
    fetchRunItem.mockResolvedValue(item('PROCESSING'))
    confirm.mockResolvedValue(false)
    renderDrawer(drawer)

    await userEvent.click(await screen.findByRole('button', { name: 'Mark as failed' }))
    await userEvent.type(screen.getByPlaceholderText(/Bank rejected/), 'Bounced')
    await userEvent.click(screen.getByRole('button', { name: 'Mark as Failed' }))

    await waitFor(() => expect(confirm).toHaveBeenCalled())
    expect(failPayment).not.toHaveBeenCalled()
  })
})

describe('PayrollItemDrawer — payslip PDF', () => {
  const withPayslip = (status = 'PUBLISHED') =>
    ({
      ...item('PAID'),
      payslip: { id: 'ps-1', payslipNumber: 'PS-202610-BW-001', status, publishedAt: null },
    }) as unknown as RunItemDetail

  beforeEach(() => {
    permissions.clear()
    fetchRunItem.mockReset()
    openPayslipPdf.mockReset().mockResolvedValue(undefined)
  })

  it('opens the payslip for someone who can read organisation-wide payroll reports', async () => {
    permissions.add('payroll-reports:read-all')
    fetchRunItem.mockResolvedValue(withPayslip())
    renderDrawer(drawer)

    await userEvent.click(await screen.findByRole('button', { name: 'View payslip PDF' }))

    // Addressed by the payroll item's id, which is what the server looks up.
    await waitFor(() => expect(openPayslipPdf).toHaveBeenCalledWith('item-1'))
  })

  it('also works for a payslip not yet published (HR can preview it)', async () => {
    permissions.add('payroll-reports:read-all')
    fetchRunItem.mockResolvedValue(withPayslip('GENERATED'))
    renderDrawer(drawer)
    expect(await screen.findByRole('button', { name: 'View payslip PDF' })).toBeInTheDocument()
  })

  it('is hidden without that permission', async () => {
    permissions.add('payroll:approve')
    fetchRunItem.mockResolvedValue(withPayslip())
    renderDrawer(drawer)

    await screen.findByText(/Payslip PS-202610-BW-001/)
    expect(screen.queryByRole('button', { name: 'View payslip PDF' })).not.toBeInTheDocument()
  })

  it('is hidden when there is no payslip yet (the run is not finalized)', async () => {
    permissions.add('payroll-reports:read-all')
    fetchRunItem.mockResolvedValue(item('PENDING'))
    renderDrawer(drawer)

    await screen.findByText('Payment')
    expect(screen.queryByRole('button', { name: 'View payslip PDF' })).not.toBeInTheDocument()
  })

  it('shows a busy button, then recovers if it cannot be opened', async () => {
    permissions.add('payroll-reports:read-all')
    fetchRunItem.mockResolvedValue(withPayslip())
    openPayslipPdf.mockRejectedValue(new Error('nope'))
    renderDrawer(drawer)

    await userEvent.click(await screen.findByRole('button', { name: 'View payslip PDF' }))

    await waitFor(() => expect(screen.getByRole('button', { name: 'View payslip PDF' })).toBeEnabled())
  })
})
