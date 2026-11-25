import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import RevenueTrend from './RevenueTrend'

const chart = vi.fn()
vi.mock('./RevenueBarChart', () => ({
  default: (props: { title: string }) => {
    chart(props)
    return <div data-testid="revenue-chart">{props.title}</div>
  },
}))

const MONTHS = [
  { label: 'Jan', invoiced: 0, paid: 0 },
  { label: 'Feb', invoiced: 0, paid: 0 },
]

describe('RevenueTrend', () => {
  it('says "No revenue yet" instead of drawing empty axes', () => {
    chart.mockClear()
    render(<RevenueTrend title="Revenue Trend 2026" data={MONTHS} />)

    expect(screen.getByText('Revenue Trend 2026')).toBeInTheDocument()
    expect(screen.getByText('No revenue yet')).toBeInTheDocument()
    expect(screen.getByText(/once you send your first invoice/)).toBeInTheDocument()
    expect(screen.queryByTestId('revenue-chart')).not.toBeInTheDocument()
    // The chart code is never even asked for.
    expect(chart).not.toHaveBeenCalled()
  })

  it('treats no months at all the same way', () => {
    render(<RevenueTrend title="Invoiced vs Received" data={[]} />)
    expect(screen.getByText('No revenue yet')).toBeInTheDocument()
  })

  it('draws the chart once anything has been invoiced', async () => {
    render(<RevenueTrend title="Revenue Trend 2026" data={[...MONTHS, { label: 'Mar', invoiced: 50000, paid: 0 }]} />)
    expect(await screen.findByTestId('revenue-chart')).toHaveTextContent('Revenue Trend 2026')
    expect(screen.queryByText('No revenue yet')).not.toBeInTheDocument()
  })

  it('draws the chart for received money even if nothing is invoiced this period', async () => {
    render(<RevenueTrend title="T" data={[{ label: 'Jan', invoiced: 0, paid: 900 }]} />)
    expect(await screen.findByTestId('revenue-chart')).toBeInTheDocument()
  })

  it('keeps the empty panel at the chart height so the card does not jump', () => {
    const { container } = render(<RevenueTrend title="T" data={[]} heightClass="h-64" />)
    expect(container.querySelector('.h-64')).not.toBeNull()
  })
})
