import { screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchMyExit, fetchTeamExits, type EmployeeExit } from '@/features/exit/api/exit'
import { renderWithProviders } from '@/test/utils'
import ExitPage from './ExitPage'

vi.mock('@/features/exit/api/exit', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/features/exit/api/exit')>()),
  fetchMyExit: vi.fn(),
  fetchTeamExits: vi.fn(),
}))
// The offboarding checklist on this page has its own data and tests.
vi.mock('@/features/onboarding/components/ChecklistCard', () => ({ default: () => null }))

const exit = (status: string) =>
  ({
    id: 'x1',
    status,
    reason: 'Moving on',
    submittedAt: '2026-10-01T00:00:00.000Z',
    requestedLastDay: '2026-10-31',
    approvedLastDay: null,
    employee: { id: 'e1', name: 'Asha Rao' },
  }) as unknown as EmployeeExit

const renderWith = async (mine: EmployeeExit | null) => {
  vi.mocked(fetchMyExit).mockResolvedValue(mine as never)
  renderWithProviders(<ExitPage />)
  await screen.findByRole('heading', { name: 'Resignation' })
}

const form = () => screen.queryByRole('button', { name: 'Submit resignation' })

beforeEach(() => {
  vi.mocked(fetchTeamExits).mockResolvedValue([])
})

describe('ExitPage: one open resignation at a time', () => {
  it('offers the form to someone with no resignation', async () => {
    await renderWith(null)

    expect(form()).toBeInTheDocument()
  })

  it.each(['SUBMITTED', 'MANAGER_APPROVED', 'NOTICE_PERIOD', 'CLEARED'])(
    'hides the form while one is %s',
    async (status) => {
      await renderWith(exit(status))

      expect(form()).not.toBeInTheDocument()
    },
  )

  it.each(['REJECTED', 'WITHDRAWN', 'CLOSED'])('offers the form again after one is %s', async (status) => {
    await renderWith(exit(status))

    expect(form()).toBeInTheDocument()
  })
})
