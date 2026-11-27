import { Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AppShell from './features/layout/components/AppShell'
import ProtectedRoute from './features/layout/components/ProtectedRoute'
import SplashScreen from './features/layout/components/SplashScreen'
import { useDocumentTitle } from './shared/hooks/useDocumentTitle'
import { lazyPage } from './shared/utils/lazyPage'
import {
  BillingRoute,
  AssetsRoute,
  ChatRoute,
  ExitRoute,
  ExitTasksRoute,
  MyAssetsRoute,
  OffboardingRoute,
  PoliciesRoute,
  PayrollLayout,
  SettingsRoute,
} from './features/layout/components/ModuleRoutes'

// Each page is its own chunk, downloaded the first time it's opened. AppShell
// shows a skeleton while a page chunk loads (see its Suspense boundary).
const AccountSetupPage = lazyPage(() => import('./features/onboarding/pages/AccountSetupPage'))
const AttendancePage = lazyPage(() => import('./features/attendance/pages/AttendancePage'))
const ShiftPlannerPage = lazyPage(() => import('./features/attendance/pages/ShiftPlannerPage'))
const TeamAttendancePage = lazyPage(() => import('./features/attendance/pages/TeamAttendancePage'))
const AuditFlagsPage = lazyPage(() => import('./features/auditFlags/pages/AuditFlagsPage'))
const AssetManagementPage = lazyPage(() => import('./features/assets/pages/AssetManagementPage'))
const MyAssetsPage = lazyPage(() => import('./features/assets/pages/MyAssetsPage'))
const HolidaysEventsPage = lazyPage(() => import('./features/calendar/pages/HolidaysEventsPage'))
const MyOnboardingPage = lazyPage(() => import('./features/onboarding/pages/MyOnboardingPage'))
const ExitTasksPage = lazyPage(() => import('./features/exit/pages/ExitTasksPage'))
const OffboardingPage = lazyPage(() => import('./features/exit/pages/OffboardingPage'))
const CompanyChatPage = lazyPage(() => import('./features/chat/pages/CompanyChatPage'))
const PoliciesPage = lazyPage(() => import('./features/policies/pages/PoliciesPage'))
const SuperAdminDashboardPage = lazyPage(() => import('./features/dashboard/pages/SuperAdminDashboardPage'))
const EmployeeDetailPage = lazyPage(() => import('./features/employees/pages/EmployeeDetailPage'))
const PeoplePage = lazyPage(() => import('./features/employees/pages/PeoplePage'))
const NewEmployeePage = lazyPage(() => import('./features/employees/pages/NewEmployeePage'))
const ForgotPasswordPage = lazyPage(() => import('./features/auth/pages/ForgotPasswordPage'))
const ResetPasswordPage = lazyPage(() => import('./features/auth/pages/ResetPasswordPage'))
const ClientDetailPage = lazyPage(() => import('./features/invoiceBilling/pages/ClientDetailPage'))
const ClientsPage = lazyPage(() => import('./features/invoiceBilling/pages/ClientsPage'))
const InvoiceDetailPage = lazyPage(() => import('./features/invoiceBilling/pages/InvoiceDetailPage'))
const InvoiceOverviewPage = lazyPage(() => import('./features/invoiceBilling/pages/InvoiceOverviewPage'))
const InvoiceReportsPage = lazyPage(() => import('./features/invoiceBilling/pages/InvoiceReportsPage'))
const InvoicesPage = lazyPage(() => import('./features/invoiceBilling/pages/InvoicesPage'))
const PaymentsPage = lazyPage(() => import('./features/invoiceBilling/pages/PaymentsPage'))
const LeaveRequestPage = lazyPage(() => import('./features/leave/pages/LeaveRequestPage'))
const TeamApprovalsPage = lazyPage(() => import('./features/leave/pages/TeamApprovalsPage'))
const MyTeamPage = lazyPage(() => import('./features/team/pages/MyTeamPage'))
const NotificationsPage = lazyPage(() => import('./features/notifications/pages/NotificationsPage'))
const NotFoundPage = lazyPage(() => import('./shared/pages/NotFoundPage'))
const CompanySetupPage = lazyPage(() => import('./features/companySetup/pages/CompanySetupPage'))
const LoginPage = lazyPage(() => import('./features/auth/pages/LoginPage'))
const SignupPage = lazyPage(() => import('./features/auth/pages/SignupPage'))
const NewProjectPage = lazyPage(() => import('./features/projects/pages/NewProjectPage'))
const ProjectDetailPage = lazyPage(() => import('./features/projects/pages/ProjectDetailPage'))
const ProjectsPage = lazyPage(() => import('./features/projects/pages/ProjectsPage'))
const ComponentsPage = lazyPage(() => import('./features/payroll/pages/ComponentsPage'))
const PayrollEmployeesPage = lazyPage(() => import('./features/payroll/pages/PayrollEmployeesPage'))
const PayrollLandingPage = lazyPage(() => import('./features/payroll/pages/PayrollLandingPage'))
const PayrollReportsPage = lazyPage(() => import('./features/payroll/pages/PayrollReportsPage'))
const PayrollRunsPage = lazyPage(() => import('./features/payroll/pages/PayrollRunsPage'))
const PayrollRunDetailPage = lazyPage(() => import('./features/payroll/pages/PayrollRunDetailPage'))
const SalaryStructuresPage = lazyPage(() => import('./features/payroll/pages/SalaryStructuresPage'))
const StatutoryRulesPage = lazyPage(() => import('./features/payroll/pages/StatutoryRulesPage'))
const UserProfileSettingsPage = lazyPage(() => import('./features/settings/pages/UserProfileSettingsPage'))
const SpreadsheetPage = lazyPage(() => import('./features/spreadsheet/pages/SpreadsheetPage'))
const SignupRequestsPage = lazyPage(() => import('./features/roles/pages/SignupRequestsPage'))
const LegalPage = lazyPage(() => import('./features/auth/pages/LegalPage'))

const App = () => {
  useDocumentTitle()
  return (
    <Suspense fallback={<SplashScreen />}>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/terms" element={<LegalPage />} />
        <Route path="/privacy" element={<LegalPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route
          path="/setup"
          element={
            <ProtectedRoute>
              <AccountSetupPage />
            </ProtectedRoute>
          }
        />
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
          <Route
            path="/invoice-billing"
            element={
              <BillingRoute page="overview">
                <InvoiceOverviewPage />
              </BillingRoute>
            }
          />
          <Route
            path="/invoice-billing/clients"
            element={
              <BillingRoute page="clients">
                <ClientsPage />
              </BillingRoute>
            }
          />
          <Route
            path="/invoice-billing/clients/:clientId"
            element={
              <BillingRoute page="clients">
                <ClientDetailPage />
              </BillingRoute>
            }
          />
          <Route
            path="/invoice-billing/invoices"
            element={
              <BillingRoute page="invoices">
                <InvoicesPage />
              </BillingRoute>
            }
          />
          <Route
            path="/invoice-billing/invoices/:invoiceNo"
            element={
              <BillingRoute page="invoices">
                <InvoiceDetailPage />
              </BillingRoute>
            }
          />
          <Route
            path="/invoice-billing/payments"
            element={
              <BillingRoute page="payments">
                <PaymentsPage />
              </BillingRoute>
            }
          />
          <Route
            path="/invoice-billing/reports"
            element={
              <BillingRoute page="reports">
                <InvoiceReportsPage />
              </BillingRoute>
            }
          />
          <Route path="/calendar" element={<HolidaysEventsPage />} />
          <Route path="/onboarding" element={<MyOnboardingPage />} />
          <Route
            path="/exit"
            element={
              <ExitRoute>
                <Navigate to="/settings?tab=resignation" replace />
              </ExitRoute>
            }
          />
          <Route
            path="/exit-tasks"
            element={
              <ExitTasksRoute>
                <ExitTasksPage />
              </ExitTasksRoute>
            }
          />
          <Route
            path="/offboarding"
            element={
              <OffboardingRoute>
                <OffboardingPage />
              </OffboardingRoute>
            }
          />
          <Route
            path="/policies"
            element={
              <PoliciesRoute>
                <PoliciesPage />
              </PoliciesRoute>
            }
          />
          <Route
            path="/chat"
            element={
              <ChatRoute>
                <CompanyChatPage />
              </ChatRoute>
            }
          />
          <Route
            path="/assets"
            element={
              <AssetsRoute>
                <AssetManagementPage />
              </AssetsRoute>
            }
          />
          <Route
            path="/my-assets"
            element={
              <MyAssetsRoute>
                <MyAssetsPage />
              </MyAssetsRoute>
            }
          />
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
          <Route
            path="/settings"
            element={
              <SettingsRoute>
                <UserProfileSettingsPage />
              </SettingsRoute>
            }
          />
          <Route path="/roles" element={<Navigate to="/company-setup?section=roles" replace />} />
          <Route path="/audit-flags" element={<AuditFlagsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default App
