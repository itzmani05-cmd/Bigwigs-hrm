import { screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { api } from '@/shared/api/client'
import { renderWithProviders } from '@/test/utils'
import TeamSection from './TeamSection'

afterEach(() => vi.restoreAllMocks())

describe('TeamSection', () => {
  it('shows the team, its leader and teammates', async () => {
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

    expect(await screen.findByText('Platform')).toBeInTheDocument()
    expect(screen.getByText('Team leader')).toBeInTheDocument()
    expect(screen.getByText('Ann Dsouza')).toBeInTheDocument()
    // The leader is listed once, not again as a plain member.
    expect(screen.getAllByText('Liam Shah')).toHaveLength(1)
  })

  it('explains when there is no team yet', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: { reportingManager: null, teams: [] } })
    renderWithProviders(<TeamSection employeeId="emp-1" />)

    expect(await screen.findByText('Not part of a team yet.')).toBeInTheDocument()
  })

  // The reporting-manager card was removed in 9b902aa and the API still returns the manager.
  // Whether that was intended is an open owner decision (testing/06-bug-report.md, UI-001).
  it.todo('shows the reporting manager, or explains that none is assigned')
})
