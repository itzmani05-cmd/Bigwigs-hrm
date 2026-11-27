import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { RunDetail } from '@/features/payroll/api/payroll'
import type { PayrollRunActions } from '@/features/payroll/hooks/usePayrollRunActions'
import { renderWithProviders } from '@/test/utils'
import { RunActions } from './RunActions'

const permissions = new Set<string>()
vi.mock('@/shared/context/AuthContext', () => ({
  useAuth: () => ({ hasPermission: (key: string) => permissions.has(key) }),
}))

const run = (status: string) =>
  ({
    status,
    label: 'October 2026',
    employees: 3,
    itemCounts: { calculated: 2, hold: 1 },
    payments: { pending: 0, failed: 0, paid: 0, pendingAmount: 0 },
    payslips: { generated: 0, published: 0 },
  }) as unknown as RunDetail

const mutate = vi.fn()
const idle = { mutate, isPending: false }
const actions = {
  calculateMutation: idle,
  actionMutation: idle,
  payMutation: idle,
  publishMutation: idle,
  deleteMutation: idle,
  exportMutation: idle,
  busy: false,
} as unknown as PayrollRunActions

const buttons = (status: string) => {
  renderWithProviders(<RunActions run={run(status)} actions={actions} />)
  return screen.queryAllByRole('button').map((button) => button.textContent)
}

beforeEach(() => {
  mutate.mockClear()
  permissions.clear()
  permissions.add('payroll:process').add('payroll:approve')
})

describe('payroll run actions', () => {
  it.each([
    ['DRAFT', ['Calculate Payroll', 'Cancel', 'Delete']],
    ['CALCULATED', ['Export', 'Recalculate', 'Approve', 'Cancel']],
    ['APPROVED', ['Export', 'Reopen', 'Finalize', 'Cancel']],
    ['FINALIZED', ['Export']],
    ['CANCELLED', ['Export', 'Delete']],
  ])('a %s run offers only %j', (status, expected) => {
    expect(buttons(status)).toEqual(expected)
  })

  it('offers no finalize without the approve permission', () => {
    permissions.delete('payroll:approve')

    expect(buttons('APPROVED')).toEqual(['Export', 'Cancel'])
  })

  it('finalizes only after confirming, saying who is skipped', async () => {
    const user = userEvent.setup()
    renderWithProviders(<RunActions run={run('APPROVED')} actions={actions} />)

    await user.click(screen.getByRole('button', { name: 'Finalize' }))
    expect(screen.getByRole('dialog')).toHaveTextContent('2 employee(s); 1 on hold are skipped')
    expect(mutate).not.toHaveBeenCalled()

    await user.click(screen.getAllByRole('button', { name: 'Finalize' }).at(-1)!)
    expect(mutate).toHaveBeenCalledWith('finalize')
  })
})
