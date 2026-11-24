import './lib/sentry'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'sonner'
import App from './App.tsx'
import MotionProvider from './components/anim/MotionProvider'
import ErrorBoundary from './components/ui/ErrorBoundary'
import { ConfirmProvider } from './components/ui/ConfirmProvider'
import { AuthProvider } from './context/AuthContext'
import './index.css'
import { applyTheme } from './lib/theme'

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

createRoot(document.getElementById('root')!).render(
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
