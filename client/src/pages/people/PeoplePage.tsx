import { useSearchParams } from 'react-router-dom'
import Tabs from '../../components/ui/Tabs'
import { useAuth } from '../../context/AuthContext'
import EmployeesPage from '../employees/EmployeesPage'
import TeamsPage from '../teams/TeamsPage'

type TabId = 'employees' | 'teams'

/** People and Teams as one page: the tab is kept in the URL (?tab=teams) so it can be linked to. */
const PeoplePage = () => {
  const { hasPermission } = useAuth()
  const [params, setParams] = useSearchParams()

  const tabs = [
    { id: 'employees' as const, label: 'People', show: hasPermission('employees:read') },
    { id: 'teams' as const, label: 'Teams', show: hasPermission('teams:read') },
  ].filter((tab) => tab.show)

  const requested = params.get('tab')
  const tab: TabId = tabs.some((item) => item.id === requested) ? (requested as TabId) : (tabs[0]?.id ?? 'employees')

  return (
    <div className="flex flex-col gap-6">
      {tabs.length > 1 && (
        <Tabs tabs={tabs} value={tab} onChange={(id) => setParams(id === 'employees' ? {} : { tab: id }, { replace: true })} />
      )}
      {tab === 'employees' ? <EmployeesPage /> : <TeamsPage />}
    </div>
  )
}

export default PeoplePage
