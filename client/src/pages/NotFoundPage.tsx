import { FileQuestion } from 'lucide-react'
import { Link } from 'react-router-dom'

const NotFoundPage = () => (
  <div className="flex flex-1 flex-col items-center justify-center gap-3 py-24 text-center">
    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-surface-container-high text-on-surface-variant">
      <FileQuestion size={26} />
    </span>
    <h1 className="text-page-title text-on-surface">Page not found</h1>
    <p className="max-w-sm text-sm text-on-surface-variant">
      The page you&apos;re looking for doesn&apos;t exist or isn&apos;t available for your account.
    </p>
    <Link
      to="/dashboard"
      className="mt-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
    >
      Back to Dashboard
    </Link>
  </div>
)

export default NotFoundPage
