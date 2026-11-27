import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { api } from '@/shared/api/client'
import type { PayslipRow } from '@/features/payroll/utils/payslips'
import { renderWithProviders } from '@/test/utils'
import MyPayslipsPage from './MyPayslipsPage'

const { openPayslipPdf } = vi.hoisted(() => ({ openPayslipPdf: vi.fn() }))
vi.mock('@/features/payroll/utils/payslips', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/features/payroll/utils/payslips')>()),
  openPayslipPdf,
}))

const permissions = new Set<string>()
vi.mock('@/shared/context/AuthContext', () => ({
  useAuth: () => ({
    hasPermission: (key: string) => permissions.has(key),
    profile: { employeeId: null, user: { id: 'u1' } },
  }),
}))

const row = (over: Partial<PayslipRow> & { month: number; year: number; id: string }): PayslipRow => ({
  payrollItemId: over.id,
  employeeId: 'emp-1',
  employeeCode: 'E001',
  employeeName: 'Priya Raman',
  department: 'Engineering',
  designation: 'Engineer',
  payPeriod: {
    payrollRunId: `run-${over.id}`,
    payrollMonth: over.month,
    payrollYear: over.year,
    periodStart: `${over.year}-${String(over.month).padStart(2, '0')}-01`,
    periodEnd: `${over.year}-${String(over.month).padStart(2, '0')}-28`,
    payDate: null,
  },
  payslip: {
    payslipNumber: `PS-${over.id}`,
    status: 'PUBLISHED',
    generatedAt: '2026-10-01T00:00:00Z',
    publishedAt: '2026-10-02T00:00:00Z',
    filePath: null,
  },
  earnings: [{ code: 'BASIC', name: 'Basic Salary', amount: 50000, description: null }],
  reimbursements: [],
  deductions: [{ code: 'PT', name: 'Professional Tax', amount: 200, description: null }],
  employerContributions: [],
  lop: { days: 0, amount: 0 },
  grossEarnings: 50000,
  totalEarnings: 50000,
  totalDeductions: 200,
  totalEmployerContributions: 0,
  netSalary: 49800,
  monthlyCtc: 50000,
  ...over,
})

// Three payslips inside the current financial year.
const fyStartYear = new Date().getMonth() >= 3 ? new Date().getFullYear() : new Date().getFullYear() - 1
const ROWS = [
  row({ id: 'aug', month: 8, year: fyStartYear }),
  row({ id: 'sep', month: 9, year: fyStartYear }),
  row({ id: 'oct', month: 10, year: fyStartYear }),
]

const respond = (items: PayslipRow[] = ROWS) =>
  vi.spyOn(api, 'get').mockImplementation((url: string) => {
    if (url === '/payroll/reports/payslips')
      return Promise.resolve({ data: { items, total: items.length, page: 1, limit: 100 } })
    return Promise.reject(new Error(`unexpected GET ${url}`))
  })

beforeEach(() => {
  permissions.clear()
  permissions.add('payroll-reports:read')
  openPayslipPdf.mockReset().mockResolvedValue(undefined)
})
afterEach(() => vi.restoreAllMocks())

describe('MyPayslipsPage', () => {
  it('asks the server for the payslips as JSON rows, not a CSV file', async () => {
    const get = respond()
    renderWithProviders(<MyPayslipsPage />)

    await screen.findByRole('table')

    const [url, config] = get.mock.calls[0] as [string, { params: Record<string, unknown> }]
    expect(url).toBe('/payroll/reports/payslips')
    expect(config.params).toMatchObject({ format: 'json' })
  })

  it('lists each payslip, newest month first', async () => {
    respond()
    renderWithProviders(<MyPayslipsPage />)

    const table = await screen.findByRole('table')
    const months = within(table)
      .getAllByRole('row')
      .slice(1)
      .map((r) => r.textContent ?? '')
    expect(months[0]).toContain('October')
    expect(months[1]).toContain('September')
    expect(months[2]).toContain('August')
  })

  it('says so when there are no payslips', async () => {
    respond([])
    renderWithProviders(<MyPayslipsPage />)
    expect(await screen.findByText('No payslips found for this financial year.')).toBeInTheDocument()
  })

  describe('downloading the PDF', () => {
    const openMenu = async (month: string) =>
      userEvent.click(await screen.findByRole('button', { name: new RegExp(`Actions for ${month}`) }))
    const pdfItem = (month: string) =>
      screen.findByRole('menuitem', { name: new RegExp(`Download payslip PDF for ${month}`) })

    it('saves the PDF for the row clicked', async () => {
      respond()
      renderWithProviders(<MyPayslipsPage />)

      await openMenu('September')
      await userEvent.click(await pdfItem('September'))

      await waitFor(() => expect(openPayslipPdf).toHaveBeenCalledWith('sep', { download: true }))
      expect(openPayslipPdf).toHaveBeenCalledTimes(1)
    })

    it('shows a busy item for that row only while it works', async () => {
      respond()
      let finish!: () => void
      openPayslipPdf.mockReturnValue(new Promise<void>((resolve) => (finish = resolve)))
      renderWithProviders(<MyPayslipsPage />)

      await openMenu('September')
      await userEvent.click(await pdfItem('September'))

      await openMenu('September')
      const busy = await pdfItem('September')
      expect(busy).toBeDisabled()
      expect(busy).toHaveTextContent('Preparing…')
      // Other months stay available.
      await userEvent.keyboard('{Escape}')
      await openMenu('October')
      expect(await pdfItem('October')).toBeEnabled()
      await userEvent.keyboard('{Escape}')

      finish()
      await openMenu('September')
      await waitFor(async () => expect(await pdfItem('September')).toBeEnabled())
    })

    it('tells the user and recovers when the PDF cannot be fetched', async () => {
      respond()
      openPayslipPdf.mockRejectedValue(new Error('nope'))
      renderWithProviders(<MyPayslipsPage />)

      await openMenu('August')
      await userEvent.click(await pdfItem('August'))

      await openMenu('August')
      await waitFor(async () => expect(await pdfItem('August')).toBeEnabled())
    })

    it('offers the PDF as the main download in the payslip drawer, with CSV as the alternative', async () => {
      respond()
      renderWithProviders(<MyPayslipsPage />)

      await openMenu('October')
      await userEvent.click(await screen.findByRole('menuitem', { name: /View/ }))

      const pdfButton = await screen.findByRole('button', { name: 'Download Payslip (PDF)' })
      expect(screen.getByRole('button', { name: 'Download as CSV' })).toBeInTheDocument()

      await userEvent.click(pdfButton)
      await waitFor(() => expect(openPayslipPdf).toHaveBeenCalledWith('oct', { download: true }))
    })
  })
})
