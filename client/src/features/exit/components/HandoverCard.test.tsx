import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '@/test/utils'
import HandoverCard from './HandoverCard'

const state = { preview: null as any }
const handover = vi.fn()
vi.mock('@/features/exit/api/exit', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/features/exit/api/exit')>()),
  fetchHandover: () => Promise.resolve(state.preview),
  handoverExit: (...args: unknown[]) => handover(...args),
}))
vi.mock('@/shared/api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/shared/api/client')>()),
  api: {
    get: () =>
      Promise.resolve({
        data: {
          items: [
            { id: 'arun', firstName: 'Arun', lastName: null, displayName: null },
            { id: 'meera', firstName: 'Meera', lastName: 'S', displayName: null },
          ],
        },
      }),
  },
}))
vi.mock('sonner', () => ({ toast: { success: vi.fn(), info: vi.fn(), error: vi.fn() } }))

const FULL = {
  reports: [
    { id: 'r1', name: 'Ravi' },
    { id: 'r2', name: 'Sita' },
  ],
  teams: [{ id: 't1', name: 'Platform' }],
  projects: [{ id: 'p1', name: 'HRM' }],
  openTasks: 4,
  pendingApprovals: 2,
}

const chooseManager = async () => {
  await waitFor(() => expect(screen.getByRole('option', { name: 'Meera S' })).toBeInTheDocument())
  await userEvent.selectOptions(screen.getByLabelText('New manager'), 'meera')
}

describe('HandoverCard', () => {
  beforeEach(() => {
    handover.mockReset()
    handover.mockResolvedValue({
      reports: 2,
      teams: 1,
      projects: 1,
      tasks: 4,
      approvals: 2,
      skippedApprovals: 0,
      newManager: 'Meera S',
    })
    state.preview = FULL
  })

  it('OFF-HO-UI-01 lists everything the leaver owns, with team and project names', async () => {
    renderWithProviders(<HandoverCard exitId="x1" employeeId="arun" />)
    expect(await screen.findByText(/Team members who report to them/)).toBeInTheDocument()
    expect(screen.getByText(/Platform/)).toBeInTheDocument()
    expect(screen.getByText(/HRM/)).toBeInTheDocument()
    expect(screen.getByText(/Open tasks assigned to them/)).toBeInTheDocument()
    expect(screen.getByText(/waiting for their approval/)).toBeInTheDocument()
  })

  it('OFF-HO-UI-02 says so when they manage nothing', async () => {
    state.preview = { reports: [], teams: [], projects: [], openTasks: 0, pendingApprovals: 0 }
    renderWithProviders(<HandoverCard exitId="x1" employeeId="arun" />)
    expect(await screen.findByText(/manage anyone or anything/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Hand over' })).not.toBeInTheDocument()
  })

  it('OFF-HO-UI-03 hides categories that are empty', async () => {
    state.preview = { ...FULL, teams: [], projects: [], pendingApprovals: 0 }
    renderWithProviders(<HandoverCard exitId="x1" employeeId="arun" />)
    expect(await screen.findByText(/Team members who report to them/)).toBeInTheDocument()
    expect(screen.queryByText(/Teams they lead/)).not.toBeInTheDocument()
    expect(screen.queryByText(/Projects they own/)).not.toBeInTheDocument()
  })

  it('OFF-HO-UI-04 the button stays disabled until a new manager is chosen', async () => {
    renderWithProviders(<HandoverCard exitId="x1" employeeId="arun" />)
    const button = await screen.findByRole('button', { name: 'Hand over' })
    expect(button).toBeDisabled()

    await chooseManager()
    expect(button).toBeEnabled()
  })

  it('OFF-HO-UI-05 the leaver cannot be chosen as their own replacement', async () => {
    renderWithProviders(<HandoverCard exitId="x1" employeeId="arun" />)
    await screen.findByRole('button', { name: 'Hand over' })
    await waitFor(() => expect(screen.getByRole('option', { name: 'Meera S' })).toBeInTheDocument())
    expect(screen.queryByRole('option', { name: 'Arun' })).not.toBeInTheDocument()
  })

  it('OFF-HO-UI-06 hands everything over by default', async () => {
    renderWithProviders(<HandoverCard exitId="x1" employeeId="arun" />)
    await screen.findByRole('button', { name: 'Hand over' })
    await chooseManager()
    await userEvent.click(screen.getByRole('button', { name: 'Hand over' }))

    await waitFor(() =>
      expect(handover).toHaveBeenCalledWith('x1', {
        newManagerId: 'meera',
        include: { reports: true, teams: true, projects: true, tasks: true, approvals: true },
      }),
    )
  })

  it('OFF-HO-UI-07 unticked categories are left out of the request', async () => {
    renderWithProviders(<HandoverCard exitId="x1" employeeId="arun" />)
    await screen.findByText(/Teams they lead/)
    await userEvent.click(screen.getByRole('checkbox', { name: /Teams they lead/ }))
    await userEvent.click(screen.getByRole('checkbox', { name: /Open tasks/ }))
    await chooseManager()
    await userEvent.click(screen.getByRole('button', { name: 'Hand over' }))

    await waitFor(() =>
      expect(handover).toHaveBeenCalledWith('x1', {
        newManagerId: 'meera',
        include: { reports: true, teams: false, projects: true, tasks: false, approvals: true },
      }),
    )
  })

  it('OFF-HO-UI-08 the button is disabled when every category is unticked', async () => {
    renderWithProviders(<HandoverCard exitId="x1" employeeId="arun" />)
    await screen.findByText(/Teams they lead/)
    await chooseManager()
    for (const box of screen.getAllByRole('checkbox')) await userEvent.click(box)
    expect(screen.getByRole('button', { name: 'Hand over' })).toBeDisabled()
  })
})
