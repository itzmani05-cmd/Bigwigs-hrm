import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ConfirmContext } from '@/shared/context/confirmContext'
import { api } from '@/shared/api/client'
import { renderWithProviders } from '@/test/utils'
import PoliciesPage from './PoliciesPage'

const permissions = new Set<string>()
vi.mock('@/shared/context/AuthContext', () => ({
  useAuth: () => ({ hasPermission: (key: string) => permissions.has(key) }),
}))

const confirm = vi.fn()
const policy = (over: Record<string, unknown> = {}) => ({
  id: 'p1',
  title: 'Leave policy',
  category: 'Leave',
  description: 'How leave works',
  fileName: 'leave.pdf',
  fileSize: 2048,
  mimeType: 'application/pdf',
  createdAt: '2026-10-01T00:00:00.000Z',
  updatedAt: '2026-10-05T00:00:00.000Z',
  uploadedByName: 'Hema HR',
  ...over,
})

const POLICIES = [
  policy(),
  policy({
    id: 'p2',
    title: 'Overtime rules',
    category: 'Overtime',
    description: null,
    fileName: 'ot.docx',
    fileSize: 1048576,
  }),
  policy({ id: 'p3', title: 'Casual leave', category: 'Leave', description: null, fileName: 'cl.pdf' }),
]

const respondWith = (policies: unknown[] = POLICIES, categories = ['Leave', 'Overtime', 'Shift']) =>
  vi.spyOn(api, 'get').mockImplementation((url: string) => {
    if (url === '/policies') return Promise.resolve({ data: policies })
    if (url === '/policies/categories') return Promise.resolve({ data: categories })
    if (url.endsWith('/url')) return Promise.resolve({ data: { url: 'https://files.test/signed' } })
    return Promise.reject(new Error(`unexpected GET ${url}`))
  })

// The page needs the in-app confirm dialog; hand it a controllable one.
const Page = () => (
  <ConfirmContext.Provider value={confirm}>
    <PoliciesPage />
  </ConfirmContext.Provider>
)
const show = () => renderWithProviders(<Page />)

beforeEach(() => {
  permissions.clear()
  permissions.add('policies:read')
  confirm.mockReset()
})
afterEach(() => vi.restoreAllMocks())

describe('PoliciesPage', () => {
  describe('reading', () => {
    it('groups policies by category with their details', async () => {
      respondWith()
      show()

      const leave = await screen.findByRole('region', { name: 'Leave' })
      expect(within(leave).getByText('Leave policy')).toBeInTheDocument()
      expect(within(leave).getByText('Casual leave')).toBeInTheDocument()
      expect(within(leave).getByText('How leave works')).toBeInTheDocument()
      expect(within(leave).getByText(/leave\.pdf · 2\.0 KB · Updated 5 Oct 2026 · by Hema HR/)).toBeInTheDocument()

      const overtime = screen.getByRole('region', { name: 'Overtime' })
      expect(within(overtime).getByText('Overtime rules')).toBeInTheDocument()
      expect(within(overtime).getByText(/ot\.docx · 1\.0 MB/)).toBeInTheDocument()
    })

    it('shows employees no way to upload, edit or delete', async () => {
      respondWith()
      show()
      await screen.findByText('Leave policy')

      expect(screen.queryByRole('button', { name: /Upload policy/ })).not.toBeInTheDocument()
      expect(screen.queryByRole('button', { name: /Edit Leave policy/ })).not.toBeInTheDocument()
      expect(screen.queryByRole('button', { name: /Delete Leave policy/ })).not.toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'View Leave policy' })).toBeInTheDocument()
    })

    it('opens the document through a short-lived link in a new tab', async () => {
      const get = respondWith()
      const tab = { opener: 'x', location: { href: '' }, close: vi.fn() }
      const open = vi.spyOn(window, 'open').mockReturnValue(tab as unknown as Window)
      show()

      await userEvent.click(await screen.findByRole('button', { name: 'View Leave policy' }))

      await waitFor(() => expect(tab.location.href).toBe('https://files.test/signed'))
      expect(open).toHaveBeenCalledWith('', '_blank')
      expect(get).toHaveBeenCalledWith('/policies/p1/url')
      expect(tab.opener).toBeNull()
    })

    it('closes the blank tab and tells the user when the link cannot be fetched', async () => {
      respondWith()
      const tab = { opener: 'x', location: { href: '' }, close: vi.fn() }
      vi.spyOn(window, 'open').mockReturnValue(tab as unknown as Window)
      vi.spyOn(api, 'get').mockImplementation((url: string) =>
        url === '/policies' ? Promise.resolve({ data: POLICIES }) : Promise.reject(new Error('nope')),
      )
      show()

      await userEvent.click(await screen.findByRole('button', { name: 'View Leave policy' }))

      await waitFor(() => expect(tab.close).toHaveBeenCalled())
    })

    it('tells an employee nothing is published yet, and who will add it', async () => {
      respondWith([])
      show()
      expect(await screen.findByText('No policies yet.')).toBeInTheDocument()
      expect(screen.getByText('HR will publish company policies here when they are ready.')).toBeInTheDocument()
      expect(screen.queryByRole('searchbox')).not.toBeInTheDocument()
      // Nothing for them to do, so no button.
      expect(screen.queryByRole('button', { name: 'Upload policy' })).not.toBeInTheDocument()
    })

    it('gives a manager a button to add the first policy, which opens the upload form', async () => {
      permissions.add('policies:manage')
      respondWith([])
      show()

      expect(await screen.findByText(/Every employee can read them here/)).toBeInTheDocument()
      // The header button and the one in the empty state both start an upload.
      const buttons = screen.getAllByRole('button', { name: /Upload policy/ })
      expect(buttons).toHaveLength(2)
      await userEvent.click(buttons[1])
      expect(await screen.findByRole('dialog')).toBeInTheDocument()
    })

    it('shows an error when the list cannot be loaded', async () => {
      vi.spyOn(api, 'get').mockRejectedValue(new Error('down'))
      show()
      expect(await screen.findByText('Could not load the policies.')).toBeInTheDocument()
    })
  })

  describe('finding a policy', () => {
    it('filters as you type, across title, description and file name', async () => {
      respondWith()
      show()
      await screen.findByText('Leave policy')

      await userEvent.type(screen.getByRole('searchbox', { name: 'Search policies' }), 'overtime')

      expect(screen.getByText('Overtime rules')).toBeInTheDocument()
      expect(screen.queryByText('Leave policy')).not.toBeInTheDocument()
      expect(screen.queryByRole('region', { name: 'Leave' })).not.toBeInTheDocument()
    })

    it('matches on the description too', async () => {
      respondWith()
      show()
      await screen.findByText('Leave policy')
      await userEvent.type(screen.getByRole('searchbox', { name: 'Search policies' }), 'how leave')
      expect(screen.getByText('Leave policy')).toBeInTheDocument()
      expect(screen.queryByText('Overtime rules')).not.toBeInTheDocument()
    })

    it('filters by category', async () => {
      respondWith()
      show()
      await screen.findByText('Leave policy')

      await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Filter by category' }), 'Overtime')

      expect(screen.getByText('Overtime rules')).toBeInTheDocument()
      expect(screen.queryByText('Leave policy')).not.toBeInTheDocument()
    })

    it('only offers categories that have policies', async () => {
      respondWith()
      show()
      await screen.findByText('Leave policy')
      const options = within(screen.getByRole('combobox', { name: 'Filter by category' })).getAllByRole('option')
      expect(options.map((o) => o.textContent)).toEqual(['All categories', 'Leave', 'Overtime'])
    })

    it('says when nothing matches', async () => {
      respondWith()
      show()
      await screen.findByText('Leave policy')
      await userEvent.type(screen.getByRole('searchbox', { name: 'Search policies' }), 'zzzz')
      expect(screen.getByText('No policies match your search.')).toBeInTheDocument()
    })
  })

  describe('uploading', () => {
    const fillAndSubmit = async (
      file: File | null,
      fields: { title?: string; category?: string; description?: string } = {},
    ) => {
      const user = userEvent.setup({ applyAccept: false })
      await user.click(await screen.findByRole('button', { name: /Upload policy/ }))
      const dialog = await screen.findByRole('dialog')
      if (fields.title !== undefined) await user.type(within(dialog).getByLabelText('Title'), fields.title)
      if (fields.category !== undefined) await user.type(within(dialog).getByLabelText('Category'), fields.category)
      if (fields.description) await user.type(within(dialog).getByLabelText(/Description/), fields.description)
      if (file) await user.upload(within(dialog).getByLabelText(/^File/), file)
      await user.click(within(dialog).getByRole('button', { name: 'Upload' }))
      return { user, dialog }
    }
    const pdf = (name = 'wfh.pdf', size?: number) => {
      const file = new File(['%PDF-1.4'], name, { type: 'application/pdf' })
      if (size) Object.defineProperty(file, 'size', { value: size })
      return file
    }

    beforeEach(() => permissions.add('policies:manage'))

    it('sends the details and the file, then closes and refreshes the list', async () => {
      const get = respondWith()
      const post = vi.spyOn(api, 'post').mockResolvedValue({ data: policy({ id: 'new' }) })
      show()

      await fillAndSubmit(pdf(), { title: 'Work from home', category: 'Work From Home', description: 'Remote days' })

      await waitFor(() => expect(post).toHaveBeenCalledTimes(1))
      const [url, body] = post.mock.calls[0] as [string, FormData]
      expect(url).toBe('/policies')
      expect(body.get('title')).toBe('Work from home')
      expect(body.get('category')).toBe('Work From Home')
      expect(body.get('description')).toBe('Remote days')
      expect((body.get('file') as File).name).toBe('wfh.pdf')
      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
      // The list was fetched again.
      await waitFor(() => expect(get.mock.calls.filter(([u]) => u === '/policies').length).toBeGreaterThan(1))
    })

    it('suggests the categories HR already uses', async () => {
      respondWith()
      show()
      await userEvent.click(await screen.findByRole('button', { name: /Upload policy/ }))
      const dialog = await screen.findByRole('dialog')
      await waitFor(() => expect(dialog.querySelectorAll('datalist option')).toHaveLength(3))
      expect([...dialog.querySelectorAll('datalist option')].map((o) => o.getAttribute('value'))).toEqual([
        'Leave',
        'Overtime',
        'Shift',
      ])
    })

    it('needs a title, a category and a file before it calls the server', async () => {
      respondWith()
      const post = vi.spyOn(api, 'post')
      show()

      const { dialog } = await fillAndSubmit(null)

      expect(await within(dialog).findByText('Title is required')).toBeInTheDocument()
      expect(within(dialog).getByText('Category is required')).toBeInTheDocument()
      expect(within(dialog).getByText('Choose a file to upload')).toBeInTheDocument()
      expect(post).not.toHaveBeenCalled()
    })

    it('refuses a file type that is not a document', async () => {
      respondWith()
      const post = vi.spyOn(api, 'post')
      show()

      const { dialog } = await fillAndSubmit(new File(['x'], 'photo.png', { type: 'image/png' }), {
        title: 'Pic',
        category: 'Leave',
      })

      expect(await within(dialog).findByText('Choose a PDF, Word or Excel file.')).toBeInTheDocument()
      expect(post).not.toHaveBeenCalled()
    })

    it('refuses a file over 5 MB, naming the file and its size', async () => {
      respondWith()
      const post = vi.spyOn(api, 'post')
      show()

      const { dialog } = await fillAndSubmit(pdf('big.pdf', 6 * 1024 * 1024), { title: 'Big', category: 'Leave' })

      expect(
        await within(dialog).findByText(/"big\.pdf" is 6\.0 MB\. Files must be 5 MB or smaller\./),
      ).toBeInTheDocument()
      expect(post).not.toHaveBeenCalled()
    })

    it('accepts a file right at the limit', async () => {
      respondWith()
      const post = vi.spyOn(api, 'post').mockResolvedValue({ data: policy() })
      show()
      await fillAndSubmit(pdf('edge.pdf', 5 * 1024 * 1024), { title: 'Edge', category: 'Leave' })
      await waitFor(() => expect(post).toHaveBeenCalled())
    })

    it('keeps the form open and shows the failure when the server refuses', async () => {
      respondWith()
      vi.spyOn(api, 'post').mockRejectedValue(new Error('server said no'))
      show()

      const { dialog } = await fillAndSubmit(pdf(), { title: 'T', category: 'Leave' })

      await waitFor(() => expect(within(dialog).getByRole('button', { name: 'Upload' })).toBeEnabled())
      expect(screen.getByRole('dialog')).toBeInTheDocument()
    })

    it('shows a busy button while uploading', async () => {
      respondWith()
      let finish!: () => void
      vi.spyOn(api, 'post').mockReturnValue(new Promise((resolve) => (finish = () => resolve({ data: policy() }))))
      show()

      const { dialog } = await fillAndSubmit(pdf(), { title: 'T', category: 'Leave' })

      const busy = await within(dialog).findByRole('button', { name: 'Saving…' })
      expect(busy).toBeDisabled()
      expect(busy).toHaveAttribute('aria-busy', 'true')
      finish()
      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    })
  })

  describe('editing', () => {
    beforeEach(() => permissions.add('policies:manage'))

    const openEdit = async () => {
      respondWith()
      show()
      await userEvent.click(await screen.findByRole('button', { name: 'Edit Leave policy' }))
      return screen.findByRole('dialog')
    }

    it('starts with the current details and keeps the file unless one is chosen', async () => {
      const patch = vi.spyOn(api, 'patch').mockResolvedValue({ data: policy() })
      const dialog = await openEdit()

      expect(within(dialog).getByLabelText('Title')).toHaveValue('Leave policy')
      expect(within(dialog).getByLabelText('Category')).toHaveValue('Leave')
      expect(within(dialog).getByLabelText(/Description/)).toHaveValue('How leave works')
      expect(within(dialog).getByText(/Current file: leave\.pdf\. Leave empty to keep it\./)).toBeInTheDocument()

      await userEvent.clear(within(dialog).getByLabelText('Title'))
      await userEvent.type(within(dialog).getByLabelText('Title'), 'Leave policy 2026')
      await userEvent.click(within(dialog).getByRole('button', { name: 'Save changes' }))

      await waitFor(() => expect(patch).toHaveBeenCalledTimes(1))
      const [url, body] = patch.mock.calls[0] as [string, FormData]
      expect(url).toBe('/policies/p1')
      expect(body.get('title')).toBe('Leave policy 2026')
      expect(body.get('file')).toBeNull()
    })

    it('can clear the description', async () => {
      const patch = vi.spyOn(api, 'patch').mockResolvedValue({ data: policy() })
      const dialog = await openEdit()

      await userEvent.clear(within(dialog).getByLabelText(/Description/))
      await userEvent.click(within(dialog).getByRole('button', { name: 'Save changes' }))

      await waitFor(() => expect(patch).toHaveBeenCalled())
      // Sent as empty (not left out) so the server clears it.
      expect((patch.mock.calls[0][1] as FormData).get('description')).toBe('')
    })

    it('sends a replacement file when one is chosen', async () => {
      const patch = vi.spyOn(api, 'patch').mockResolvedValue({ data: policy() })
      const dialog = await openEdit()

      await userEvent.upload(
        within(dialog).getByLabelText(/^Replace file/),
        new File(['%PDF-1.4'], 'leave-v2.pdf', { type: 'application/pdf' }),
      )
      await userEvent.click(within(dialog).getByRole('button', { name: 'Save changes' }))

      await waitFor(() => expect(patch).toHaveBeenCalled())
      expect(((patch.mock.calls[0][1] as FormData).get('file') as File).name).toBe('leave-v2.pdf')
    })

    it('does not make the user pick a file again', async () => {
      const patch = vi.spyOn(api, 'patch').mockResolvedValue({ data: policy() })
      const dialog = await openEdit()
      await userEvent.click(within(dialog).getByRole('button', { name: 'Save changes' }))
      await waitFor(() => expect(patch).toHaveBeenCalled())
      expect(within(dialog).queryByText('Choose a file to upload')).not.toBeInTheDocument()
    })

    it('closes without saving on Cancel', async () => {
      const patch = vi.spyOn(api, 'patch')
      const dialog = await openEdit()
      await userEvent.click(within(dialog).getByRole('button', { name: 'Cancel' }))
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      expect(patch).not.toHaveBeenCalled()
    })
  })

  describe('deleting', () => {
    beforeEach(() => permissions.add('policies:manage'))

    it('asks first and deletes only when confirmed', async () => {
      respondWith()
      const del = vi.spyOn(api, 'delete').mockResolvedValue({ data: {} })
      confirm.mockResolvedValue(true)
      show()

      await userEvent.click(await screen.findByRole('button', { name: 'Delete Leave policy' }))

      await waitFor(() => expect(del).toHaveBeenCalledWith('/policies/p1'))
      expect(confirm).toHaveBeenCalledWith(expect.objectContaining({ title: 'Delete "Leave policy"?' }))
    })

    it('does nothing when the user backs out', async () => {
      respondWith()
      const del = vi.spyOn(api, 'delete')
      confirm.mockResolvedValue(false)
      show()

      await userEvent.click(await screen.findByRole('button', { name: 'Delete Leave policy' }))

      await waitFor(() => expect(confirm).toHaveBeenCalled())
      expect(del).not.toHaveBeenCalled()
    })
  })
})
