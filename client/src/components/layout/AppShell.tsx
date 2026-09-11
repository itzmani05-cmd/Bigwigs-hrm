import type { ReactNode } from 'react'
import { useActivityTracking } from '../../hooks/useActivityTracking'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import WorkspacePanel from './WorkspacePanel'

const AppShell = ({ children }: { children: ReactNode }) => {
  useActivityTracking()

  return (
    <div className="flex h-svh flex-col bg-bg-subtle text-on-surface antialiased">
      <TopBar />
      <div className="flex min-h-0 flex-1">
        <Sidebar />
        <div className="flex min-h-0 flex-1 overflow-hidden">
          <WorkspacePanel />
          <main className="flex min-w-0 flex-1 flex-col overflow-y-auto overflow-x-hidden p-4 md:p-margin-page">
            <div className="mx-auto flex h-full w-full max-w-7xl flex-col">{children}</div>
          </main>
        </div>
      </div>
    </div>
  )
}

export default AppShell
