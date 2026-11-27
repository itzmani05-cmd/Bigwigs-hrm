import '@testing-library/jest-dom/vitest'
import { cleanup, configure } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// findBy* and waitFor give up after 1s by default, which screens regularly exceed
// while every test file runs in parallel. A genuinely missing element still fails.
configure({ asyncUtilTimeout: 5000 })

// jsdom has no canvas, so the real Lottie player crashes when it draws.

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
