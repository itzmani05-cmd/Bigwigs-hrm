import axios from 'axios'
import { toast } from 'sonner'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api/v1',
  withCredentials: true,
})

// Auth endpoints answer 401 for ordinary reasons (wrong password, not signed in
// yet), which are handled where they happen, not as an expired session.
const AUTH_PATHS = [
  '/auth/login',
  '/auth/register',
  '/auth/me',
  '/auth/logout',
  '/auth/forgot-password',
  '/auth/reset-password',
]

let onUnauthorized: (() => void) | null = null

/** Registers what to do when a request fails because the session ended. */
export const setUnauthorizedHandler = (handler: (() => void) | null) => {
  onUnauthorized = handler
}

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      const url = error.config?.url ?? ''
      if (!AUTH_PATHS.some((path) => url.startsWith(path))) onUnauthorized?.()
    }
    return Promise.reject(error)
  },
)

const RATE_LIMITER_TEXT = /throttler|too many requests/i

interface ApiErrorBody {
  message?: string | string[]
  error?: string
  statusCode?: number
}

export const getApiErrorMessage = (error: unknown, fallback = 'Something went wrong.'): string => {
  if (axios.isAxiosError<ApiErrorBody>(error)) {
    const message = error.response?.data?.message
    // The rate limiter's own text is unfriendly, but a sign-in lockout says how long to wait.
    if (error.response?.status === 429 && (typeof message !== 'string' || RATE_LIMITER_TEXT.test(message))) {
      return 'Too many attempts. Please wait a minute and try again.'
    }
    if (Array.isArray(message)) return message.join(', ')
    if (message) return message
  }
  return fallback
}

/** Shows a toast for a failed mutation. Use in a mutation's onError. */
export const toastApiError = (error: unknown, fallback = 'Something went wrong.') => {
  toast.error(getApiErrorMessage(error, fallback))
}
