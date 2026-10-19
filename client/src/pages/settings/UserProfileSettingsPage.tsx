import { useState } from 'react'
import UserActivityDetail from '../../components/activity/UserActivityDetail'
import BankDetailsSection from '../../components/employee/BankDetailsSection'
import DocumentsSection from '../../components/employee/DocumentsSection'
import EmergencyContactsSection from '../../components/employee/EmergencyContactsSection'
import PersonalInfoSection from '../../components/employee/PersonalInfoSection'
import TeamSection from '../../components/employee/TeamSection'
import PageHeader from '../../components/ui/PageHeader'
import Tabs from '../../components/ui/Tabs'
import { useAuth } from '../../context/AuthContext'
import NotFoundPage from '../NotFoundPage'

const SETTINGS_TABS = [
  { id: 'personal-info', label: 'Personal info' },
  { id: 'emergency-contacts', label: 'Emergency contacts' },
  { id: 'bank-details', label: 'Bank details' },
  { id: 'team', label: 'My team' },
  { id: 'documents', label: 'Documents' },
  { id: 'activity', label: 'My activity' },
] as const

type SettingsTab = (typeof SETTINGS_TABS)[number]['id']

const UserProfileSettingsPage = () => {
  const { profile, hasPermission } = useAuth()
  const [tab, setTab] = useState<SettingsTab>('personal-info')

  if (!profile?.employeeId) {
    // Accounts with no linked employee record (e.g. Super Admin) have nothing
    // to manage here — personal info, emergency contacts and documents are
    // all employee-scoped, so route them to a plain not-found page instead.
    return <NotFoundPage />
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Profile & Settings" subtitle="Manage your personal information, emergency contacts and documents." />

      <Tabs
        tabs={SETTINGS_TABS.filter(
          (item) =>
            (item.id !== 'activity' || hasPermission('activity:read')) &&
            (item.id !== 'bank-details' || hasPermission('employee-bank-details:read')),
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
    </div>
  )
}

export default UserProfileSettingsPage
