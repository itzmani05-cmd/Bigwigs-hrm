import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import UserActivityDetail from '../../components/activity/UserActivityDetail'
import BankDetailsSection from '../../components/employee/BankDetailsSection'
import DocumentsSection from '../../components/employee/DocumentsSection'
import EmergencyContactsSection from '../../components/employee/EmergencyContactsSection'
import PersonalInfoSection from '../../components/employee/PersonalInfoSection'
import TeamSection from '../../components/employee/TeamSection'
import PageHeader from '../../components/ui/PageHeader'
import Tabs from '../../components/ui/Tabs'
import ProfilePhotoEditor from '../../components/employee/ProfilePhotoEditor'
import { useAuth } from '../../context/AuthContext'
import { MAX_UPLOAD_LABEL } from '../../lib/uploads'
import ExitPage from '../exit/ExitPage'
import { initialsOf, profileName } from '../../lib/profileName'
import NotFoundPage from '../NotFoundPage'

const SETTINGS_TABS = [
  { id: 'personal-info', label: 'Personal info' },
  { id: 'emergency-contacts', label: 'Emergency contacts' },
  { id: 'bank-details', label: 'Bank details' },
  { id: 'team', label: 'My team' },
  { id: 'documents', label: 'Documents' },
  { id: 'activity', label: 'My activity' },
  { id: 'resignation', label: 'Resignation' },
] as const

type SettingsTab = (typeof SETTINGS_TABS)[number]['id']

const UserProfileSettingsPage = () => {
  const { profile, hasPermission } = useAuth()
  const [searchParams] = useSearchParams()
  const requested = SETTINGS_TABS.find((item) => item.id === searchParams.get('tab'))?.id
  const [tab, setTab] = useState<SettingsTab>(requested ?? 'personal-info')
  // Same rule the top bar icon used: people who can submit a resignation, except the Super Admin account.
  const canResign = hasPermission('exit:submit') && !hasPermission('roles:create')

  if (!profile?.employeeId) {
    // Accounts with no linked employee record (e.g. Super Admin) have nothing
    // to manage here — personal info, emergency contacts and documents are
    // all employee-scoped, so route them to a plain not-found page instead.
    return <NotFoundPage />
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Profile & Settings" subtitle="Your personal details, emergency contacts and documents." />

      <section className="flex flex-col items-center gap-5 rounded-surface border border-border-base bg-surface-container-lowest p-5 shadow-sm sm:flex-row sm:p-6">
        <ProfilePhotoEditor
          employee={{ id: profile.employeeId, profilePhotoUrl: profile.profilePhotoUrl ?? null }}
          initials={initialsOf(profileName(profile))}
        />
        <div className="min-w-0 text-center sm:text-left">
          <h2 className="text-section-heading text-on-surface">{profileName(profile)}</h2>
          <p className="text-body break-words text-on-surface-variant">{profile.user.email}</p>
          <p className="text-caption mt-2 text-outline">
            Use the camera button on your photo to upload a new one (PNG, JPEG or WebP, up to {MAX_UPLOAD_LABEL}).
          </p>
        </div>
      </section>

      <Tabs
        tabs={SETTINGS_TABS.filter(
          (item) =>
            (item.id !== 'activity' || hasPermission('activity:read')) &&
            (item.id !== 'bank-details' || hasPermission('employee-bank-details:read')) &&
            (item.id !== 'resignation' || canResign),
        )}
        value={tab}
        onChange={setTab}
      />

      {tab === 'personal-info' && (
        <PersonalInfoSection employeeId={profile.employeeId} canEdit={hasPermission('employee-personal-info:update')} />
      )}
      {tab === 'emergency-contacts' && <EmergencyContactsSection employeeId={profile.employeeId} />}
      {tab === 'bank-details' && <BankDetailsSection employeeId={profile.employeeId} canRequest />}
      {tab === 'team' && <TeamSection employeeId={profile.employeeId} />}
      {tab === 'documents' && <DocumentsSection employeeId={profile.employeeId} />}
      {tab === 'activity' && <UserActivityDetail selfUserId={profile.user.id} />}
      {tab === 'resignation' && canResign && <ExitPage embedded />}
    </div>
  )
}

export default UserProfileSettingsPage
