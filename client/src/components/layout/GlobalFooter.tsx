import { Phone } from 'lucide-react'

const APP_VERSION = '1.0.0'

/** One quiet line: who owns the product, which version it is, and who to call. */
const GlobalFooter = () => (
  <footer className="w-full shrink-0 border-t border-border-base bg-surface-container-lowest px-4 py-3 md:px-margin-page">
    <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-on-surface-variant">
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span>
          &copy; {new Date().getFullYear()} <span className="font-semibold text-on-surface">Bigwigs Technologies Private Limited</span>
        </span>
        <span className="rounded-control bg-surface-container px-1.5 py-0.5 font-medium tabular-nums">v{APP_VERSION}</span>
      </p>
      <p className="flex items-center gap-1.5">
        <Phone size={14} strokeWidth={1.75} className="text-primary" aria-hidden="true" />
        <span>Support</span>
        <a href="tel:+916369925623" className="font-semibold text-on-surface tabular-nums transition-colors hover:text-primary">
          +91 6369925623
        </a>
      </p>
    </div>
  </footer>
)

export default GlobalFooter
