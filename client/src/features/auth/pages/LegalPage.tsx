import { Link, useLocation } from 'react-router-dom'
import AppFooter from '@/shared/components/ui/AppFooter'

type LegalKind = 'terms' | 'privacy'

const CONTENT: Record<LegalKind, { title: string; sections: { heading: string; body: string }[] }> = {
  terms: {
    title: 'Terms of Service',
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

const LegalPage = () => {
  const kind: LegalKind = useLocation().pathname === '/privacy' ? 'privacy' : 'terms'
  const { title, sections } = CONTENT[kind]

  return (
    <div className="auth-page flex min-h-full flex-col bg-bg-subtle">
      <main className="ui-card m-auto w-[calc(100%-2rem)] max-w-2xl shrink-0 rounded-surface border border-border-base bg-surface p-8 shadow-sm md:p-10">
        <h1 className="text-page-title text-on-surface">{title}</h1>
        {sections.map((section) => (
          <section key={section.heading} className="mt-6">
            <h2 className="text-sm font-semibold text-on-surface">{section.heading}</h2>
            <p className="mt-1 text-sm text-on-surface-variant">{section.body}</p>
          </section>
        ))}
        <p className="mt-8 text-xs text-on-surface-variant">
          This is a summary. Your organisation may supply its own legal terms.
        </p>
        <Link to="/login" className="mt-6 inline-block text-sm font-semibold text-primary hover:text-surface-tint">
          Back to login
        </Link>
      </main>
      <AppFooter className="mt-4" />
    </div>
  )
}

export default LegalPage
