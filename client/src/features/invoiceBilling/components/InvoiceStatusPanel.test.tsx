import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import InvoiceStatusPanel from './InvoiceStatusPanel'

const donut = vi.fn()
vi.mock('./InvoiceStatusDonut', () => ({
  default: (props: { total: number }) => {
    donut(props)
    return <div data-testid="status-donut">{props.total} invoices</div>
  },
}))

const ENTRIES = [{ label: 'Paid', count: 3, pct: 100, colorVar: 'green', badgeClass: 'bg-success' }]

describe('InvoiceStatusPanel', () => {
  it('says "No invoices yet" instead of a donut with nothing in it', () => {
    donut.mockClear()
    render(<InvoiceStatusPanel data={[]} total={0} />)

    expect(screen.getByText('Invoice Status')).toBeInTheDocument()
    expect(screen.getByText('No invoices yet')).toBeInTheDocument()
    expect(screen.queryByTestId('status-donut')).not.toBeInTheDocument()
    expect(donut).not.toHaveBeenCalled()
  })

  it('shows the donut once there is an invoice to count', async () => {
    render(<InvoiceStatusPanel data={ENTRIES} total={3} />)
    expect(await screen.findByTestId('status-donut')).toHaveTextContent('3 invoices')
    expect(screen.queryByText('No invoices yet')).not.toBeInTheDocument()
  })

  it('passes the sizing through to the donut', async () => {
    donut.mockClear()
    render(<InvoiceStatusPanel data={ENTRIES} total={3} heightClass="h-40" innerRadius={50} outerRadius={70} />)
    await screen.findByTestId('status-donut')
    expect(donut).toHaveBeenCalledWith(
      expect.objectContaining({ heightClass: 'h-40', innerRadius: 50, outerRadius: 70 }),
    )
  })
})
