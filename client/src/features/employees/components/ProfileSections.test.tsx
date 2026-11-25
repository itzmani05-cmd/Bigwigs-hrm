import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { api } from '@/shared/api/client'
import { renderWithProviders } from '@/test/utils'
import DocumentsSection from './DocumentsSection'
import PersonalInfoSection from './PersonalInfoSection'

const permissions = new Set<string>()
vi.mock('@/shared/context/AuthContext', () => ({
  useAuth: () => ({ hasPermission: (key: string) => permissions.has(key) }),
}))

beforeEach(() => permissions.clear())
afterEach(() => vi.restoreAllMocks())

describe('PersonalInfoSection', () => {
  const saved = { phone: '9876543210', city: 'Chennai' }

  const setup = async (canEdit = true) => {
    permissions.add('employee-personal-info:read')
    vi.spyOn(api, 'get').mockResolvedValue({ data: saved })
    renderWithProviders(<PersonalInfoSection employeeId="emp-1" canEdit={canEdit} />)
    await screen.findByDisplayValue('9876543210')
  }

  it('is read-only until Edit is clicked', async () => {
    await setup()
    expect(screen.getByLabelText('Phone')).toBeDisabled()
    expect(screen.queryByRole('button', { name: 'Save Changes' })).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /Edit/ }))
    expect(screen.getByLabelText('Phone')).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Save Changes' })).toBeInTheDocument()
  })

  it('discards changes on Cancel', async () => {
    await setup()
    await userEvent.click(screen.getByRole('button', { name: /Edit/ }))
    await userEvent.clear(screen.getByLabelText('Phone'))
    await userEvent.type(screen.getByLabelText('Phone'), '1111111111')
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }))

    expect(screen.getByLabelText('Phone')).toBeDisabled()
    expect(screen.getByLabelText('Phone')).toHaveValue('9876543210')
  })

  it('saves, then goes back to read-only', async () => {
    await setup()
    const put = vi.spyOn(api, 'put').mockResolvedValue({ data: { ...saved, phone: '1111111111' } })
    await userEvent.click(screen.getByRole('button', { name: /Edit/ }))
    await userEvent.clear(screen.getByLabelText('Phone'))
    await userEvent.type(screen.getByLabelText('Phone'), '1111111111')
    await userEvent.click(screen.getByRole('button', { name: 'Save Changes' }))

    await waitFor(() => expect(put).toHaveBeenCalled())
    expect(put.mock.calls[0][0]).toBe('/employees/emp-1/personal-info')
    await waitFor(() => expect(screen.getByLabelText('Phone')).toBeDisabled())
    expect(screen.getByLabelText('Phone')).toHaveValue('1111111111')
  })

  it('shows no Edit button without the update permission', async () => {
    await setup(false)
    expect(screen.queryByRole('button', { name: /Edit/ })).not.toBeInTheDocument()
  })
})

describe('DocumentsSection', () => {
  it('lets a user with the create permission add a labelled document', async () => {
    permissions.add('employee-documents:read')
    permissions.add('employee-documents:create')
    vi.spyOn(api, 'get').mockResolvedValue({ data: [] })
    renderWithProviders(<DocumentsSection employeeId="emp-1" />)

    expect(await screen.findByText(/Use "Add Document" to upload one/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /Add Document/ }))

    expect(screen.getByLabelText('Document type')).toBeInTheDocument()
    expect(screen.queryByLabelText('Document name')).not.toBeInTheDocument()
    expect(screen.getByLabelText(/^File/)).toBeInTheDocument()
  })

  it('shows types of uploaded documents but no upload button to read-only users', async () => {
    permissions.add('employee-documents:read')
    vi.spyOn(api, 'get').mockResolvedValue({
      data: [{ id: 'd1', documentName: 'My Aadhar', documentType: 'AADHAR_CARD', isVerified: false, expiresAt: null }],
    })
    renderWithProviders(<DocumentsSection employeeId="emp-1" />)

    expect(await screen.findByText('Aadhar Card')).toBeInTheDocument()
    expect(screen.queryByText('My Aadhar')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Add Document/ })).not.toBeInTheDocument()
  })
})
