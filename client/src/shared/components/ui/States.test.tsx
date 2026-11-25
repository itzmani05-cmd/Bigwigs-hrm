import { render, screen } from '@testing-library/react'
import { Inbox } from 'lucide-react'
import { describe, expect, it } from 'vitest'
import { ChartEmpty, EmptyState, emptyActionClass } from './States'

describe('EmptyState', () => {
  it('says what is missing', () => {
    render(<EmptyState message="No payroll runs yet." />)
    expect(screen.getByText('No payroll runs yet.')).toBeInTheDocument()
  })

  it('says what to do next, and offers the button that does it', () => {
    render(
      <EmptyState
        message="No payroll runs yet."
        hint="Create a run for the month to calculate salaries."
        action={<button className={emptyActionClass}>Create payroll run</button>}
      />,
    )
    expect(screen.getByText('Create a run for the month to calculate salaries.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Create payroll run' })).toBeInTheDocument()
  })

  it('has no decorative icon unless one is asked for', () => {
    const { container, rerender } = render(<EmptyState message="Nothing here." />)
    expect(container.querySelector('svg')).toBeNull()

    rerender(<EmptyState message="Nothing here." icon={Inbox} />)
    expect(container.querySelector('svg')).not.toBeNull()
  })

  it('does not draw a coloured circle around anything', () => {
    const { container } = render(<EmptyState message="Nothing here." hint="Try later." icon={Inbox} />)
    expect(container.querySelector('[class*="rounded-full"]')).toBeNull()
  })

  it('makes the message stand out only when there is a hint or action to follow it', () => {
    const { rerender } = render(<EmptyState message="Plain." />)
    expect(screen.getByText('Plain.').className).not.toMatch(/font-semibold/)

    rerender(<EmptyState message="Plain." hint="Do this." />)
    expect(screen.getByText('Plain.').className).toMatch(/font-semibold/)
  })

  it('shows no empty hint or action wrappers when none are given', () => {
    const { container } = render(<EmptyState message="Just this." />)
    expect(container.querySelectorAll('p')).toHaveLength(1)
    expect(container.querySelector('button, a')).toBeNull()
  })
})

describe('ChartEmpty', () => {
  it('replaces a chart with a plain message and a hint, no axes', () => {
    const { container } = render(<ChartEmpty message="No revenue yet" hint="Send your first invoice." />)
    expect(screen.getByText('No revenue yet')).toBeInTheDocument()
    expect(screen.getByText('Send your first invoice.')).toBeInTheDocument()
    expect(container.querySelector('svg')).toBeNull()
    expect(screen.queryByText(/0\.0L/)).not.toBeInTheDocument()
  })

  it('keeps the chart height so the card does not jump', () => {
    const { container } = render(<ChartEmpty message="No revenue yet" heightClass="h-72" />)
    expect(container.firstElementChild?.className).toMatch(/\bh-72\b/)
  })

  it('defaults to a sensible height and works without a hint', () => {
    const { container } = render(<ChartEmpty message="No data" />)
    expect(container.firstElementChild?.className).toMatch(/\bh-64\b/)
    expect(container.querySelectorAll('p')).toHaveLength(1)
  })
})
