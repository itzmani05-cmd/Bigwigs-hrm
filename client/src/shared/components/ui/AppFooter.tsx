import type { ReactNode } from 'react'
import { toast } from 'sonner'

/** Shown to users; raise it with each release. */
const APP_VERSION = '1.0'

/** The footer on every page: product and version, copyright, and how to get help. Styled in theme.css. */
const AppFooter = ({ className = '', children }: { className?: string; children?: ReactNode }) => (
  <footer className={`app-footer flex flex-wrap items-center justify-center gap-x-6 gap-y-1 ${className}`}>
    <span>Bigwigs WorkOS v{APP_VERSION}</span>
    <span>© {new Date().getFullYear()} Bigwigs Technologies</span>
    <button
      type="button"
      onClick={() => toast.info('Reach out to your HR team and they will help you.')}
      className="app-footer-link"
    >
      Contact HR
    </button>
    {children}
  </footer>
)

export default AppFooter
