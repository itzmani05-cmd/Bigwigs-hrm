import axios from 'axios'
import { toast } from 'sonner'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api/v1',
  withCredentials: true,
})

export interface ApiErrorBody {
  message?: string | string[]
  error?: string
  statusCode?: number
}

export const getApiErrorMessage = (error: unknown, fallback = 'Something went wrong.'): string => {
  if (axios.isAxiosError<ApiErrorBody>(error)) {
    if (error.response?.status === 429) return 'Too many attempts. Please wait a minute and try again.'
    const message = error.response?.data?.message
    if (Array.isArray(message)) return message.join(', ')
    if (message) return message
  }
  return fallback
}

/** Shows a toast for a failed mutation. Use in a mutation's onError. */
export const toastApiError = (error: unknown, fallback = 'Something went wrong.') => {
  toast.error(getApiErrorMessage(error, fallback))
}
