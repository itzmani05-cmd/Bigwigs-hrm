import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { api } from '@/shared/api/client'
import { openPayslipPdf } from './payslips'

const pdfResponse = (disposition = 'inline; filename="Payslip-E001-Oct-2026.pdf"') => ({
  data: new Blob(['%PDF-1.3'], { type: 'application/pdf' }),
  headers: { 'content-disposition': disposition },
})

const fakeTab = () => ({ opener: 'page', location: { href: '' }, close: vi.fn() })

beforeEach(() => {
  vi.useFakeTimers()
  vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:payslip-1')
  vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {})
})
afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe('openPayslipPdf', () => {
  describe('viewing', () => {
    it('opens the tab first, so popup blockers allow it, then points it at the PDF', async () => {
      const tab = fakeTab()
      const open = vi.spyOn(window, 'open').mockReturnValue(tab as unknown as Window)
      let tabWasOpenBeforeRequest = false
      const get = vi.spyOn(api, 'get').mockImplementation(() => {
        tabWasOpenBeforeRequest = open.mock.calls.length === 1
        return Promise.resolve(pdfResponse())
      })

      await openPayslipPdf('item-1')

      expect(tabWasOpenBeforeRequest).toBe(true)
      expect(open).toHaveBeenCalledWith('', '_blank')
      expect(get).toHaveBeenCalledWith('/payroll/reports/payslips/item-1/pdf', {
        params: undefined,
        responseType: 'blob',
      })
      expect(tab.location.href).toBe('blob:payslip-1')
      // The new tab cannot reach back into this page.
      expect(tab.opener).toBeNull()
    })

    it('falls back to this tab when popups are blocked', async () => {
      vi.spyOn(window, 'open').mockReturnValue(null)
      vi.spyOn(api, 'get').mockResolvedValue(pdfResponse())
      const assign = vi.fn()
      vi.stubGlobal('location', { ...window.location, assign })

      await openPayslipPdf('item-1')

      expect(assign).toHaveBeenCalledWith('blob:payslip-1')
      vi.unstubAllGlobals()
    })

    it('closes the blank tab and rethrows when the PDF cannot be fetched', async () => {
      const tab = fakeTab()
      vi.spyOn(window, 'open').mockReturnValue(tab as unknown as Window)
      vi.spyOn(api, 'get').mockRejectedValue(new Error('404'))

      await expect(openPayslipPdf('item-1')).rejects.toThrow('404')

      expect(tab.close).toHaveBeenCalled()
      expect(tab.location.href).toBe('')
    })
  })

  describe('downloading', () => {
    it('saves the file under the name the server gave it', async () => {
      vi.spyOn(api, 'get').mockResolvedValue(pdfResponse('attachment; filename="Payslip-E001-Oct-2026.pdf"'))
      const open = vi.spyOn(window, 'open')
      const clicked: HTMLAnchorElement[] = []
      vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) {
        clicked.push(this)
      })

      await openPayslipPdf('item-1', { download: true })

      expect(api.get).toHaveBeenCalledWith('/payroll/reports/payslips/item-1/pdf', {
        params: { download: 'true' },
        responseType: 'blob',
      })
      expect(clicked).toHaveLength(1)
      expect(clicked[0].download).toBe('Payslip-E001-Oct-2026.pdf')
      expect(clicked[0].href).toBe('blob:payslip-1')
      // Saving a file needs no extra tab.
      expect(open).not.toHaveBeenCalled()
    })

    it('uses a sensible name if the server sends none', async () => {
      vi.spyOn(api, 'get').mockResolvedValue(pdfResponse(''))
      const clicked: HTMLAnchorElement[] = []
      vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) {
        clicked.push(this)
      })

      await openPayslipPdf('item-1', { download: true })

      expect(clicked[0].download).toBe('payslip.pdf')
    })

    it('rethrows when the download fails', async () => {
      vi.spyOn(api, 'get').mockRejectedValue(new Error('403'))
      await expect(openPayslipPdf('item-1', { download: true })).rejects.toThrow('403')
    })
  })

  it('releases the temporary file link after a minute', async () => {
    vi.spyOn(window, 'open').mockReturnValue(fakeTab() as unknown as Window)
    vi.spyOn(api, 'get').mockResolvedValue(pdfResponse())

    await openPayslipPdf('item-1')
    expect(URL.revokeObjectURL).not.toHaveBeenCalled()

    vi.advanceTimersByTime(60_000)
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:payslip-1')
  })
})
