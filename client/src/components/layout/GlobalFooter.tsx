import { Mail } from 'lucide-react'
import type { SVGProps } from 'react'
import logo from '../../assets/logo.png'

const LinkedInIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const XIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const YouTubeIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M23.498 6.186a2.994 2.994 0 0 0-2.107-2.117C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.391.524A2.994 2.994 0 0 0 .502 6.186 31.26 31.26 0 0 0 0 12a31.26 31.26 0 0 0 .502 5.814 2.994 2.994 0 0 0 2.107 2.117c1.886.524 9.391.524 9.391.524s7.505 0 9.391-.524a2.994 2.994 0 0 0 2.107-2.117A31.26 31.26 0 0 0 24 12a31.26 31.26 0 0 0-.502-5.814zM9.545 15.568V8.432L15.818 12z" />
  </svg>
)


const socialLinks = [
  {label:'Gmail', href:'#', icon:Mail},
  { label: 'LinkedIn', href: '#', icon: LinkedInIcon },
  { label: 'X', href: '#', icon: XIcon },
  { label: 'YouTube', href: '#', icon: YouTubeIcon },

]

const APP_VERSION = '1.0.0'

const GlobalFooter = () => (
  <footer className="w-full shrink-0 border-t border-border-base bg-surface-container-lowest px-4 py-4 md:px-margin-page md:py-5">
    {/* Compact on phones: logo and help line share one row, legal + social another. */}
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 md:gap-5">
      <div className="flex items-center justify-between gap-4">
        <div className="shrink-0 text-left">
          <img src={logo} alt="Bigwigs WorkOS" className="app-logo h-8 w-auto object-contain md:h-10" />
          <p className="mt-2 hidden text-xs text-on-surface-variant sm:block">People &bull; Projects &bull; Progress</p>
        </div>

        <div className="flex flex-col items-end">
          <p className="hidden text-sm text-on-surface-variant sm:block">
            Need Help? Please Call
          </p>
          <a
            href="tel:+916369925623"
            className="text-sm text-primary transition hover:underline"
          >
            +91 6369925623
          </a>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-base pt-3 md:pt-4">
        <p className="text-xs text-on-surface-variant">
          &copy; 2026 Bigwigs Technologies Private Limited. All rights reserved.
          <span className="mx-1.5">&middot;</span>
          Version {APP_VERSION}
        </p>
        <div className="flex items-center gap-1 md:gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              title={social.label}
              className="flex h-7 w-7 items-center justify-center rounded-lg text-on-surface-variant transition hover:bg-surface-container-high hover:text-primary"
            >
              <social.icon width={15} height={15} />
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
)

export default GlobalFooter
