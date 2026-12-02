import axios from 'axios'
import { toast } from 'sonner'
import * as Sentry from '@sentry/react'
import { stripUrl } from '../utils/sentryConfig'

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

/**
 * Reports server failures (5xx) and unreachable API (no response) as a new,
 * sanitized error: method, path without query, status and request id only.
 * Never the axios error itself, which holds headers and the request body.
 * 4xx are expected user-facing outcomes and are not reported.
 */
export const reportApiFailure = (error: unknown) => {
  try {
    if (!axios.isAxiosError(error) || axios.isCancel(error)) return
    const status = error.response?.status
    if (status !== undefined && status < 500) return
    const method = (error.config?.method ?? 'get').toUpperCase()
    const path = stripUrl(error.config?.url ?? 'unknown')
    const requestId = error.response?.headers?.['x-request-id'] as string | undefined
    const failure = new Error(`API ${status ?? 'network error'}: ${method} ${path}`)
    Sentry.captureException(failure, {
      tags: { api_status: String(status ?? 'network'), api_method: method, api_path: path, requestId },
      fingerprint: ['api-failure', method, path, String(status ?? 'network')],
    })
  } catch {
    // Reporting must never affect the request flow.
  }
}

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    reportApiFailure(error)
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
