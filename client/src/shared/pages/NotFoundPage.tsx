import { FileQuestion } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { buttonClass } from '@/shared/components/ui/Button'

const NotFoundPage = () => {
  const navigate = useNavigate()
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 py-24 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-surface-container-high text-on-surface-variant">
        <FileQuestion size={26} />
      </span>
      <h1 className="text-page-title text-on-surface">Page not found</h1>
      <p className="max-w-sm text-sm text-on-surface-variant">
        The page you&apos;re looking for doesn&apos;t exist or isn&apos;t available for your account.
      </p>
      <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
        <button type="button" onClick={() => navigate(-1)} className={buttonClass('secondary')}>
          Go back
        </button>
        <Link to="/dashboard" className={buttonClass('primary')}>
          Back to Dashboard
        </Link>
      </div>
    </div>
  )
}

export default NotFoundPage
