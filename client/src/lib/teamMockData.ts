// Static sample data for the Project Manager / Team Leader screens (role
// dashboards and My Team). The backend has no "my team" roll-up yet — team
// status, workload, targets and performance are aggregated client-side from
// this placeholder data until those endpoints land.

export type TeamMemberStatus = 'PRESENT' | 'LATE' | 'ON_LEAVE' | 'ABSENT' | 'NOT_CHECKED_IN'

export interface MockTeamMember {
  id: string
  name: string
  employeeCode: string
  designation: string
  email: string
  phone: string
  status: TeamMemberStatus
  checkIn: string | null
  project: string
  tasksDone: number
  tasksTotal: number
  hoursThisWeek: number
  /** Share of planned work delivered on time over the last 30 days. */
  productivity: number
  skills: string[]
  /** Mon–Fri of the current week. */
  week: Array<'P' | 'L' | 'A' | 'LV' | '-'>
}

export const mockTeamMembers: MockTeamMember[] = [
  { id: 'tm-1', name: 'Arjun Mehta', employeeCode: 'BW-1021', designation: 'Senior Frontend Engineer', email: 'arjun.mehta@bigwigs.in', phone: '+91 98450 11234', status: 'PRESENT', checkIn: '09:02', project: 'Client Portal Revamp', tasksDone: 14, tasksTotal: 18, hoursThisWeek: 38.5, productivity: 92, skills: ['React', 'TypeScript', 'Design Systems'], week: ['P', 'P', 'P', 'P', '-'] },
  { id: 'tm-2', name: 'Priya Raman', employeeCode: 'BW-1034', designation: 'Backend Engineer', email: 'priya.raman@bigwigs.in', phone: '+91 98840 22871', status: 'LATE', checkIn: '10:18', project: 'Payments Gateway', tasksDone: 9, tasksTotal: 15, hoursThisWeek: 33, productivity: 78, skills: ['NestJS', 'PostgreSQL', 'Redis'], week: ['P', 'L', 'P', 'L', '-'] },
  { id: 'tm-3', name: 'Karthik Subramanian', employeeCode: 'BW-1042', designation: 'QA Engineer', email: 'karthik.s@bigwigs.in', phone: '+91 99620 45120', status: 'ON_LEAVE', checkIn: null, project: 'Client Portal Revamp', tasksDone: 11, tasksTotal: 12, hoursThisWeek: 24, productivity: 88, skills: ['Playwright', 'API Testing'], week: ['P', 'P', 'LV', 'LV', '-'] },
  { id: 'tm-4', name: 'Sneha Iyer', employeeCode: 'BW-1047', designation: 'UI/UX Designer', email: 'sneha.iyer@bigwigs.in', phone: '+91 97910 33456', status: 'PRESENT', checkIn: '08:55', project: 'Mobile App v2', tasksDone: 17, tasksTotal: 19, hoursThisWeek: 40, productivity: 95, skills: ['Figma', 'Prototyping', 'User Research'], week: ['P', 'P', 'P', 'P', '-'] },
  { id: 'tm-5', name: 'Rahul Verma', employeeCode: 'BW-1053', designation: 'Full Stack Engineer', email: 'rahul.verma@bigwigs.in', phone: '+91 98765 43021', status: 'NOT_CHECKED_IN', checkIn: null, project: 'Payments Gateway', tasksDone: 6, tasksTotal: 13, hoursThisWeek: 29.5, productivity: 64, skills: ['Node.js', 'React', 'AWS'], week: ['P', 'A', 'P', 'L', '-'] },
  { id: 'tm-6', name: 'Divya Krishnan', employeeCode: 'BW-1058', designation: 'Mobile Engineer', email: 'divya.k@bigwigs.in', phone: '+91 96000 78123', status: 'PRESENT', checkIn: '09:10', project: 'Mobile App v2', tasksDone: 12, tasksTotal: 16, hoursThisWeek: 36, productivity: 84, skills: ['React Native', 'Kotlin'], week: ['P', 'P', 'P', 'P', '-'] },
  { id: 'tm-7', name: 'Vikram Nair', employeeCode: 'BW-1061', designation: 'DevOps Engineer', email: 'vikram.nair@bigwigs.in', phone: '+91 98450 90012', status: 'ABSENT', checkIn: null, project: 'Infra Migration', tasksDone: 5, tasksTotal: 10, hoursThisWeek: 22, productivity: 70, skills: ['Kubernetes', 'Terraform', 'CI/CD'], week: ['P', 'P', 'A', 'A', '-'] },
  { id: 'tm-8', name: 'Ananya Das', employeeCode: 'BW-1066', designation: 'Junior Frontend Engineer', email: 'ananya.das@bigwigs.in', phone: '+91 99001 56789', status: 'PRESENT', checkIn: '09:25', project: 'Client Portal Revamp', tasksDone: 8, tasksTotal: 11, hoursThisWeek: 35, productivity: 81, skills: ['React', 'Tailwind CSS'], week: ['P', 'P', 'L', 'P', '-'] },
]

export type ProjectHealth = 'ON_TRACK' | 'AT_RISK' | 'DELAYED' | 'COMPLETED'

export interface MockProject {
  id: string
  name: string
  client: string
  health: ProjectHealth
  progress: number
  dueDate: string
  members: string[]
  openTasks: number
  budgetUsed: number
}

export const mockProjects: MockProject[] = [
  { id: 'pr-1', name: 'Client Portal Revamp', client: 'Northwind Retail', health: 'ON_TRACK', progress: 72, dueDate: '2026-10-24', members: ['Arjun Mehta', 'Karthik Subramanian', 'Ananya Das'], openTasks: 18, budgetUsed: 64 },
  { id: 'pr-2', name: 'Payments Gateway', client: 'Finexa Capital', health: 'AT_RISK', progress: 48, dueDate: '2026-10-10', members: ['Priya Raman', 'Rahul Verma'], openTasks: 23, budgetUsed: 71 },
  { id: 'pr-3', name: 'Mobile App v2', client: 'Zenith Health', health: 'ON_TRACK', progress: 58, dueDate: '2026-11-18', members: ['Sneha Iyer', 'Divya Krishnan'], openTasks: 14, budgetUsed: 49 },
  { id: 'pr-4', name: 'Infra Migration', client: 'Internal', health: 'DELAYED', progress: 35, dueDate: '2026-09-30', members: ['Vikram Nair'], openTasks: 9, budgetUsed: 82 },
  { id: 'pr-5', name: 'Analytics Dashboard', client: 'Orbit Logistics', health: 'COMPLETED', progress: 100, dueDate: '2026-09-12', members: ['Arjun Mehta', 'Sneha Iyer'], openTasks: 0, budgetUsed: 93 },
]

export interface MockMilestone {
  id: string
  title: string
  project: string
  dueDate: string
  owner: string
}

export const mockMilestones: MockMilestone[] = [
  { id: 'ms-1', title: 'Infra cut-over to new cluster', project: 'Infra Migration', dueDate: '2026-09-30', owner: 'Vikram Nair' },
  { id: 'ms-2', title: 'Payment reconciliation UAT', project: 'Payments Gateway', dueDate: '2026-10-03', owner: 'Priya Raman' },
  { id: 'ms-3', title: 'Beta release to 50 users', project: 'Mobile App v2', dueDate: '2026-10-08', owner: 'Divya Krishnan' },
  { id: 'ms-4', title: 'Customer dashboard sign-off', project: 'Client Portal Revamp', dueDate: '2026-10-15', owner: 'Arjun Mehta' },
]

export type TaskPriority = 'HIGH' | 'MEDIUM' | 'LOW'
export type TaskState = 'TODO' | 'IN_PROGRESS' | 'IN_REVIEW' | 'DONE' | 'BLOCKED'

export interface MockTeamTask {
  id: string
  title: string
  project: string
  assignee: string
  priority: TaskPriority
  state: TaskState
  due: string
}

export const mockTeamTasks: MockTeamTask[] = [
  { id: 'tk-1', title: 'Fix settlement rounding on refunds', project: 'Payments Gateway', assignee: 'Priya Raman', priority: 'HIGH', state: 'IN_PROGRESS', due: '2026-09-27' },
  { id: 'tk-2', title: 'Invoice list — empty & error states', project: 'Client Portal Revamp', assignee: 'Ananya Das', priority: 'MEDIUM', state: 'IN_REVIEW', due: '2026-09-27' },
  { id: 'tk-3', title: 'Onboarding flow high-fidelity screens', project: 'Mobile App v2', assignee: 'Sneha Iyer', priority: 'HIGH', state: 'DONE', due: '2026-09-27' },
  { id: 'tk-4', title: 'Terraform state migration', project: 'Infra Migration', assignee: 'Vikram Nair', priority: 'HIGH', state: 'BLOCKED', due: '2026-09-26' },
  { id: 'tk-5', title: 'Webhook retry with backoff', project: 'Payments Gateway', assignee: 'Rahul Verma', priority: 'HIGH', state: 'TODO', due: '2026-09-28' },
  { id: 'tk-6', title: 'Push notification deep links', project: 'Mobile App v2', assignee: 'Divya Krishnan', priority: 'MEDIUM', state: 'IN_PROGRESS', due: '2026-09-29' },
  { id: 'tk-7', title: 'Role-based menu for customer admins', project: 'Client Portal Revamp', assignee: 'Arjun Mehta', priority: 'MEDIUM', state: 'DONE', due: '2026-09-27' },
  { id: 'tk-8', title: 'Regression suite for checkout', project: 'Client Portal Revamp', assignee: 'Karthik Subramanian', priority: 'LOW', state: 'TODO', due: '2026-09-30' },
]

export interface MockBlocker {
  id: string
  title: string
  raisedBy: string
  since: string
  detail: string
}

export const mockBlockers: MockBlocker[] = [
  { id: 'bl-1', title: 'Waiting on cloud account access', raisedBy: 'Vikram Nair', since: '2 days', detail: 'IAM role for the new cluster not yet approved by IT.' },
  { id: 'bl-2', title: 'Sandbox API keys expired', raisedBy: 'Priya Raman', since: '5 hours', detail: 'Finexa sandbox credentials need renewal before UAT.' },
]

/** Weekly team velocity: tasks completed vs planned, last 6 weeks. */
export const mockVelocity = [
  { week: 'W34', planned: 38, completed: 34 },
  { week: 'W35', planned: 40, completed: 37 },
  { week: 'W36', planned: 42, completed: 35 },
  { week: 'W37', planned: 40, completed: 39 },
  { week: 'W38', planned: 44, completed: 40 },
  { week: 'W39', planned: 45, completed: 31 },
]
