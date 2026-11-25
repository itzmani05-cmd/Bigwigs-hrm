import { useAuth } from '@/shared/context/AuthContext'
import MyPayslipsPage from './MyPayslipsPage'
import PayrollOverviewPage from './PayrollOverviewPage'

/**
 * `/payroll` renders a different experience per role: holders of
 * `payroll-reports:read-all` (HR/Payroll Admin) get the org-wide admin
 * suite; everyone else who only holds the base `payroll-reports:read`
 * self-service permission (Employee and other individual-contributor roles)
 * gets their own payslips/salary/tax view instead. MyPayslipsPage guards
 * itself against callers with neither permission.
 */
const PayrollLandingPage = () => {
  const { hasPermission } = useAuth()
  return hasPermission('payroll-reports:read-all') ? <PayrollOverviewPage /> : <MyPayslipsPage />
}

export default PayrollLandingPage
