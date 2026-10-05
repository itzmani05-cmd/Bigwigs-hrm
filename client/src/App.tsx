import { Navigate, Route, Routes } from 'react-router-dom'
import AppShell from './components/layout/AppShell'
import ProtectedRoute from './components/layout/ProtectedRoute'
import AttendancePage from './pages/attendance/AttendancePage'
import TeamAttendancePage from './pages/attendance/TeamAttendancePage'
import AuditFlagsPage from './pages/auditFlags/AuditFlagsPage'
import AssetManagementPage from './pages/assets/AssetManagementPage'
import MyAssetsPage from './pages/assets/MyAssetsPage'
import HolidaysEventsPage from './pages/calendar/HolidaysEventsPage'
import CompanyChatPage from './pages/chat/CompanyChatPage'
import SuperAdminDashboardPage from './pages/dashboard/SuperAdminDashboardPage'
import EmployeeDetailPage from './pages/employees/EmployeeDetailPage'
import EmployeesPage from './pages/employees/EmployeesPage'
import NewEmployeePage from './pages/employees/NewEmployeePage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import ClientDetailPage from './pages/invoiceBilling/ClientDetailPage'
import ClientsPage from './pages/invoiceBilling/ClientsPage'
import InvoiceDetailPage from './pages/invoiceBilling/InvoiceDetailPage'
import InvoiceOverviewPage from './pages/invoiceBilling/InvoiceOverviewPage'
import InvoiceReportsPage from './pages/invoiceBilling/InvoiceReportsPage'
import InvoicesPage from './pages/invoiceBilling/InvoicesPage'
import PaymentsPage from './pages/invoiceBilling/PaymentsPage'
import LeaveRequestPage from './pages/leave/LeaveRequestPage'
import TeamApprovalsPage from './pages/leave/TeamApprovalsPage'
import { BillingRoute, AssetsRoute, ChatRoute, MyAssetsRoute } from './components/layout/ModuleRoutes'
import MyTeamPage from './pages/team/MyTeamPage'
import CompanySetupPage from './pages/companySetup/CompanySetupPage'
import LoginPage from './pages/LoginPage'
import BoardPage from './pages/projects/BoardPage'
import NewProjectPage from './pages/projects/NewProjectPage'
import ProjectDetailPage from './pages/projects/ProjectDetailPage'
import ProjectsPage from './pages/projects/ProjectsPage'
import ComponentsPage from './pages/payroll/ComponentsPage'
import PayrollEmployeesPage from './pages/payroll/PayrollEmployeesPage'
import PayrollLandingPage from './pages/payroll/PayrollLandingPage'
import PayrollReportsPage from './pages/payroll/PayrollReportsPage'
import PayrollRunsPage from './pages/payroll/PayrollRunsPage'
import SalaryStructuresPage from './pages/payroll/SalaryStructuresPage'
import StatutoryRulesPage from './pages/payroll/StatutoryRulesPage'
import TaxDeclarationsPage from './pages/payroll/TaxDeclarationsPage'
import RolesPermissionsPage from './pages/roles/RolesPermissionsPage'
import UserProfileSettingsPage from './pages/settings/UserProfileSettingsPage'
import SignupPage from './pages/SignupPage'

const App = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<SuperAdminDashboardPage />} />
        <Route path="/attendance" element={<AttendancePage />} />
        <Route path="/attendance/team" element={<TeamAttendancePage />} />
        <Route path="/employees" element={<EmployeesPage />} />
        <Route path="/employees/new" element={<NewEmployeePage />} />
        <Route path="/employees/:employeeId" element={<EmployeeDetailPage />} />
        <Route path="/leave" element={<LeaveRequestPage />} />
        <Route path="/leave/approvals" element={<TeamApprovalsPage />} />
        <Route path="/my-team" element={<MyTeamPage />} />
        <Route path="/company-setup" element={<CompanySetupPage />} />
        <Route path="/invoice-billing" element={<BillingRoute page="overview"><InvoiceOverviewPage /></BillingRoute>} />
        <Route path="/invoice-billing/clients" element={<BillingRoute page="clients"><ClientsPage /></BillingRoute>} />
        <Route path="/invoice-billing/clients/:clientId" element={<BillingRoute page="clients"><ClientDetailPage /></BillingRoute>} />
        <Route path="/invoice-billing/invoices" element={<BillingRoute page="invoices"><InvoicesPage /></BillingRoute>} />
        <Route path="/invoice-billing/invoices/:invoiceNo" element={<BillingRoute page="invoices"><InvoiceDetailPage /></BillingRoute>} />
        <Route path="/invoice-billing/payments" element={<BillingRoute page="payments"><PaymentsPage /></BillingRoute>} />
        <Route path="/invoice-billing/reports" element={<BillingRoute page="reports"><InvoiceReportsPage /></BillingRoute>} />
        <Route path="/calendar" element={<HolidaysEventsPage />} />
        <Route path="/chat" element={<ChatRoute><CompanyChatPage /></ChatRoute>} />
        <Route path="/assets" element={<AssetsRoute><AssetManagementPage /></AssetsRoute>} />
        <Route path="/my-assets" element={<MyAssetsRoute><MyAssetsPage /></MyAssetsRoute>} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/new" element={<NewProjectPage />} />
        <Route path="/projects/:projectId" element={<ProjectDetailPage />} />
        <Route path="/projects/:projectId/boards/:boardId" element={<BoardPage />} />
        <Route path="/payroll" element={<PayrollLandingPage />} />
        <Route path="/payroll/runs" element={<PayrollRunsPage />} />
        <Route path="/payroll/employees" element={<PayrollEmployeesPage />} />
        <Route path="/payroll/salary-structures" element={<SalaryStructuresPage />} />
        <Route path="/payroll/components" element={<ComponentsPage />} />
        <Route path="/payroll/statutory-rules" element={<StatutoryRulesPage />} />
        <Route path="/payroll/tax-declarations" element={<TaxDeclarationsPage />} />
        <Route path="/payroll/reports" element={<PayrollReportsPage />} />
        <Route path="/settings" element={<UserProfileSettingsPage />} />
        <Route path="/roles" element={<RolesPermissionsPage />} />
        <Route path="/audit-flags" element={<AuditFlagsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default App
