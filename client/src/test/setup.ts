import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// jsdom has no canvas, so the real Lottie player crashes when it draws.
vi.mock('lottie-react', () => ({ Lottie: () => null, default: () => null }))

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
