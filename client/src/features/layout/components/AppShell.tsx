import { Suspense, useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useActivityTracking } from '@/features/activity/hooks/useActivityTracking'
import ErrorBoundary from '@/shared/components/ui/ErrorBoundary'
import { PageSkeleton } from '@/shared/components/ui/Skeleton'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import WorkspacePanel from './WorkspacePanel'

const AppShell = () => {
  useActivityTracking()
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const mainRef = useRef<HTMLElement>(null)
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)

  // AppShell is now a persistent layout route (see App.tsx), so Sidebar/TopBar
  // no longer remount on every navigation and keep their own scroll/open
  // state. Only the page content area should jump back to the top when the
  // route actually changes.
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 })
    setScrolled(false)
  }, [pathname])

  return (
    <>
      <div className="flex h-full gap-3 overflow-hidden bg-page p-2 text-on-surface antialiased md:p-3">
        <Sidebar mobileOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
        <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-[20px] bg-header">
          <TopBar onMenuClick={() => setMobileNavOpen(true)} scrolled={scrolled} />
          <div className="flex min-h-0 flex-1 overflow-hidden">
            <WorkspacePanel />
            <main
              ref={mainRef}
              onScroll={(event) => setScrolled(event.currentTarget.scrollTop > 0)}
              className="flex min-w-0 flex-1 flex-col overflow-y-auto overflow-x-hidden"
            >
              <div className="flex min-h-full flex-1 flex-col">
                <div className="flex-1 p-4 pt-2 md:px-8 md:pb-8 md:pt-2">
                  <div key={pathname} className="route-enter mx-auto flex h-full w-full max-w-7xl flex-col">
                    <ErrorBoundary resetKey={pathname}>
                      <Suspense fallback={<PageSkeleton />}>
                        <Outlet />
                      </Suspense>
                    </ErrorBoundary>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  )
}

export default AppShell
