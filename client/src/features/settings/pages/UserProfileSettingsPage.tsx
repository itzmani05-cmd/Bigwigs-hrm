import CountUp from '@/shared/components/anim/CountUp'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import UserActivityDetail from '@/features/activity/components/UserActivityDetail'
import BankDetailsSection from '@/features/employees/components/BankDetailsSection'
import DocumentsSection from '@/features/employees/components/DocumentsSection'
import EmergencyContactsSection from '@/features/employees/components/EmergencyContactsSection'
import PersonalInfoSection from '@/features/employees/components/PersonalInfoSection'
import TeamSection from '@/features/employees/components/TeamSection'
import Tabs from '@/shared/components/ui/Tabs'
import ProfilePhotoEditor from '@/features/employees/components/ProfilePhotoEditor'
import { useAuth } from '@/shared/context/AuthContext'
import { api } from '@/shared/api/client'
import { formatDate } from '@/shared/utils/format'
import ReduceAnimationsSwitch from '@/shared/components/anim/ReduceAnimationsSwitch'
import ExitPage from '@/features/exit/pages/ExitPage'
import { initialsOf, profileName } from '@/shared/utils/profileName'
import type { EmergencyContact, Employee, PersonalInfo } from '@/shared/types/api'
import NotFoundPage from '@/shared/pages/NotFoundPage'
import { GrowBar } from '@/shared/components/anim/GrowBar'

const SETTINGS_TABS = [
  { id: 'personal-info', label: 'Personal' },
  { id: 'bank-details', label: 'Bank details' },
  { id: 'documents', label: 'Documents' },
  { id: 'team', label: 'My team' },
  { id: 'activity', label: 'My activity' },
  { id: 'resignation', label: 'Resignation' },
] as const

type SettingsTab = (typeof SETTINGS_TABS)[number]['id']

const personName = (person: { displayName: string | null; firstName: string; lastName: string | null }) =>
  person.displayName || [person.firstName, person.lastName].filter(Boolean).join(' ')

/**"gender, marital status and phone" */
const listOf = (items: string[]) =>
  items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`

const UserProfileSettingsPage = () => {
  const { profile, hasPermission } = useAuth()
  const [searchParams] = useSearchParams()
  // Old links to ?tab=emergency-contacts land on Personal, where the contacts now sit.
  const requestedId = searchParams.get('tab') === 'emergency-contacts' ? 'personal-info' : searchParams.get('tab')
  const requested = SETTINGS_TABS.find((item) => item.id === requestedId)?.id
  const [tab, setTab] = useState<SettingsTab>(requested ?? 'personal-info')
  // Same rule the top bar icon used: people who can submit a resignation, except the Super Admin account.
  const canResign = hasPermission('exit:submit') && !hasPermission('roles:create')

  const employeeId = profile?.employeeId ?? ''
  const canPersonal = hasPermission('employee-personal-info:read')
  const canContacts = hasPermission('employee-emergency-contacts:read')
  const canEmployee = hasPermission('employees:read')

  // Same cache keys as the sections below, so these cost no extra requests once they have loaded.
  const { data: personal } = useQuery({
    queryKey: ['personal-info', employeeId],
    queryFn: async () => (await api.get<PersonalInfo | null>(`/employees/${employeeId}/personal-info`)).data,
    enabled: Boolean(employeeId) && canPersonal,
  })
  const { data: contacts } = useQuery({
    queryKey: ['emergency-contacts', employeeId],
    queryFn: async () => (await api.get<EmergencyContact[]>(`/employees/${employeeId}/emergency-contacts`)).data,
    enabled: Boolean(employeeId) && canContacts,
  })
  // Job details come from the employee record, which only people with employees:read can open.
  const { data: employee } = useQuery({
    queryKey: ['employee', employeeId],
    queryFn: async () => (await api.get<Employee>(`/employees/${employeeId}`)).data,
    enabled: Boolean(employeeId) && canEmployee,
  })
  // Everyone can see who they report to through their team.
  const { data: team } = useQuery({
    queryKey: ['employee-team', employeeId],
    queryFn: async () =>
      (
        await api.get<{
          reportingManager: {
            id: string
            firstName: string
            lastName: string | null
            displayName: string | null
          } | null
        }>(`/employees/${employeeId}/team`)
      ).data,
    enabled: Boolean(employeeId) && !canEmployee,
  })

  if (!profile?.employeeId) {
    // Accounts with no linked employee record (e.g. Super Admin) have nothing
    // to manage here — personal info, emergency contacts and documents are
    // all employee-scoped, so route them to a plain not-found page instead.
    return <NotFoundPage />
  }

  const name = profileName(profile)

  // How complete the profile is, from fields people can fill in themselves.
  const checks: Array<{ label: string; done: boolean }> = []
  if (canPersonal) {
    checks.push(
      { label: 'date of birth', done: Boolean(personal?.dateOfBirth) },
      { label: 'gender', done: Boolean(personal?.gender) },
      { label: 'marital status', done: Boolean(personal?.maritalStatus) },
      { label: 'personal email', done: Boolean(personal?.personalEmail) },
      { label: 'phone', done: Boolean(personal?.phone) },
      { label: 'address', done: Boolean(personal?.addressLine1) },
    )
  }
  if (canContacts) checks.push({ label: 'an emergency contact', done: (contacts?.length ?? 0) > 0 })
  checks.push({ label: 'a profile photo', done: Boolean(profile.profilePhotoUrl) })
  const done = checks.filter((check) => check.done).length
  const missing = checks.filter((check) => !check.done)
  const percent = Math.round((done / checks.length) * 100)
  const loaded = (!canPersonal || personal !== undefined) && (!canContacts || contacts !== undefined)

  const manager = employee?.reportingManager ?? team?.reportingManager ?? null
  const jobRows: Array<[string, string]> = []
  if (employee) {
    jobRows.push(
      ['Employee ID', employee.employeeCode],
      ['Department', employee.department?.name ?? '—'],
      ['Designation', employee.designation?.name ?? '—'],
    )
  }
  jobRows.push(['Reports to', manager ? personName(manager) : 'Not assigned'])
  if (employee) jobRows.push(['Joined', formatDate(employee.joiningDate)])
  if (!employee && profile.roles?.length) jobRows.unshift(['Role', profile.roles.join(', ')])

  const subline = [employee?.designation?.name, employee?.department?.name, profile.user.email]
    .filter(Boolean)
    .join(' · ')

  return (
    <div className="profile-soft flex flex-col gap-6">
      <header className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex min-w-0 flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:text-left">
          <ProfilePhotoEditor
            employee={{ id: profile.employeeId, profilePhotoUrl: profile.profilePhotoUrl ?? null }}
            initials={initialsOf(name)}
            size="md"
          />
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
              Profile &amp; settings{employee ? ` · ${employee.employeeCode}` : ''}
            </p>
            <h1 className="mt-1 break-words text-[28px] font-medium leading-[1.1] tracking-[-0.025em] text-on-surface sm:text-[36px]">
              {name}
            </h1>
            <p className="mt-1.5 break-words text-sm text-ink-3">{subline}</p>
          </div>
        </div>

        {loaded && checks.length > 0 && (
          <div className="w-full shrink-0 rounded-[20px] bg-sidebar-active p-4 lg:w-[360px]">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-sm font-semibold text-on-surface">
                Profile <CountUp value={percent} />% complete
              </p>
              {missing.length > 0 && (
                <span className="text-sm font-semibold text-sidebar-accent">{missing.length} left</span>
              )}
            </div>
            <div
              className="mt-2.5 h-1.5 w-full rounded-full bg-surface-container-lowest/70"
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Profile completeness"
            >
              <GrowBar
                className="h-full rounded-full bg-accent transition-all duration-500"
                style={{ width: `${percent}%` }}
              />
            </div>
            <p className="mt-2.5 text-[13px] text-ink-muted">
              {missing.length > 0
                ? `Add ${listOf(missing.slice(0, 3).map((item) => item.label))}`
                : 'Everything is filled in. Nice work.'}
            </p>
          </div>
        )}
      </header>

      <Tabs
        variant="pill"
        tabs={SETTINGS_TABS.filter(
          (item) =>
            (item.id !== 'activity' || hasPermission('activity:read')) &&
            (item.id !== 'bank-details' || hasPermission('employee-bank-details:read')) &&
            (item.id !== 'resignation' || canResign),
        )}
        value={tab}
        onChange={setTab}
        className="self-start"
      />

      {tab === 'personal-info' && (
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
          <div className="flex min-w-0 flex-col gap-6">
            <PersonalInfoSection
              employeeId={profile.employeeId}
              canEdit={hasPermission('employee-personal-info:update')}
            />
            <EmergencyContactsSection employeeId={profile.employeeId} />
          </div>
          <aside className="flex flex-col gap-5">
            <section className="rounded-[20px] border border-border-soft bg-surface-container-lowest p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-lg font-semibold text-on-surface">Job details</h2>
                <span className="text-xs text-ink-muted">Managed by HR</span>
              </div>
              <dl className="mt-3 divide-y divide-border-soft">
                {jobRows.map(([label, value]) => (
                  <div key={label} className="flex items-baseline justify-between gap-4 py-3 text-sm">
                    <dt className="text-ink-muted">{label}</dt>
                    <dd className="min-w-0 text-right font-semibold text-on-surface">
                      {label === 'Reports to' && manager && canEmployee ? (
                        <Link to={`/employees/${manager.id}`} className="hover:text-sidebar-accent hover:underline">
                          {value}
                        </Link>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
            <ReduceAnimationsSwitch />
          </aside>
        </div>
      )}
      {tab === 'bank-details' && <BankDetailsSection employeeId={profile.employeeId} canRequest />}
      {tab === 'team' && <TeamSection employeeId={profile.employeeId} />}
      {tab === 'documents' && <DocumentsSection employeeId={profile.employeeId} />}
      {tab === 'activity' && <UserActivityDetail selfUserId={profile.user.id} />}
      {tab === 'resignation' && canResign && <ExitPage embedded />}
    </div>
  )
}

export default UserProfileSettingsPage
