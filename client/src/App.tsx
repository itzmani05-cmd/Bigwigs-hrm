import { Navigate, Route, Routes } from 'react-router-dom'
import AppShell from './components/layout/AppShell'
import ProtectedRoute from './components/layout/ProtectedRoute'
import AttendancePage from './pages/attendance/AttendancePage'
import TeamAttendancePage from './pages/attendance/TeamAttendancePage'
import AuditFlagsPage from './pages/auditFlags/AuditFlagsPage'
import HolidaysEventsPage from './pages/calendar/HolidaysEventsPage'
import SuperAdminDashboardPage from './pages/dashboard/SuperAdminDashboardPage'
import EmployeeDetailPage from './pages/employees/EmployeeDetailPage'
import EmployeesPage from './pages/employees/EmployeesPage'
import NewEmployeePage from './pages/employees/NewEmployeePage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import LeaveRequestPage from './pages/leave/LeaveRequestPage'
import LoginPage from './pages/LoginPage'
import BoardPage from './pages/projects/BoardPage'
import NewProjectPage from './pages/projects/NewProjectPage'
import ProjectDetailPage from './pages/projects/ProjectDetailPage'
import ProjectsPage from './pages/projects/ProjectsPage'
import RolesPermissionsPage from './pages/roles/RolesPermissionsPage'
import UserProfileSettingsPage from './pages/settings/UserProfileSettingsPage'
import SignupPage from './pages/SignupPage'

const withShell = (element: React.ReactNode) => (
  <ProtectedRoute>
    <AppShell>{element}</AppShell>
  </ProtectedRoute>
)

const App = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      <Route path="/dashboard" element={withShell(<SuperAdminDashboardPage />)} />
      <Route path="/attendance" element={withShell(<AttendancePage />)} />
      <Route path="/attendance/team" element={withShell(<TeamAttendancePage />)} />
      <Route path="/employees" element={withShell(<EmployeesPage />)} />
      <Route path="/employees/new" element={withShell(<NewEmployeePage />)} />
      <Route path="/employees/:employeeId" element={withShell(<EmployeeDetailPage />)} />
      <Route path="/leave" element={withShell(<LeaveRequestPage />)} />
      <Route path="/calendar" element={withShell(<HolidaysEventsPage />)} />
      <Route path="/projects" element={withShell(<ProjectsPage />)} />
      <Route path="/projects/new" element={withShell(<NewProjectPage />)} />
      <Route path="/projects/:projectId" element={withShell(<ProjectDetailPage />)} />
      <Route path="/projects/:projectId/boards/:boardId" element={withShell(<BoardPage />)} />
      <Route path="/settings" element={withShell(<UserProfileSettingsPage />)} />
      <Route path="/roles" element={withShell(<RolesPermissionsPage />)} />
      <Route path="/audit-flags" element={withShell(<AuditFlagsPage />)} />

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default App
