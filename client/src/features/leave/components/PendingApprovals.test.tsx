import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { api } from '@/shared/api/client'
import { renderWithProviders } from '@/test/utils'
import type { LeaveRequest } from '@/shared/types/api'
import PendingApprovals from './PendingApprovals'

// Approvers who can't read the whole company still get the list and the decision buttons.
vi.mock('@/shared/context/AuthContext', () => ({ useAuth: () => ({ hasPermission: () => false }) }))

const pending = {
  id: 'lr-1',
  startDate: '2026-10-10T00:00:00.000Z',
  endDate: '2026-10-11T00:00:00.000Z',
  appliedAt: '2026-10-01T09:00:00.000Z',
  durationDays: 2,
  isHalfDay: false,
  reason: 'Family function',
  status: 'PENDING',
  approvals: [],
  employee: {
    id: 'e-1',
    employeeCode: 'EMP001',
    firstName: 'Priya',
    lastName: 'Raman',
    displayName: null,
    departmentId: null,
    department: null,
    designation: { name: 'Analyst' },
  },
  leaveType: { name: 'Casual Leave' },
} as unknown as LeaveRequest

afterEach(() => vi.restoreAllMocks())

describe('PendingApprovals', () => {
  it('shows an empty state when nothing is waiting', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: [] })
    renderWithProviders(<PendingApprovals />)
    expect(await screen.findByText("You're all caught up.")).toBeInTheDocument()
    expect(screen.getByText('Leave requests from your team appear here for your decision.')).toBeInTheDocument()
  })

  it('lists pending requests with who, what and why', async () => {
    const get = vi.spyOn(api, 'get').mockResolvedValue({ data: [pending] })
    renderWithProviders(<PendingApprovals />)

    // Once in the list and once in the detail pane, which opens the first request.
    expect((await screen.findAllByText('Priya Raman')).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/Family function/).length).toBeGreaterThan(0)
    expect(get).toHaveBeenCalledWith('/leave-requests/pending-approvals')
  })

  it('approves with the typed comment', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: [pending] })
    const post = vi.spyOn(api, 'post').mockResolvedValue({ data: {} })
    renderWithProviders(<PendingApprovals />)

    await userEvent.type(await screen.findByPlaceholderText('Enjoy your break, or ask for a handover first'), 'Enjoy')
    await userEvent.click(screen.getByRole('button', { name: 'Approve' }))

    await waitFor(() => expect(post).toHaveBeenCalledWith('/leave-requests/lr-1/approve', { comments: 'Enjoy' }))
  })

  it.each([
    ['Reject', 'reject'],
    ['Send back for changes', 'send-back'],
  ])('%s calls the matching endpoint', async (label, action) => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: [pending] })
    const post = vi.spyOn(api, 'post').mockResolvedValue({ data: {} })
    renderWithProviders(<PendingApprovals />)

    await userEvent.click(await screen.findByRole('button', { name: label }))
    await waitFor(() => expect(post).toHaveBeenCalledWith(`/leave-requests/lr-1/${action}`, { comments: undefined }))
  })

  it('shows the API error when loading fails', async () => {
    vi.spyOn(api, 'get').mockRejectedValue(new Error('boom'))
    renderWithProviders(<PendingApprovals />)
    expect(await screen.findByText('Could not load pending approvals.')).toBeInTheDocument()
  })
})
