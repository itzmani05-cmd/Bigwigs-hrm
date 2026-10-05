import { useQuery } from '@tanstack/react-query'
import { api } from './api'

export type MemberStatus = 'PRESENT' | 'LATE' | 'ON_LEAVE' | 'ABSENT' | 'NOT_CHECKED_IN' | 'OFF'
export type WeekCell = 'P' | 'L' | 'A' | 'LV' | 'H' | '-'
export type ProjectHealth = 'ON_TRACK' | 'AT_RISK' | 'DELAYED' | 'COMPLETED'

export interface IdName {
  id: string
  name: string
}

export interface TeamMember {
  id: string
  name: string
  employeeCode: string
  designation: string | null
  department: IdName | null
  email: string
  phone: string | null
  profilePhotoUrl: string | null
  status: MemberStatus
  checkInAt: string | null
  inSession: boolean
  week: WeekCell[]
  hoursThisWeek: number
  attendanceRate: number | null
  punctualityRate: number | null
  projects: IdName[]
  relation: { teams: string[]; projects: string[]; directReport: boolean }
  nextLeave: { startDate: string; endDate: string; type: string; status: 'APPROVED' | 'PENDING' } | null
}

export interface TeamSummary {
  total: number
  working: number
  late: number
  onLeave: number
  absent: number
  notCheckedIn: number
  off: number
  averageAttendanceRate: number | null
  averagePunctualityRate: number | null
  hoursThisWeek: number
}

export interface AttendanceTrendWeek {
  weekStart: string
  label: string
  expectedDays: number
  attendedDays: number
  rate: number | null
}

export interface TeamLeave {
  id: string
  employeeId: string
  employeeName: string
  type: string
  startDate: string
  endDate: string
  days: number
  isHalfDay: boolean
  status: 'APPROVED' | 'PENDING'
}

export interface TeamOverview {
  generatedAt: string
  today: string
  weekDays: string[]
  members: TeamMember[]
  summary: TeamSummary
  trend: AttendanceTrendWeek[]
  upcomingLeave: TeamLeave[]
}

export interface PortfolioProject {
  id: string
  name: string
  projectCode: string
  client: string | null
  status: 'PLANNING' | 'ACTIVE' | 'ON_HOLD' | 'COMPLETED'
  priority: string
  startDate: string | null
  endDate: string | null
  health: ProjectHealth
  healthReason: string
  progress: number | null
  timeElapsed: number | null
  members: IdName[]
  targets: { total: number; open: number; atRisk: number; overdue: number }
}

export interface ProjectMilestone {
  id: string
  title: string
  project: IdName
  dueDate: string
  status: 'IN_PROGRESS' | 'AT_RISK'
  progress: number
  currentValue: number
  targetValue: number
  unit: string | null
}

export interface MyProjects {
  today: string
  projects: PortfolioProject[]
  milestones: ProjectMilestone[]
  summary: {
    activeProjects: number
    needAttention: number
    openTargets: number
    targetsDueThisWeek: number
    overdueTargets: number
  }
}

const REFRESH_MS = 60_000

export const fetchTeamOverview = () => api.get<TeamOverview>('/my-team').then((res) => res.data)

export const fetchMyProjects = () => api.get<MyProjects>('/my-team/projects').then((res) => res.data)

export const useTeamOverview = () =>
  useQuery({ queryKey: ['my-team', 'overview'], queryFn: fetchTeamOverview, refetchInterval: REFRESH_MS })

export const useMyProjects = () =>
  useQuery({ queryKey: ['my-team', 'projects'], queryFn: fetchMyProjects, refetchInterval: REFRESH_MS })
