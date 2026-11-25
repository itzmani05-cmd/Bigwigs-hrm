import { todayKeyInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import { useQuery } from '@tanstack/react-query'
import { CalendarDays } from 'lucide-react'
import EntryRow from '@/features/calendar/components/EntryRow'
import ListCard from '@/features/calendar/components/ListCard'
import { useAuth } from '@/shared/context/AuthContext'
import { api } from '@/shared/api/client'
import { holidayTypeBadgeClass } from '@/features/calendar/utils/holidayType'
import type { Holiday } from '@/shared/types/api'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { ListSkeleton } from '@/shared/components/ui/Skeleton'

const UpcomingHolidaysCard = () => {
  const { hasPermission } = useAuth()
  const canHolidays = hasPermission('holidays:read')

  const holidays = useQuery({
    queryKey: ['holidays'],
    queryFn: async () => (await api.get<Holiday[]>('/holidays')).data,
    enabled: canHolidays,
  })

  if (!canHolidays) return null

  const now = new Date()
  const today = todayKeyInCompanyZone()
  const upcomingHolidays = (holidays.data ?? [])
    .filter((holiday) => holiday.holidayDate.slice(0, 10) >= today)
    .slice(0, 5)

  return (
    <ListCard
      icon={CalendarDays}
      iconClass="bg-info/10 text-info-text"
      title="Upcoming Holidays"
      subtitle="Next holidays for your organization."
      footerCount={upcomingHolidays.length}
      footerNoun="holidays"
      viewAllHref="/calendar"
    >
      {holidays.isLoading ? (
        <ListSkeleton rows={3} variant="boxed" trailing label="Loading holidays" />
      ) : holidays.error ? (
        <ErrorState message="Could not load holidays." />
      ) : upcomingHolidays.length === 0 ? (
        <EmptyState message="No upcoming holidays." hint="Holidays added under Holidays & Events show up here." />
      ) : (
        upcomingHolidays.map((holiday) => {
          const holidayDate = new Date(holiday.holidayDate)
          const daysLeft = Math.max(0, Math.ceil((holidayDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)))
          return (
            <EntryRow
              key={holiday.id}
              date={holidayDate}
              accent="primary"
              title={holiday.name}
              badgeLabel={holiday.holidayType}
              badgeClass={holidayTypeBadgeClass(holiday.holidayType)}
              trailing={
                <span className="shrink-0 whitespace-nowrap rounded-control bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                  {daysLeft} days left
                </span>
              }
            />
          )
        })
      )}
    </ListCard>
  )
}

export default UpcomingHolidaysCard
