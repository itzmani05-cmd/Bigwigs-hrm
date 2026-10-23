import { useQuery } from '@tanstack/react-query'
import { ArrowRight, Briefcase, Building2, CalendarRange, Clock, ShieldCheck, type LucideIcon } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import SetupSection from '../../components/companySetup/SetupSection'
import {
  departmentsConfig,
  designationsConfig,
  leaveTypesConfig,
  shiftsConfig,
} from '../../components/companySetup/setupConfigs'
import RequireAccess from '../../components/layout/RequireAccess'
import { Card } from '../../components/ui/Card'
import PageHeader from '../../components/ui/PageHeader'
import { ErrorState } from '../../components/ui/States'
import { Skeleton, SkeletonRegion } from '../../components/ui/Skeleton'
import Tabs from '../../components/ui/Tabs'
import { useAuth } from '../../context/AuthContext'
import { canUseCompanySetup } from '../../lib/access'
import { api, getApiErrorMessage } from '../../lib/api'
import type { Role } from '../../types/api'

type SectionId = 'departments' | 'designations' | 'shifts' | 'leave' | 'roles'

const SECTIONS: Array<{ id: SectionId; label: string; hint: string; icon: LucideIcon; endpoint: string; queryKey: string }> = [
  { id: 'departments', label: 'Departments', hint: 'Teams people belong to', icon: Building2, endpoint: '/departments', queryKey: 'departments' },
  { id: 'designations', label: 'Designations', hint: 'Job titles', icon: Briefcase, endpoint: '/designations', queryKey: 'designations' },
  { id: 'shifts', label: 'Shifts & timings', hint: 'Working hours', icon: Clock, endpoint: '/shifts', queryKey: 'shifts' },
  { id: 'leave', label: 'Leave policy', hint: 'Leave types & allowance', icon: CalendarRange, endpoint: '/leave-types', queryKey: 'leave-types' },
  { id: 'roles', label: 'Roles & access', hint: 'Who can do what', icon: ShieldCheck, endpoint: '/roles', queryKey: 'roles' },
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
        active ? 'bg-primary/10 text-primary' : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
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

/** Roles live on their own page (permission editor); this is the at-a-glance summary. */
const RolesSection = () => {
  const { data: roles, isLoading, error } = useQuery({
    queryKey: ['roles'],
    queryFn: async () => (await api.get<Role[]>('/roles')).data,
  })

  return (
    <Card className="p-0">
      <div className="flex flex-col gap-3 border-b border-border-base px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-primary/10 text-primary">
            <ShieldCheck size={20} />
          </span>
          <div>
            <h2 className="text-base font-bold text-on-surface">Roles & access</h2>
            <p className="text-sm text-on-surface-variant">Each role decides what its people can see and do.</p>
          </div>
        </div>
        <Link
          to="/roles"
          className="flex shrink-0 items-center justify-center gap-1.5 rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
        >
          Manage roles & permissions
          <ArrowRight size={16} />
        </Link>
      </div>
      {isLoading ? (
        <SkeletonRegion label="Loading roles" className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="space-y-2 rounded-control border border-border-base p-4">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-3/4" />
            </div>
          ))}
        </SkeletonRegion>
      ) : error || !roles ? (
        <div className="p-5">
          <ErrorState message={getApiErrorMessage(error, 'Could not load roles.')} />
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2">
          {roles.map((role) => (
            <li key={role.id} className="rounded-control border border-border-base p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="font-semibold text-on-surface">{role.name}</p>
                <span
                  className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    role.isActive ? 'bg-success/10 text-success-text' : 'bg-on-surface-variant/10 text-on-surface-variant'
                  }`}
                >
                  {role.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
              <p className="mt-1 line-clamp-2 text-sm text-on-surface-variant">{role.description || 'No description.'}</p>
              <p className="mt-2 text-xs font-semibold text-on-surface-variant">
                {role.name === 'Super Admin' ? 'All permissions' : `${role.rolePermissions.length} permissions`}
              </p>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

const CompanySetupContent = () => {
  const [params, setParams] = useSearchParams()
  const requested = params.get('section') as SectionId | null
  const section: SectionId = SECTIONS.some((item) => item.id === requested) ? requested! : 'departments'
  const select = (id: SectionId) => setParams({ section: id }, { replace: true })

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Company Setup"
        subtitle="Set up the building blocks the rest of the app uses — departments, job titles, working hours, leave policy and roles."
      />

      {/* Phones: tabs. Desktop: a section list beside the content. */}
      <Tabs className="lg:hidden" tabs={SECTIONS.map((item) => ({ id: item.id, label: item.label }))} value={section} onChange={select} />

      <div className="grid grid-cols-1 items-start gap-gutter lg:grid-cols-[16rem_1fr]">
        <Card className="hidden p-2 lg:sticky lg:top-0 lg:block">
          <nav className="flex flex-col gap-0.5" aria-label="Company setup sections">
            {SECTIONS.map((item) => (
              <SectionNavItem key={item.id} section={item} active={section === item.id} onSelect={() => select(item.id)} />
            ))}
          </nav>
        </Card>

        <div className="min-w-0">
          {section === 'departments' && <SetupSection config={departmentsConfig} />}
          {section === 'designations' && <SetupSection config={designationsConfig} />}
          {section === 'shifts' && <SetupSection config={shiftsConfig} />}
          {section === 'leave' && <SetupSection config={leaveTypesConfig} />}
          {section === 'roles' && <RolesSection />}
        </div>
      </div>
    </div>
  )
}

const CompanySetupPage = () => {
  const { profile } = useAuth()
  return (
    <RequireAccess allowed={canUseCompanySetup(profile)}>
      <CompanySetupContent />
    </RequireAccess>
  )
}

export default CompanySetupPage
