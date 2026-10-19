const APP_VERSION = '1.0.0'

/** One quiet line: who owns the product, which version it is, and who to call. */
const GlobalFooter = () => (
  <footer className="w-full shrink-0 border-t border-border-base px-4 py-3 md:px-margin-page">
    <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 text-xs text-on-surface-variant">
      <p>
        &copy; {new Date().getFullYear()} Bigwigs Technologies Private Limited
        <span className="mx-1.5" aria-hidden="true">
          &middot;
        </span>
        Version {APP_VERSION}
      </p>
      <p>
        Support{' '}
        <a href="tel:+916369925623" className="text-primary hover:underline">
          +91 6369925623
        </a>
      </p>
    </div>
  </footer>
)

export default GlobalFooter
