import { useQuery } from '@tanstack/react-query'
import { Briefcase, Building2, CalendarRange, Clock, ShieldCheck, type LucideIcon } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import SetupSection from '@/features/companySetup/components/SetupSection'
import {
  departmentsConfig,
  designationsConfig,
  leaveTypesConfig,
  shiftsConfig,
} from '@/features/companySetup/components/setupConfigs'
import RequireAccess from '@/features/layout/components/RequireAccess'
import { Card } from '@/shared/components/ui/Card'
import PageHeader from '@/shared/components/ui/PageHeader'
import Tabs from '@/shared/components/ui/Tabs'
import { useAuth } from '@/shared/context/AuthContext'
import { canUseCompanySetup } from '@/shared/utils/access'
import { api } from '@/shared/api/client'
import RolesPermissionsContent from '@/features/roles/pages/RolesPermissionsPage'

type SectionId = 'departments' | 'designations' | 'shifts' | 'leave' | 'roles'

const SECTIONS: Array<{
  id: SectionId
  label: string
  hint: string
  icon: LucideIcon
  endpoint: string
  queryKey: string
}> = [
  {
    id: 'departments',
    label: 'Departments',
    hint: 'Teams people belong to',
    icon: Building2,
    endpoint: '/departments',
    queryKey: 'departments',
  },
  {
    id: 'designations',
    label: 'Designations',
    hint: 'Job titles',
    icon: Briefcase,
    endpoint: '/designations',
    queryKey: 'designations',
  },
  {
    id: 'shifts',
    label: 'Shifts & timings',
    hint: 'Working hours',
    icon: Clock,
    endpoint: '/shifts',
    queryKey: 'shifts',
  },
  {
    id: 'leave',
    label: 'Leave policy',
    hint: 'Leave types & allowance',
    icon: CalendarRange,
    endpoint: '/leave-types',
    queryKey: 'leave-types',
  },
  {
    id: 'roles',
    label: 'Roles & permissions',
    hint: 'Who can do what',
    icon: ShieldCheck,
    endpoint: '/roles',
    queryKey: 'roles',
  },
]

/** Count for the section list — same query key as the section itself, so it's one shared request. */
const useSectionCount = (endpoint: string, queryKey: string) =>
  useQuery({
    queryKey: [queryKey],
    queryFn: async () => (await api.get<unknown[]>(endpoint)).data,
    select: (rows) => rows.length,
  })

const SectionNavItem = ({
  section,
  active,
  onSelect,
}: {
  section: (typeof SECTIONS)[number]
  active: boolean
  onSelect: () => void
}) => {
  const { data: count } = useSectionCount(section.endpoint, section.queryKey)
  const Icon = section.icon
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-current={active ? 'page' : undefined}
      className={`flex w-full items-center gap-3 rounded-control px-3 py-2.5 text-left transition ${
        active
          ? 'bg-primary/10 text-primary'
          : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
      }`}
    >
      <Icon size={18} className="shrink-0" />
      <span className="min-w-0 flex-1">
        <span className={`block truncate text-sm ${active ? 'font-bold' : 'font-semibold'}`}>{section.label}</span>
        <span className="block truncate text-xs text-on-surface-variant">{section.hint}</span>
      </span>
      {count !== undefined && (
        <span className="shrink-0 rounded-full bg-surface-container-high px-2 py-0.5 text-xs font-semibold text-on-surface-variant">
          {count}
        </span>
      )}
    </button>
  )
}

const CompanySetupContent = () => {
  const { profile, hasPermission } = useAuth()
  const [params, setParams] = useSearchParams()
  // Super Admin sees every section; anyone else with roles:read sees only Roles & permissions.
  const canSetup = canUseCompanySetup(profile)
  const sections = SECTIONS.filter((item) => (item.id === 'roles' ? hasPermission('roles:read') : canSetup))
  const requested = params.get('section') as SectionId | null
  const section: SectionId = sections.some((item) => item.id === requested) ? requested! : sections[0].id
  const select = (id: SectionId) => setParams({ section: id }, { replace: true })

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Company Setup"
        subtitle="Set up the building blocks the rest of the app uses — departments, job titles, working hours, leave policy and roles & permissions."
      />

      {/* Phones: tabs. Desktop: a section list beside the content. */}
      <Tabs
        className="lg:hidden"
        tabs={sections.map((item) => ({ id: item.id, label: item.label }))}
        value={section}
        onChange={select}
      />

      <div className="grid grid-cols-1 items-start gap-gutter lg:grid-cols-[16rem_1fr]">
        <Card className="hidden p-2 lg:sticky lg:top-0 lg:block">
          <nav className="flex flex-col gap-0.5" aria-label="Company setup sections">
            {sections.map((item) => (
              <SectionNavItem
                key={item.id}
                section={item}
                active={section === item.id}
                onSelect={() => select(item.id)}
              />
            ))}
          </nav>
        </Card>

        <div className="min-w-0">
          {section === 'departments' && <SetupSection config={departmentsConfig} />}
          {section === 'designations' && <SetupSection config={designationsConfig} />}
          {section === 'shifts' && <SetupSection config={shiftsConfig} />}
          {section === 'leave' && <SetupSection config={leaveTypesConfig} />}
          {section === 'roles' && <RolesPermissionsContent />}
        </div>
      </div>
    </div>
  )
}

const CompanySetupPage = () => {
  const { profile, hasPermission } = useAuth()
  return (
    <RequireAccess allowed={canUseCompanySetup(profile) || hasPermission('roles:read')}>
      <CompanySetupContent />
    </RequireAccess>
  )
}

export default CompanySetupPage
