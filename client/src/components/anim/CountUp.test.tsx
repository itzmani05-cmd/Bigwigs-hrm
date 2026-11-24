import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import CountUp from './CountUp'

describe('CountUp', () => {
  // jsdom has no IntersectionObserver or matchMedia, which is the "nothing to animate on" path:
  // the real value must be on screen at once, as plain text.
  it('renders the final value immediately when it cannot animate', () => {
    render(<CountUp value={418424} format="currency" />)
    expect(screen.getByText('₹4,18,424')).toBeInTheDocument()
  })

  it('formats durations and percentages like the rest of the app', () => {
    render(
      <>
        <CountUp value={7472} format="duration" />
        <CountUp value={85.5} format="percent" />
      </>,
    )
    expect(screen.getByText('124h 32m')).toBeInTheDocument()
    expect(screen.getByText('85.5%')).toBeInTheDocument()
  })

  it('shows the new value when the data refreshes', () => {
    const { rerender } = render(<CountUp value={12} />)
    expect(screen.getByText('12')).toBeInTheDocument()
    rerender(<CountUp value={15} />)
    expect(screen.getByText('15')).toBeInTheDocument()
  })
})
