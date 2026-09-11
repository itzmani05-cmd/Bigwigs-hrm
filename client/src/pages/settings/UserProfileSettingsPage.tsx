import DocumentsSection from '../../components/employee/DocumentsSection'
import EmergencyContactsSection from '../../components/employee/EmergencyContactsSection'
import PersonalInfoSection from '../../components/employee/PersonalInfoSection'
import { useAuth } from '../../context/AuthContext'

const SETTINGS_NAV = [
  { href: '#personal-info', label: 'Personal Info', icon: 'person' },
  { href: '#emergency-contacts', label: 'Emergency Contacts', icon: 'emergency' },
  { href: '#documents', label: 'Documents', icon: 'description' },
]

const UserProfileSettingsPage = () => {
  const { profile, hasPermission } = useAuth()

  if (!profile?.employeeId) {
    return (
      <div className="rounded-xl border border-border-base bg-surface-container-lowest p-6 text-sm text-on-surface-variant">
        There is no employee record linked to this account yet, so personal settings aren&apos;t available.
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-container-max">
      <div className="mb-8">
        <h2 className="text-page-title text-on-surface">Settings</h2>
        <p className="mt-1 text-body text-on-surface-variant">
          Manage your personal information, emergency contacts and documents.
        </p>
      </div>

      <div className="flex flex-col gap-8 md:flex-row">
        <aside className="w-full shrink-0 md:w-64">
          <nav className="hide-scrollbar flex flex-row gap-1 overflow-x-auto pb-4 md:flex-col md:pb-0">
            {SETTINGS_NAV.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-body flex items-center gap-2 whitespace-nowrap rounded-md px-4 py-2.5 transition-colors ${
                  index === 0
                    ? 'text-body-semibold bg-surface-container-low text-primary'
                    : 'text-on-surface-variant hover:bg-surface-container-lowest'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="flex-1 space-y-8">
          <section id="personal-info" className="scroll-mt-20">
            <PersonalInfoSection
              employeeId={profile.employeeId}
              canEdit={hasPermission('employee-personal-info:update')}
            />
          </section>
          <section id="emergency-contacts" className="scroll-mt-20">
            <EmergencyContactsSection employeeId={profile.employeeId} />
          </section>
          <section id="documents" className="scroll-mt-20">
            <DocumentsSection employeeId={profile.employeeId} />
          </section>
        </div>
      </div>
    </div>
  )
}

export default UserProfileSettingsPage
