import { Sentry } from './shared/utils/sentry'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'sonner'
import App from './App.tsx'
import MotionProvider from './shared/components/anim/MotionProvider'
import ErrorBoundary from './shared/components/ui/ErrorBoundary'
import { ConfirmProvider } from './shared/components/ui/ConfirmProvider'
import { AuthProvider } from './shared/context/AuthContext'
import './index.css'
import './theme.css'
import { applyTheme } from './shared/utils/theme'

// Before the first render, so a saved dark theme never flashes light.
applyTheme()

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      // Polled queries (chat unread, team overview, ...) sleep in a hidden tab.
      refetchIntervalInBackground: false,
      staleTime: 30 * 1000,
    },
  },
})

// Uncaught and auto-recovered render errors go to Sentry. onCaughtError is left
// out on purpose: our ErrorBoundary already reports those, so it would double up.
createRoot(document.getElementById('root')!, {
  onUncaughtError: Sentry.reactErrorHandler(),
  onRecoverableError: Sentry.reactErrorHandler(),
}).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <ErrorBoundary fullScreen>
            <MotionProvider>
              <ConfirmProvider>
                <App />
              </ConfirmProvider>
            </MotionProvider>
          </ErrorBoundary>
          <Toaster
            position="bottom-right"
            closeButton
            toastOptions={{
              classNames: {
                toast:
                  'rounded-surface! border! border-border-base! bg-surface-container-lowest! text-on-surface! shadow-sm!',
                title: 'text-body-semibold! text-on-surface!',
                description: 'text-on-surface-variant!',
                success: 'text-success-text!',
                error: 'text-danger-text!',
                warning: 'text-warning-text!',
                info: 'text-info-text!',
              },
            }}
          />
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
)
