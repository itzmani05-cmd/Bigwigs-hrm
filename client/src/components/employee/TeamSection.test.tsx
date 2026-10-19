import { screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { api } from '../../lib/api'
import { renderWithProviders } from '../../test/utils'
import TeamSection from './TeamSection'

afterEach(() => vi.restoreAllMocks())

describe('TeamSection', () => {
  it('shows the reporting manager, team leader and teammates', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({
      data: {
        reportingManager: { id: 'm', name: 'Maya Rao', designation: 'Engineering Manager' },
        teams: [
          {
            id: 't1',
            name: 'Platform',
            code: 'PLAT',
            department: 'Engineering',
            joinedAt: '2026-10-01T00:00:00.000Z',
            leader: { id: 'l', name: 'Liam Shah', designation: 'Tech Lead' },
            members: [
              { id: 'l', name: 'Liam Shah', designation: 'Tech Lead' },
              { id: 'a', name: 'Ann Dsouza', designation: 'Engineer' },
            ],
          },
        ],
      },
    })
    renderWithProviders(<TeamSection employeeId="emp-1" />)

    expect(await screen.findByText('Maya Rao')).toBeInTheDocument()
    expect(screen.getByText('Platform')).toBeInTheDocument()
    expect(screen.getByText('Team leader')).toBeInTheDocument()
    expect(screen.getByText('Ann Dsouza')).toBeInTheDocument()
    // The leader is listed once, not again as a plain member.
    expect(screen.getAllByText('Liam Shah')).toHaveLength(1)
  })

  it('explains when there is no manager or team yet', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: { reportingManager: null, teams: [] } })
    renderWithProviders(<TeamSection employeeId="emp-1" />)

    expect(await screen.findByText('No reporting manager assigned yet.')).toBeInTheDocument()
    expect(screen.getByText('Not part of a team yet.')).toBeInTheDocument()
  })
})
