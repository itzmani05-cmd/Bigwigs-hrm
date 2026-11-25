import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ConfirmContext } from '@/shared/context/confirmContext'
import { api } from '@/shared/api/client'
import { renderWithProviders } from '@/test/utils'
import EmergencyContactsSection from './EmergencyContactsSection'

const permissions = new Set<string>()
let ownEmployeeId = 'emp-1'
vi.mock('@/shared/context/AuthContext', () => ({
  useAuth: () => ({
    hasPermission: (key: string) => permissions.has(key),
    profile: { employeeId: ownEmployeeId },
  }),
}))

const confirm = vi.fn()

const contact = {
  id: 'c1',
  name: 'Asha Raman',
  relationship: 'Spouse',
  phone: '9876543210',
  alternatePhone: null,
  address: null,
  isPrimary: true,
}

const renderSection = () =>
  renderWithProviders(
    <ConfirmContext.Provider value={confirm}>
      <EmergencyContactsSection employeeId="emp-1" />
    </ConfirmContext.Provider>,
  )

beforeEach(() => {
  permissions.clear()
  ownEmployeeId = 'emp-1'
  for (const action of ['read', 'create', 'update', 'delete']) permissions.add(`employee-emergency-contacts:${action}`)
  confirm.mockReset()
  confirm.mockResolvedValue(true)
})
afterEach(() => vi.restoreAllMocks())

describe('EmergencyContactsSection', () => {
  it('shows contacts read-only, with no form until Add or Edit is clicked', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: [contact] })
    renderSection()

    expect(await screen.findByText('Asha Raman')).toBeInTheDocument()
    expect(screen.queryByLabelText('Full name')).not.toBeInTheDocument()
  })

  it('explains how to add the first contact', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: [] })
    renderSection()
    expect(await screen.findByText(/Use "Add contact" to add one/)).toBeInTheDocument()
  })

  it('adds a contact through a labelled form', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: [] })
    const post = vi.spyOn(api, 'post').mockResolvedValue({ data: {} })
    renderSection()

    await userEvent.click(await screen.findByRole('button', { name: /Add contact/i }))
    await userEvent.type(screen.getByLabelText('Full name'), 'Ravi')
    await userEvent.type(screen.getByLabelText('Relationship'), 'Brother')
    await userEvent.type(screen.getByLabelText('Phone'), '9000000000')
    await userEvent.click(screen.getByRole('button', { name: 'Save Contact' }))

    await waitFor(() => expect(post).toHaveBeenCalled())
    expect(post.mock.calls[0][0]).toBe('/employees/emp-1/emergency-contacts')
    expect(post.mock.calls[0][1]).toMatchObject({ name: 'Ravi', relationship: 'Brother', phone: '9000000000' })
  })

  it('edits a contact only after Edit is clicked, prefilled', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: [contact] })
    const patch = vi.spyOn(api, 'patch').mockResolvedValue({ data: {} })
    renderSection()

    await userEvent.click(await screen.findByRole('button', { name: 'Edit Asha Raman' }))
    expect(screen.getByLabelText('Phone')).toHaveValue('9876543210')

    await userEvent.clear(screen.getByLabelText('Phone'))
    await userEvent.type(screen.getByLabelText('Phone'), '9111111111')
    await userEvent.click(screen.getByRole('button', { name: 'Update Contact' }))

    await waitFor(() => expect(patch).toHaveBeenCalled())
    expect(patch.mock.calls[0][0]).toBe('/employees/emp-1/emergency-contacts/c1')
    expect(patch.mock.calls[0][1]).toMatchObject({ phone: '9111111111' })
  })

  it('asks before deleting, and keeps the contact if declined', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: [contact] })
    const del = vi.spyOn(api, 'delete').mockResolvedValue({ data: {} })
    renderSection()

    confirm.mockResolvedValue(false)
    await userEvent.click(await screen.findByRole('button', { name: 'Delete Asha Raman' }))
    expect(confirm).toHaveBeenCalledWith(expect.objectContaining({ tone: 'danger' }))
    expect(del).not.toHaveBeenCalled()

    confirm.mockResolvedValue(true)
    await userEvent.click(screen.getByRole('button', { name: 'Delete Asha Raman' }))
    await waitFor(() => expect(del).toHaveBeenCalledWith('/employees/emp-1/emergency-contacts/c1'))
  })

  it('hides Add, Edit and Delete without the matching permissions', async () => {
    permissions.clear()
    permissions.add('employee-emergency-contacts:read')
    vi.spyOn(api, 'get').mockResolvedValue({ data: [contact] })
    renderSection()

    expect(await screen.findByText('Asha Raman')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Add contact/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Edit Asha/ })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Delete Asha/ })).not.toBeInTheDocument()
  })

  it("hides add, edit and delete on someone else's record", async () => {
    ownEmployeeId = 'emp-9'
    vi.spyOn(api, 'get').mockResolvedValue({ data: [contact] })
    renderSection()

    expect(await screen.findByText('Asha Raman')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Add contact/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Edit/ })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Delete/ })).not.toBeInTheDocument()
  })
})
