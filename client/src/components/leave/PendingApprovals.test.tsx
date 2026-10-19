import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { api } from '../../lib/api'
import { renderWithProviders } from '../../test/utils'
import type { LeaveRequest } from '../../types/api'
import PendingApprovals from './PendingApprovals'

const pending = {
  id: 'lr-1',
  startDate: '2026-10-10T00:00:00.000Z',
  endDate: '2026-10-11T00:00:00.000Z',
  durationDays: 2,
  reason: 'Family function',
  status: 'PENDING',
  employee: { firstName: 'Priya', lastName: 'Raman', displayName: null },
  leaveType: { name: 'Casual Leave' },
} as unknown as LeaveRequest

afterEach(() => vi.restoreAllMocks())

describe('PendingApprovals', () => {
  it('shows an empty state when nothing is waiting', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: [] })
    renderWithProviders(<PendingApprovals />)
    expect(await screen.findByText('No approvals waiting.')).toBeInTheDocument()
    expect(screen.getByText('Leave requests from your team appear here for your decision.')).toBeInTheDocument()
  })

  it('lists pending requests with who, what and why', async () => {
    const get = vi.spyOn(api, 'get').mockResolvedValue({ data: [pending] })
    renderWithProviders(<PendingApprovals />)

    expect(await screen.findByText(/Priya Raman · Casual Leave/)).toBeInTheDocument()
    expect(screen.getByText(/Family function/)).toBeInTheDocument()
    expect(get).toHaveBeenCalledWith('/leave-requests/pending-approvals')
  })

  it('approves with the typed comment', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: [pending] })
    const post = vi.spyOn(api, 'post').mockResolvedValue({ data: {} })
    renderWithProviders(<PendingApprovals />)

    await userEvent.type(await screen.findByPlaceholderText('Optional comments'), 'Enjoy')
    await userEvent.click(screen.getByRole('button', { name: 'Approve' }))

    await waitFor(() => expect(post).toHaveBeenCalledWith('/leave-requests/lr-1/approve', { comments: 'Enjoy' }))
  })

  it.each([
    ['Reject', 'reject'],
    ['Send Back', 'send-back'],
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
