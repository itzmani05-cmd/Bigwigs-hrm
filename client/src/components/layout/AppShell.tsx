import { Suspense, useEffect, useRef, useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import { useActivityTracking } from '../../hooks/useActivityTracking'
import ErrorBoundary from '../ui/ErrorBoundary'
import { PageSkeleton } from '../ui/Skeleton'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import WorkspacePanel from './WorkspacePanel'

const AppShell = () => {
  useActivityTracking()
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const mainRef = useRef<HTMLElement>(null)
  const { pathname } = useLocation()

  // AppShell is now a persistent layout route (see App.tsx), so Sidebar/TopBar
  // no longer remount on every navigation and keep their own scroll/open
  // state. Only the page content area should jump back to the top when the
  // route actually changes.
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex h-full overflow-hidden bg-page text-on-surface antialiased">
        <Sidebar mobileOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <TopBar onMenuClick={() => setMobileNavOpen(true)} />
          <div className="flex min-h-0 flex-1 overflow-hidden">
            <WorkspacePanel />
            <main ref={mainRef} className="flex min-w-0 flex-1 flex-col overflow-y-auto overflow-x-hidden">
              <div className="flex min-h-full flex-1 flex-col">
                <div className="flex-1 p-4 md:p-margin-page">
                  <motion.div
                    key={pathname}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="mx-auto flex h-full w-full max-w-7xl flex-col"
                  >
                    <ErrorBoundary resetKey={pathname}>
                      <Suspense fallback={<PageSkeleton />}>
                        <Outlet />
                      </Suspense>
                    </ErrorBoundary>
                  </motion.div>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </MotionConfig>
  )
}

export default AppShell
