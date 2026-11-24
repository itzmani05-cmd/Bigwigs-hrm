import { Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AppShell from './components/layout/AppShell'
import ProtectedRoute from './components/layout/ProtectedRoute'
import SplashScreen from './components/layout/SplashScreen'
import { useDocumentTitle } from './hooks/useDocumentTitle'
import { lazyPage } from './lib/lazyPage'
import { BillingRoute, AssetsRoute, ChatRoute, ExitRoute, ExitTasksRoute, MyAssetsRoute, OffboardingRoute, PoliciesRoute, PayrollLayout, SettingsRoute } from './components/layout/ModuleRoutes'

// Each page is its own chunk, downloaded the first time it's opened. AppShell
// shows a skeleton while a page chunk loads (see its Suspense boundary).
const AccountSetupPage = lazyPage(() => import('./pages/setup/AccountSetupPage'))
const AttendancePage = lazyPage(() => import('./pages/attendance/AttendancePage'))
const ShiftPlannerPage = lazyPage(() => import('./pages/attendance/ShiftPlannerPage'))
const TeamAttendancePage = lazyPage(() => import('./pages/attendance/TeamAttendancePage'))
const AuditFlagsPage = lazyPage(() => import('./pages/auditFlags/AuditFlagsPage'))
const AssetManagementPage = lazyPage(() => import('./pages/assets/AssetManagementPage'))
const MyAssetsPage = lazyPage(() => import('./pages/assets/MyAssetsPage'))
const HolidaysEventsPage = lazyPage(() => import('./pages/calendar/HolidaysEventsPage'))
const MyOnboardingPage = lazyPage(() => import('./pages/onboarding/MyOnboardingPage'))
const ExitTasksPage = lazyPage(() => import('./pages/exit/ExitTasksPage'))
const OffboardingPage = lazyPage(() => import('./pages/exit/OffboardingPage'))
const CompanyChatPage = lazyPage(() => import('./pages/chat/CompanyChatPage'))
const PoliciesPage = lazyPage(() => import('./pages/policies/PoliciesPage'))
const SuperAdminDashboardPage = lazyPage(() => import('./pages/dashboard/SuperAdminDashboardPage'))
const EmployeeDetailPage = lazyPage(() => import('./pages/employees/EmployeeDetailPage'))
const PeoplePage = lazyPage(() => import('./pages/people/PeoplePage'))
const NewEmployeePage = lazyPage(() => import('./pages/employees/NewEmployeePage'))
const ForgotPasswordPage = lazyPage(() => import('./pages/ForgotPasswordPage'))
const ResetPasswordPage = lazyPage(() => import('./pages/ResetPasswordPage'))
const ClientDetailPage = lazyPage(() => import('./pages/invoiceBilling/ClientDetailPage'))
const ClientsPage = lazyPage(() => import('./pages/invoiceBilling/ClientsPage'))
const InvoiceDetailPage = lazyPage(() => import('./pages/invoiceBilling/InvoiceDetailPage'))
const InvoiceOverviewPage = lazyPage(() => import('./pages/invoiceBilling/InvoiceOverviewPage'))
const InvoiceReportsPage = lazyPage(() => import('./pages/invoiceBilling/InvoiceReportsPage'))
const InvoicesPage = lazyPage(() => import('./pages/invoiceBilling/InvoicesPage'))
const PaymentsPage = lazyPage(() => import('./pages/invoiceBilling/PaymentsPage'))
const LeaveRequestPage = lazyPage(() => import('./pages/leave/LeaveRequestPage'))
const TeamApprovalsPage = lazyPage(() => import('./pages/leave/TeamApprovalsPage'))
const MyTeamPage = lazyPage(() => import('./pages/team/MyTeamPage'))
const NotificationsPage = lazyPage(() => import('./pages/notifications/NotificationsPage'))
const NotFoundPage = lazyPage(() => import('./pages/NotFoundPage'))
const CompanySetupPage = lazyPage(() => import('./pages/companySetup/CompanySetupPage'))
const LoginPage = lazyPage(() => import('./pages/LoginPage'))
const SignupPage = lazyPage(() => import('./pages/SignupPage'))
const NewProjectPage =lazyPage(() => import('./pages/projects/NewProjectPage'))
const ProjectDetailPage = lazyPage(() => import('./pages/projects/ProjectDetailPage'))
const ProjectsPage = lazyPage(() => import('./pages/projects/ProjectsPage'))
const ComponentsPage = lazyPage(() => import('./pages/payroll/ComponentsPage'))
const PayrollEmployeesPage = lazyPage(() => import('./pages/payroll/PayrollEmployeesPage'))
const PayrollLandingPage = lazyPage(() => import('./pages/payroll/PayrollLandingPage'))
const PayrollReportsPage = lazyPage(() => import('./pages/payroll/PayrollReportsPage'))
const PayrollRunsPage = lazyPage(() => import('./pages/payroll/PayrollRunsPage'))
const PayrollRunDetailPage = lazyPage(() => import('./pages/payroll/PayrollRunDetailPage'))
const SalaryStructuresPage = lazyPage(() => import('./pages/payroll/SalaryStructuresPage'))
const StatutoryRulesPage = lazyPage(() => import('./pages/payroll/StatutoryRulesPage'))
const UserProfileSettingsPage = lazyPage(() => import('./pages/settings/UserProfileSettingsPage'))
const SpreadsheetPage = lazyPage(() => import('./pages/spreadsheet/SpreadsheetPage'))
const SignupRequestsPage = lazyPage(() => import('./pages/signupRequests/SignupRequestsPage'))
const LegalPage = lazyPage(() => import('./pages/LegalPage'))

const App = () => {
  useDocumentTitle()
  return (
    <Suspense fallback={<SplashScreen />}>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/terms"element={<LegalPage />} />
        <Route path="/privacy" element={<LegalPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/setup" element={<ProtectedRoute><AccountSetupPage /></ProtectedRoute>} />
        <Route
          element={
            <ProtectedRoute>
              <AppShell />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<SuperAdminDashboardPage />} />
          <Route path="/attendance" element={<AttendancePage />} />
          <Route path="/attendance/reports" element={<Navigate to="/attendance" replace />} />
          <Route path="/attendance/team" element={<TeamAttendancePage />} />
          <Route path="/attendance/shifts" element={<ShiftPlannerPage />} />
          <Route path="/employees" element={<PeoplePage />} />
          <Route path="/employees/new" element={<NewEmployeePage />} />
          <Route path="/employees/:employeeId" element={<EmployeeDetailPage />} />
          <Route path="/leave" element={<LeaveRequestPage />} />
          <Route path="/leave/approvals" element={<TeamApprovalsPage />} />
          <Route path="/my-team" element={<MyTeamPage />} />
          <Route path="/teams" element={<Navigate to="/employees" replace />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/signup-requests" element={<SignupRequestsPage />} />
          <Route path="/company-setup" element={<CompanySetupPage />} />
          <Route path="/invoice-billing" element={<BillingRoute page="overview"><InvoiceOverviewPage /></BillingRoute>} />
          <Route path="/invoice-billing/clients" element={<BillingRoute page="clients"><ClientsPage /></BillingRoute>} />
          <Route path="/invoice-billing/clients/:clientId" element={<BillingRoute page="clients"><ClientDetailPage /></BillingRoute>} />
          <Route path="/invoice-billing/invoices" element={<BillingRoute page="invoices"><InvoicesPage /></BillingRoute>} />
          <Route path="/invoice-billing/invoices/:invoiceNo" element={<BillingRoute page="invoices"><InvoiceDetailPage /></BillingRoute>} />
          <Route path="/invoice-billing/payments" element={<BillingRoute page="payments"><PaymentsPage /></BillingRoute>} />
          <Route path="/invoice-billing/reports" element={<BillingRoute page="reports"><InvoiceReportsPage /></BillingRoute>} />
          <Route path="/calendar" element={<HolidaysEventsPage />} />
          <Route path="/onboarding" element={<MyOnboardingPage />} />
          <Route path="/exit" element={<ExitRoute><Navigate to="/settings?tab=resignation" replace /></ExitRoute>} />
          <Route path="/exit-tasks" element={<ExitTasksRoute><ExitTasksPage /></ExitTasksRoute>} />
          <Route path="/offboarding" element={<OffboardingRoute><OffboardingPage /></OffboardingRoute>} />
          <Route path="/policies" element={<PoliciesRoute><PoliciesPage /></PoliciesRoute>} />
          <Route path="/chat" element={<ChatRoute><CompanyChatPage /></ChatRoute>} />
          <Route path="/assets" element={<AssetsRoute><AssetManagementPage /></AssetsRoute>} />
          <Route path="/my-assets" element={<MyAssetsRoute><MyAssetsPage /></MyAssetsRoute>} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/new" element={<NewProjectPage />} />
          <Route path="/projects/:projectId" element={<ProjectDetailPage />} />
          <Route path="/payroll" element={<PayrollLayout />}>
            <Route index element={<PayrollLandingPage />} />
            <Route path="runs" element={<PayrollRunsPage />} />
            <Route path="runs/:runId" element={<PayrollRunDetailPage />} />
            <Route path="employees" element={<PayrollEmployeesPage />} />
            <Route path="salary-structures" element={<SalaryStructuresPage />} />
            <Route path="components" element={<ComponentsPage />} />
            <Route path="statutory-rules" element={<StatutoryRulesPage />} />
            <Route path="reports" element={<PayrollReportsPage />} />
          </Route>
          <Route path="/spreadsheet" element={<SpreadsheetPage />} />
          <Route path="/settings" element={<SettingsRoute><UserProfileSettingsPage /></SettingsRoute>} />
          <Route path="/roles" element={<Navigate to="/company-setup?section=roles" replace />} />
          <Route path="/audit-flags" element={<AuditFlagsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

      </Routes>
    </Suspense>
  )
}

export default App
