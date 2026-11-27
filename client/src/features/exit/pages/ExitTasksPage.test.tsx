import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '@/test/utils'
import ExitTasksPage from './ExitTasksPage'

const task = (over: Record<string, unknown> = {}) => ({
  itemId: 'i1',
  title: 'Knowledge transfer',
  description: null,
  role: 'MANAGER',
  dueDate: '2026-11-23T00:00:00.000Z',
  overdue: false,
  isRequired: true,
  status: 'PENDING',
  kind: 'MANUAL',
  exit: {
    id: 'x1',
    status: 'NOTICE_PERIOD',
    lastWorkingDay: '2026-11-30T00:00:00.000Z',
    employeeId: 'e1',
    employeeName: 'Arun',
  },
  ...over,
})

const empty = { MANAGER: [], IT: [], FINANCE: [], HR: [] }
const state = { summary: null as any }
const update = vi.fn().mockResolvedValue({})
vi.mock('@/features/exit/api/exit', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/features/exit/api/exit')>()),
  fetchExitTasks: () => Promise.resolve(state.summary),
  updateExitTask: (...args: unknown[]) => update(...args),
}))

describe('ExitTasksPage', () => {
  beforeEach(() => {
    update.mockClear()
    state.summary = { roles: [], tasks: empty, overdue: 0, total: 0 }
  })

  it('OFF-DASH-UI-01 says there is nothing to do when no steps are assigned', async () => {
    renderWithProviders(<ExitTasksPage />)
    expect(await screen.findByText('Nothing to do')).toBeInTheDocument()
  })

  it('OFF-DASH-UI-02 groups steps under their role with the role job description', async () => {
    state.summary = {
      roles: ['MANAGER', 'IT'],
      tasks: {
        ...empty,
        MANAGER: [task()],
        IT: [task({ itemId: 'i2', title: 'Assets returned', role: 'IT', kind: 'AUTO' })],
      },
      overdue: 0,
      total: 2,
    }
    renderWithProviders(<ExitTasksPage />)

    expect(await screen.findByText('Handover and knowledge transfer')).toBeInTheDocument()
    expect(screen.getByText('Revoke access and collect devices')).toBeInTheDocument()
    expect(screen.getByText('Knowledge transfer')).toBeInTheDocument()
    expect(screen.queryByText('Settlement and dues')).not.toBeInTheDocument()
    expect(screen.getByText('2 open')).toBeInTheDocument()
  })

  it('OFF-DASH-UI-03 shows the employee and last working day on each step', async () => {
    state.summary = { roles: ['MANAGER'], tasks: { ...empty, MANAGER: [task()] }, overdue: 0, total: 1 }
    renderWithProviders(<ExitTasksPage />)
    expect(await screen.findByText(/Arun/)).toBeInTheDocument()
    expect(screen.getByText(/last day/)).toBeInTheDocument()
  })

  it('OFF-DASH-UI-04 flags overdue steps and counts them in the subtitle', async () => {
    state.summary = {
      roles: ['MANAGER'],
      tasks: { ...empty, MANAGER: [task({ overdue: true })] },
      overdue: 1,
      total: 1,
    }
    renderWithProviders(<ExitTasksPage />)
    expect(await screen.findByText('overdue', { selector: 'span' })).toBeInTheDocument()
    expect(screen.getByText('1 open, 1 overdue')).toBeInTheDocument()
  })

  it('OFF-DASH-UI-05 a manual step has a Mark done button that sends DONE', async () => {
    state.summary = { roles: ['MANAGER'], tasks: { ...empty, MANAGER: [task()] }, overdue: 0, total: 1 }
    renderWithProviders(<ExitTasksPage />)

    await userEvent.click(await screen.findByRole('button', { name: 'Mark done' }))

    await waitFor(() => expect(update).toHaveBeenCalledWith('i1', 'DONE'))
  })

  it('OFF-DASH-UI-06 a system-verified step has no button and says it completes by itself', async () => {
    state.summary = {
      roles: ['IT'],
      tasks: { ...empty, IT: [task({ role: 'IT', kind: 'AUTO' })] },
      overdue: 0,
      total: 1,
    }
    renderWithProviders(<ExitTasksPage />)
    expect(await screen.findByText('Completes automatically')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Mark done' })).not.toBeInTheDocument()
  })
})
