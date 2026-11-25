import { screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '@/test/utils'
import EmployeeAttentionBar from './EmployeeAttentionBar'

const data = {
  onboarding: null as unknown,
  exit: null as unknown,
  tasks: { roles: [], tasks: {}, overdue: 0, total: 0 } as unknown,
}
vi.mock('@/shared/context/AuthContext', () => ({
  useAuth: () => ({ hasPermission: () => true }),
}))
vi.mock('@/features/onboarding/api/checklist', () => ({
  MY_ONBOARDING_KEY: ['checklist', 'mine'],
  fetchMyOnboarding: () => Promise.resolve(data.onboarding),
}))
vi.mock('@/features/exit/api/exit', () => ({
  EXIT_TASKS_KEY: ['exit-tasks'],
  fetchExitTasks: () => Promise.resolve(data.tasks),
  fetchMyExit: () => Promise.resolve(data.exit),
}))

describe('EmployeeAttentionBar', () => {
  beforeEach(() => {
    data.onboarding = null
    data.exit = null
    data.tasks = { roles: [], tasks: {}, overdue: 0, total: 0 }
  })

  it('ON-UI-03 renders nothing when nothing is waiting', async () => {
    const { container } = renderWithProviders(<EmployeeAttentionBar />)
    await new Promise((resolve) => setTimeout(resolve, 50))
    expect(container.querySelector('section')).toBeNull()
  })

  it('ON-UI-04 shows onboarding progress while the checklist is open', async () => {
    data.onboarding = { status: 'IN_PROGRESS', progress: { done: 3, total: 8, percent: 38 } }
    renderWithProviders(<EmployeeAttentionBar />)
    expect(await screen.findByText('Finish your onboarding')).toBeInTheDocument()
    expect(screen.getByText('3 of 8 steps done')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /onboarding/i })).toHaveAttribute('href', '/onboarding')
  })

  it('ON-UI-05 hides onboarding once it is complete', async () => {
    data.onboarding = { status: 'COMPLETED', progress: { done: 8, total: 8, percent: 100 } }
    renderWithProviders(<EmployeeAttentionBar />)
    await new Promise((resolve) => setTimeout(resolve, 50))
    expect(screen.queryByText('Finish your onboarding')).not.toBeInTheDocument()
  })

  it('OFF-UI-01 shows exit tasks waiting on the person, flagging overdue ones', async () => {
    data.tasks = { roles: ['IT'], tasks: {}, overdue: 2, total: 5 }
    renderWithProviders(<EmployeeAttentionBar />)
    expect(await screen.findByText('5 exit tasks waiting on you')).toBeInTheDocument()
    expect(screen.getByText('2 overdue')).toBeInTheDocument()
  })

  it('OFF-UI-02 uses the singular for one exit task', async () => {
    data.tasks = { roles: ['HR'], tasks: {}, overdue: 0, total: 1 }
    renderWithProviders(<EmployeeAttentionBar />)
    expect(await screen.findByText('1 exit task waiting on you')).toBeInTheDocument()
  })

  it('OFF-UI-03 reminds someone serving notice of their last working day', async () => {
    data.exit = { status: 'NOTICE_PERIOD', approvedLastDay: '2026-11-30T00:00:00.000Z' }
    renderWithProviders(<EmployeeAttentionBar />)
    expect(await screen.findByText('Your notice period is running')).toBeInTheDocument()
    await waitFor(() => expect(screen.getByText(/Last working day/)).toBeInTheDocument())
  })

  it('OFF-UI-04 says a pending resignation is waiting for approval', async () => {
    data.exit = { status: 'SUBMITTED', approvedLastDay: null }
    renderWithProviders(<EmployeeAttentionBar />)
    expect(await screen.findByText('Your resignation is in progress')).toBeInTheDocument()
    expect(screen.getByText('Waiting for approval')).toBeInTheDocument()
  })

  it.each(['CLOSED', 'REJECTED', 'WITHDRAWN'])('OFF-UI-05 shows nothing for a %s exit', async (status) => {
    data.exit = { status, approvedLastDay: null }
    const { container } = renderWithProviders(<EmployeeAttentionBar />)
    await new Promise((resolve) => setTimeout(resolve, 50))
    expect(container.querySelector('section')).toBeNull()
  })
})
