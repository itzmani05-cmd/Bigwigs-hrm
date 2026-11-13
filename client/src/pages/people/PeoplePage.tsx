import { useQuery } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'
import { PageTabsContext } from '../../components/ui/PageHeader'
import Tabs from '../../components/ui/Tabs'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../lib/api'
import { fetchTeams, TEAMS_QUERY_KEY } from '../../lib/teamsApi'
import type { Employee, PaginatedResult } from '../../types/api'
import EmployeesPage from '../employees/EmployeesPage'
import TeamsPage from '../teams/TeamsPage'

type TabId = 'employees' | 'teams'

/** People and Teams as one page: the tab is kept in the URL (?tab=teams) so it can be linked to. */
const PeoplePage = () => {
  const { hasPermission } = useAuth()
  const [params, setParams] = useSearchParams()

  const canReadEmployees = hasPermission('employees:read')
  const canReadTeams = hasPermission('teams:read')
  // Team managers see every team; everyone else sees the teams they belong to.
  const teamsScope = hasPermission('teams:create') || hasPermission('teams:update') ? 'all' : 'mine'

  // Total counts for the tab labels (limit 1: only the total is needed).
  const { data: employeeCount } = useQuery({
    queryKey: ['employees', 'tab-count'],
    enabled: canReadEmployees,
    queryFn: async () => (await api.get<PaginatedResult<Employee>>('/employees', { params: { limit: 1 } })).data.total,
  })
  const { data: teamCount } = useQuery({
    queryKey: [...TEAMS_QUERY_KEY, 'tab-count', teamsScope],
    enabled: canReadTeams,
    queryFn: async () => (await fetchTeams(teamsScope)).length,
  })

  const tabs = [
    { id: 'employees' as const, label: 'People', show: canReadEmployees, count: employeeCount },
    { id: 'teams' as const, label: 'Teams', show: canReadTeams, count: teamCount },
  ].filter((tab) => tab.show)

  const requested = params.get('tab')
  const tab: TabId = tabs.some((item) => item.id === requested) ? (requested as TabId) : (tabs[0]?.id ?? 'employees')

  const tabBar =
    tabs.length > 1 ? (
      <Tabs tabs={tabs} value={tab} onChange={(id) => setParams(id === 'employees' ? {} : { tab: id }, { replace: true })} />
    ) : null

  // The tabs render inside the page's own header (under the title), like the project page.
  return <PageTabsContext.Provider value={tabBar}>{tab === 'employees' ? <EmployeesPage /> : <TeamsPage />}</PageTabsContext.Provider>
}

export default PeoplePage
