import { ArrowLeft, FileText, ShieldCheck, type LucideIcon } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import AppFooter from '@/shared/components/ui/AppFooter'
import Brand from '@/shared/components/ui/Brand'

type LegalKind = 'terms' | 'privacy'

const CONTENT: Record<
  LegalKind,
  { title: string; intro: string; icon: LucideIcon; sections: { heading: string; body: string }[] }
> = {
  terms: {
    title: 'Terms & Conditions',
    intro: 'The rules for using your Bigwigs WorkOS account.',
    icon: FileText,
    sections: [
      {
        heading: 'Using BIGWIGS WORKOS',
        body: "You may use this workspace only for your organisation's legitimate HR, payroll, project and operations work, and only with the access your administrator has granted you.",
      },
      {
        heading: 'Your account',
        body: 'Keep your password confidential. You are responsible for activity under your account; tell your administrator right away if you suspect it has been misused.',
      },
      {
        heading: 'Acceptable use',
        body: 'Do not attempt to access data you are not authorised to see, disrupt the service, or upload unlawful or malicious content.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    intro: 'What Bigwigs WorkOS stores about you and how it is used.',
    icon: ShieldCheck,
    sections: [
      {
        heading: 'What we store',
        body: 'We store the account details you provide (name, work email) and the HR, attendance, payroll and project data entered by you and your organisation.',
      },
      {
        heading: 'How it is used',
        body: 'Data is used only to operate the workspace for your organisation. Access is limited by the roles and permissions your administrators configure.',
      },
      {
        heading: 'Security and your choices',
        body: 'Passwords are stored hashed and sessions can be revoked. Contact your administrator to correct or delete your information.',
      },
    ],
  },
}

const KINDS: LegalKind[] = ['privacy', 'terms']

const anchor = (heading: string) => heading.toLowerCase().replaceAll(' ', '-')

const LegalPage = () => {
  const kind: LegalKind = useLocation().pathname === '/privacy' ? 'privacy' : 'terms'
  const { title, intro, sections } = CONTENT[kind]

  return (
    <div className="auth-page flex min-h-full flex-col">
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border-base bg-surface px-4 py-4 md:px-10">
        <Brand fullLogo />
        <Link
          to="/login"
          className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Back to login
        </Link>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 md:py-12">
        <nav aria-label="Legal documents" className="flex flex-wrap gap-2">
          {KINDS.map((key) => {
            const { title: label, icon: Icon } = CONTENT[key]
            return (
              <Link
                key={key}
                to={`/${key}`}
                aria-current={key === kind ? 'page' : undefined}
                className="inline-flex items-center gap-2 rounded-full border border-border-base bg-surface px-4 py-2 text-sm font-semibold text-on-surface aria-[current=page]:border-primary aria-[current=page]:text-primary"
              >
                <Icon size={16} aria-hidden="true" /> {label}
              </Link>
            )
          })}
        </nav>

        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-on-surface md:text-4xl">{title}</h1>
        <p className="mt-2 text-base text-on-surface-variant">{intro}</p>

        <div className="mt-8 grid items-start gap-6 md:grid-cols-[14rem_minmax(0,1fr)]">
          <nav
            aria-label="On this page"
            className="rounded-surface border border-border-base bg-surface p-4 md:sticky md:top-6"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">On this page</p>
            <ol className="mt-2 space-y-1">
              {sections.map((section) => (
                <li key={section.heading}>
                  <a
                    href={`#${anchor(section.heading)}`}
                    className="block py-1 text-sm text-on-surface hover:text-primary"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="rounded-surface border border-border-base bg-surface px-6 shadow-sm md:px-10">
            {sections.map((section, index) => (
              <section
                key={section.heading}
                id={anchor(section.heading)}
                className="flex scroll-mt-6 gap-4 border-b border-border-base py-7"
              >
                <span aria-hidden="true" className="text-sm font-bold leading-7 text-primary">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <h2 className="text-lg font-bold text-on-surface">{section.heading}</h2>
                  <p className="mt-2 text-[15px] leading-7 text-on-surface-variant">{section.body}</p>
                </div>
              </section>
            ))}
            <p className="py-6 text-sm text-on-surface-variant">
              This is a summary. Your organisation may supply its own legal terms. Questions?{' '}
              <a
                href="https://www.bigwigstech.com/contact"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-primary hover:underline"
              >
                Contact us
              </a>
              .
            </p>
          </article>
        </div>
      </main>
      <AppFooter />
    </div>
  )
}

export default LegalPage
