import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ArrowLeft, ArrowRight, Check, Headphones, Lock, LogOut, ShieldCheck } from 'lucide-react'
import { lazy, Suspense, useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import AppFooter from '@/shared/components/ui/AppFooter'
import Brand from '@/shared/components/ui/Brand'
import { ME_QUERY_KEY, useAuth } from '@/shared/context/AuthContext'
import { api, toastApiError } from '@/shared/api/client'
import { fetchEmployeeBankDetails } from '@/features/employees/api/bankDetails'
import type { CurrentUserProfile, EmergencyContact, EmployeeDocument } from '@/shared/types/api'
import { GrowBar } from '@/shared/components/anim/GrowBar'
import SuccessCheck from '@/shared/components/anim/SuccessCheck'
import PolicyStep, { usePolicyProgress } from './PolicyStep'
import { useReducedMotion } from '@/shared/hooks/useReducedMotion'
import { BankStep } from '@/features/onboarding/components/BankStep'
import { PersonalStep } from '@/features/onboarding/components/PersonalStep'
import { ghostButton, primaryButton } from '@/features/onboarding/components/setupParts'
import { StepBadge } from '@/features/onboarding/components/StepBadge'
import type { PersonalInfo } from '@/features/onboarding/utils/setupSchemas'

const DocumentsSection = lazy(() => import('@/features/employees/components/DocumentsSection'))

type Step = 1 | 2 | 3 | 4

const AccountSetupPage = () => {
  const { profile, logout } = useAuth()
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const employeeId = profile?.employeeId ?? ''
  const [chosen, setChosen] = useState<Step | null>(null)
  // Set once the server has accepted the setup: the success moment plays, then the app opens.
  const [finished, setFinished] = useState<CurrentUserProfile | null>(null)
  const reducedMotion = useReducedMotion()

  const info = useQuery({
    queryKey: ['personal-info', employeeId],
    queryFn: async () => (await api.get<PersonalInfo | null>(`/employees/${employeeId}/personal-info`)).data,
    enabled: Boolean(employeeId),
    retryOnMount: false,
  })
  const contacts = useQuery({
    queryKey: ['emergency-contacts', employeeId],
    queryFn: async () => (await api.get<EmergencyContact[]>(`/employees/${employeeId}/emergency-contacts`)).data,
    enabled: Boolean(employeeId),
    retryOnMount: false,
  })
  const bank = useQuery({
    queryKey: ['bank-details', employeeId],
    queryFn: () => fetchEmployeeBankDetails(employeeId),
    enabled: Boolean(employeeId),
    retryOnMount: false,
  })
  const documents = useQuery({
    queryKey: ['documents', employeeId],
    queryFn: async () => (await api.get<EmployeeDocument[]>(`/employees/${employeeId}/documents`)).data,
    enabled: Boolean(employeeId),
    retryOnMount: false,
  })

  const policyProgress = usePolicyProgress(Boolean(employeeId))

  const complete = useMutation({
    mutationFn: async () => (await api.post<CurrentUserProfile>('/auth/me/complete-setup')).data,
    onSuccess: (next) => setFinished(next),
    onError: (error) => toastApiError(error, 'Could not finish the setup.'),
  })

  // Let the check-circle moment (about 1.1s) play before handing over to the dashboard.
  useEffect(() => {
    if (!finished) return
    const timer = window.setTimeout(
      () => {
        queryClient.setQueryData(ME_QUERY_KEY, finished)
        navigate('/dashboard', { replace: true })
      },
      reducedMotion ? 400 : 1500,
    )
    return () => window.clearTimeout(timer)
  }, [finished, navigate, queryClient, reducedMotion])

  if (finished) {
    return (
      <div className="auth-page flex min-h-screen items-center justify-center p-6">
        <div className="ui-card ui-success-card">
          <SuccessCheck title="You're all set" subtitle="Opening your workspace…" />
        </div>
      </div>
    )
  }
  if (profile && !profile.setupRequired) return <Navigate to="/dashboard" replace />
  if (!profile) return null

  const saved = info.data
  const personalDone = Boolean(
    saved?.dateOfBirth &&
    saved.gender &&
    saved.phone &&
    saved.addressLine1 &&
    saved.city &&
    saved.state &&
    saved.postalCode &&
    (contacts.data?.length ?? 0) > 0,
  )
  const bankDone = Boolean(bank.data?.current)
  const documentsDone = (documents.data?.length ?? 0) > 0
  const policiesDone = policyProgress.done
  const loading = info.isLoading || contacts.isLoading || bank.isLoading || policyProgress.isLoading

  const current: Step = chosen ?? (personalDone ? (bankDone ? (policiesDone ? 4 : 3) : 2) : 1)
  const percent = Math.round(([personalDone, bankDone, policiesDone, documentsDone].filter(Boolean).length / 4) * 100)
  const canOpen = personalDone && bankDone && policiesDone
  const initials = (profile.displayName ?? profile.user.email)
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const steps: {
    id: Step
    title: string
    hint: string
    kind: 'required' | 'optional'
    done: boolean
    reachable: boolean
  }[] = [
    {
      id: 1,
      title: 'Personal details',
      hint: 'About you, address, emergency contact',
      kind: 'required',
      done: personalDone,
      reachable: true,
    },
    {
      id: 2,
      title: 'Bank details',
      hint: 'Salary account and PAN',
      kind: 'required',
      done: bankDone,
      reachable: personalDone,
    },
    {
      id: 3,
      title: 'Company policies',
      hint: 'Read and acknowledge',
      kind: 'required',
      done: policiesDone,
      reachable: personalDone && bankDone,
    },
    {
      id: 4,
      title: 'Documents',
      hint: 'Upload now or later',
      kind: 'optional',
      done: documentsDone,
      reachable: canOpen,
    },
  ]
  const heading = {
    1: {
      title: 'Personal details',
      text: 'As per your Aadhaar. Your address and an emergency contact are part of this step.',
    },
    2: { title: 'Bank details', text: 'The account your salary will be paid into, and your PAN.' },
    3: {
      title: 'Company policies',
      text: 'Read each policy and confirm you agree. You can reopen them any time from Policies.',
    },
    4: {
      title: 'Documents',
      text: 'Upload your identity and education documents now, or add them later from Settings.',
    },
  }[current]

  return (
    <div className="setup-page flex min-h-screen flex-col bg-page">
      <header className="app-header flex items-center justify-between gap-3 border-b border-border-base bg-surface-container-lowest px-4 py-2 sm:px-6">
        <div className="flex items-center gap-4">
          <Brand fullLogo />
          <span className="hidden border-l border-border-base pl-4 text-sm font-medium text-on-surface-variant sm:block">
            Account setup
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => toast.info('Reach out to your HR team and they will help you with the setup.')}
            className="ui-btn ui-btn-secondary hidden h-10 items-center gap-2 rounded-full border border-border-base px-4 text-sm font-semibold text-on-surface transition hover:bg-page sm:inline-flex"
          >
            <Headphones size={15} /> Contact HR
          </button>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-xs font-semibold text-on-accent">
              {initials}
            </span>
            <div className="hidden text-left leading-tight sm:block">
              <p className="text-sm font-semibold text-on-surface">{profile.displayName ?? profile.user.email}</p>
              {profile.employeeCode && <p className="text-xs text-on-surface-variant">{profile.employeeCode}</p>}
            </div>
            <button
              type="button"
              onClick={async () => {
                await logout()
                navigate('/login', { replace: true })
              }}
              aria-label="Sign out"
              title="Sign out"
              className="ml-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-base text-on-surface transition hover:bg-page"
            >
              <LogOut size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6 p-4 sm:p-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="ui-card setup-aside self-start rounded-[20px] border border-border-base bg-surface-container-lowest p-5">
          <div className="mb-4 flex items-center gap-3">
            <span className="setup-avatar flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-base font-semibold text-on-accent">
              {initials}
            </span>
            <div className="min-w-0 leading-tight">
              <p className="truncate text-sm font-semibold text-on-surface">Welcome to Bigwigs</p>
              {profile.employeeCode && <p className="mt-0.5 text-xs text-on-surface-variant">{profile.employeeCode}</p>}
            </div>
          </div>
          <p className="setup-pill">Onboarding Progress</p>
          <h1 className="mt-1 text-xl font-semibold tracking-tight text-on-surface">Set up your account</h1>
          <p className="mt-1.5 text-sm text-on-surface-variant">
            Three required steps and you&apos;re in. Takes about 5 minutes.
          </p>
          <div className="mt-5 flex items-center justify-between text-xs font-semibold text-on-surface">
            <span>Step {current} of 4</span>
            <span className="text-on-surface-variant">{percent}%</span>
          </div>
          <div
            className="mt-2 h-1.5 overflow-hidden rounded-full bg-page"
            role="progressbar"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <GrowBar
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>

          <ol className="ui-stepper mt-5 space-y-1">
            {steps.map((step) => (
              <li key={step.id} className={`ui-step ${step.done ? 'is-done' : ''}`}>
                <button
                  type="button"
                  disabled={!step.reachable}
                  onClick={() => setChosen(step.id)}
                  aria-current={current === step.id ? 'step' : undefined}
                  className={`ui-step-button flex w-full items-start gap-3 rounded-[12px] p-2 text-left transition ${current === step.id ? 'bg-page' : 'hover:bg-page/60'} disabled:cursor-not-allowed disabled:hover:bg-transparent`}
                >
                  <span
                    className={`ui-step-dot mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                      step.done
                        ? 'bg-success text-on-accent'
                        : current === step.id
                          ? 'bg-accent text-on-accent'
                          : 'border border-border-base text-on-surface-variant'
                    }`}
                  >
                    {step.done ? <Check size={13} strokeWidth={3} /> : step.id}
                  </span>
                  <span className="min-w-0">
                    <span
                      className={`flex flex-wrap items-center gap-1.5 text-sm font-semibold ${step.reachable ? 'text-on-surface' : 'text-on-surface-variant'}`}
                    >
                      {step.title} <StepBadge kind={step.kind} />
                    </span>
                    <span className="block text-xs text-on-surface-variant">{step.hint}</span>
                  </span>
                </button>
              </li>
            ))}
            <li className="ui-step">
              <button
                type="button"
                disabled={!canOpen || complete.isPending}
                onClick={() => complete.mutate()}
                className="ui-step-button flex w-full items-start gap-3 rounded-[12px] p-2 text-left transition hover:bg-page/60 disabled:cursor-not-allowed disabled:hover:bg-transparent"
              >
                <span className="ui-step-dot mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border-base text-on-surface-variant">
                  <Lock size={12} />
                </span>
                <span>
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-on-surface-variant">
                    Open WorkOS {!canOpen && <StepBadge kind="locked" />}
                  </span>
                  <span className="block text-xs text-on-surface-variant">
                    {canOpen ? 'You are ready — open the app' : 'Unlocks after steps 1 to 3'}
                  </span>
                </span>
              </button>
            </li>
          </ol>

          <div className="mt-5 flex items-start gap-2.5 rounded-[12px] bg-page p-3 text-xs text-on-surface-variant">
            <ShieldCheck size={15} className="mt-0.5 shrink-0" />
            Your details are encrypted and only visible to HR and payroll.
          </div>
        </aside>

        <main className="ui-card rounded-[20px] border border-border-base bg-surface-container-lowest p-5 sm:p-7">
          <h2 className="page-title text-2xl font-semibold tracking-tight text-on-surface">{heading.title}</h2>
          <p className="mb-6 mt-1 text-sm text-on-surface-variant">{heading.text}</p>

          {loading ? (
            <p className="py-16 text-center text-sm text-on-surface-variant">Loading…</p>
          ) : current === 1 ? (
            <PersonalStep employeeId={employeeId} onDone={() => setChosen(2)} />
          ) : current === 2 ? (
            <BankStep employeeId={employeeId} onBack={() => setChosen(1)} onDone={() => setChosen(3)} />
          ) : current === 3 ? (
            <PolicyStep onBack={() => setChosen(2)} onDone={() => setChosen(4)} onActive={() => setChosen(3)} />
          ) : (
            <div>
              <Suspense fallback={null}>
                <DocumentsSection employeeId={employeeId} />
              </Suspense>
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-border-base pt-5">
                <button type="button" onClick={() => setChosen(3)} className={ghostButton}>
                  <ArrowLeft size={16} /> Back
                </button>
                <div className="flex items-center gap-2">
                  {!documentsDone && (
                    <button
                      type="button"
                      disabled={complete.isPending}
                      onClick={() => complete.mutate()}
                      className={ghostButton}
                    >
                      Skip for now
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={complete.isPending}
                    onClick={() => complete.mutate()}
                    className={primaryButton}
                  >
                    {complete.isPending ? 'Opening…' : 'Finish and open WorkOS'} <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
      <AppFooter className="mt-auto" />
    </div>
  )
}

export default AccountSetupPage
