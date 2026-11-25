import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { api } from '@/shared/api/client'
import { renderWithProviders } from '@/test/utils'
import type { LeaveRequest } from '@/shared/types/api'
import AllLeaveRequests from './AllLeaveRequests'

const request = (id: string, firstName: string, employeeCode: string, status: string): LeaveRequest =>
  ({
    id,
    employeeId: `emp-${id}`,
    leaveTypeId: 'lt-1',
    startDate: '2026-10-10T00:00:00.000Z',
    endDate: '2026-10-11T00:00:00.000Z',
    durationDays: 2,
    isHalfDay: false,
    halfDayType: null,
    reason: null,
    attachmentId: null,
    status,
    appliedAt: '2026-10-01T00:00:00.000Z',
    employee: { firstName, lastName: null, displayName: null, employeeCode },
    leaveType: { name: 'Casual Leave' },
    approvals: [],
  }) as unknown as LeaveRequest

const rows = [request('1', 'Priya', 'BW-001', 'PENDING'), request('2', 'Arjun', 'BW-002', 'APPROVED')]

describe('AllLeaveRequests', () => {
  it('lists every request from the API', async () => {
    const get = vi.spyOn(api, 'get').mockResolvedValue({ data: rows })
    renderWithProviders(<AllLeaveRequests />)

    expect(await screen.findByText('Priya')).toBeInTheDocument()
    expect(screen.getByText('Arjun')).toBeInTheDocument()
    expect(get).toHaveBeenCalledWith('/leave-requests', { params: { status: undefined } })
  })

  it('searches by name or employee ID without refetching', async () => {
    const get = vi.spyOn(api, 'get').mockResolvedValue({ data: rows })
    renderWithProviders(<AllLeaveRequests />)
    await screen.findByText('Priya')

    await userEvent.type(screen.getByLabelText('Search leave requests'), 'bw-002')

    expect(screen.queryByText('Priya')).not.toBeInTheDocument()
    expect(screen.getByText('Arjun')).toBeInTheDocument()
    expect(get).toHaveBeenCalledTimes(1)
  })

  it('asks the server for one status when filtered', async () => {
    const get = vi.spyOn(api, 'get').mockResolvedValue({ data: rows })
    renderWithProviders(<AllLeaveRequests />)
    await screen.findByText('Priya')

    await userEvent.selectOptions(screen.getByLabelText('Status'), 'APPROVED')

    await waitFor(() => expect(get).toHaveBeenLastCalledWith('/leave-requests', { params: { status: 'APPROVED' } }))
  })

  it('says so when nothing matches', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: [] })
    renderWithProviders(<AllLeaveRequests />)

    expect(await screen.findByText('No leave requests match.')).toBeInTheDocument()
  })
})
