import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import StatStrip, { changeChip, formatStatValue } from './StatStrip'

const renderStrip = (ui: React.ReactElement) => render(<MemoryRouter>{ui}</MemoryRouter>)

describe('formatStatValue', () => {
  it('writes currency with the rupee sign and Indian grouping', () => {
    expect(formatStatValue(1245000, 'currency')).toBe('₹12,45,000')
  })
  it('writes percent and duration', () => {
    expect(formatStatValue(85.5, 'percent')).toBe('85.5%')
    expect(formatStatValue(450, 'duration')).toBe('7h 30m')
  })
  it('shows strings exactly as given', () => {
    expect(formatStatValue('3/5', 'currency')).toBe('3/5')
  })
})

describe('changeChip', () => {
  it('has no chip for no change or no comparison', () => {
    expect(changeChip(0)).toBeUndefined()
    expect(changeChip(null)).toBeUndefined()
  })
  it('colours by what the change means', () => {
    expect(changeChip(12)?.tone).toBe('good')
    expect(changeChip(12, false)?.tone).toBe('bad')
    expect(changeChip(-3)?.text).toBe('−3%')
  })
})

describe('StatStrip', () => {
  it('always shows a zero value and draws no chip when none is given', () => {
    renderStrip(
      <StatStrip
        items={[
          { label: 'On leave', value: 0, note: 'No one on leave' },
          { label: 'Active', value: 5 },
        ]}
      />,
    )
    expect(screen.getByText('0')).toBeInTheDocument()
    expect(screen.getByText('No one on leave')).toBeInTheDocument()
  })

  it('makes a tile a link and builds its aria-label from label, value and chip', () => {
    renderStrip(
      <StatStrip
        items={[
          { label: 'Pending', value: 7, chip: { text: 'Review', tone: 'highlight' }, href: '/leave/approvals' },
          { label: 'Other', value: 1 },
        ]}
      />,
    )
    const link = screen.getByRole('link', { name: 'Pending: 7, Review' })
    expect(link).toHaveAttribute('href', '/leave/approvals')
  })

  it('shows a dash, an error note and a working retry on error', () => {
    const retry = vi.fn()
    renderStrip(
      <StatStrip
        items={[
          { label: 'Late', value: 3, error: true, onRetry: retry },
          { label: 'Other', value: 1 },
        ]}
      />,
    )
    expect(screen.getByText('—')).toBeInTheDocument()
    expect(screen.getByText(/Couldn.t load/)).toBeInTheDocument()
    screen.getByRole('button', { name: 'Retry' }).click()
    expect(retry).toHaveBeenCalled()
  })

  it('shows skeletons instead of figures while loading', () => {
    renderStrip(
      <StatStrip
        loading
        items={[
          { label: 'Late', value: 3 },
          { label: 'Other', value: 1 },
        ]}
      />,
    )
    expect(screen.queryByText('3')).not.toBeInTheDocument()
    expect(screen.getByText('Loading Late')).toBeInTheDocument()
  })

  it('keeps at most six tiles', () => {
    renderStrip(<StatStrip items={Array.from({ length: 8 }, (_, i) => ({ label: `Item ${i}`, value: i }))} />)
    expect(screen.getAllByRole('group').length).toBe(6)
  })
})
