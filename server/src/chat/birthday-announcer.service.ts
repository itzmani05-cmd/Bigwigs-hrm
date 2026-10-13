import {
  Injectable,
  Logger,
  OnApplicationBootstrap,
  OnModuleDestroy,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ChatService } from './chat.service';

const HOUR_MS = 60 * 60 * 1000;
const INITIAL_DELAY_MS = 90_000;
const TIME_ZONE = 'Asia/Kolkata';

/** Month/day of a date as seen on the company calendar. */
const monthDay = (date: Date, timeZone?: string) => {
  const parts = new Intl.DateTimeFormat('en-US', {
    month: 'numeric',
    day: 'numeric',
    timeZone,
  }).formatToParts(date);
  const pick = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value);
  return { month: pick('month'), day: pick('day') };
};

const isLeapYear = (year: number) =>
  (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

/**
 * Posts "Today is X's birthday" in the company chat. Checks hourly so a
 * restart or a missed run never skips a day; a message is only posted once
 * per person per day.
 */
@Injectable()
export class BirthdayAnnouncerService
  implements OnApplicationBootstrap, OnModuleDestroy
{
  private readonly logger = new Logger(BirthdayAnnouncerService.name);
  private kickoff?: NodeJS.Timeout;
  private interval?: NodeJS.Timeout;

  constructor(
    private readonly prisma: PrismaService,
    private readonly chat: ChatService,
  ) {}

  onApplicationBootstrap() {
    if (process.env.NODE_ENV === 'test') return;
    const run = () => {
      void this.announceToday().catch((error: unknown) =>
        this.logger.error(`Birthday announcement failed: ${String(error)}`),
      );
    };
    this.kickoff = setTimeout(run, INITIAL_DELAY_MS);
    this.interval = setInterval(run, HOUR_MS);
    this.kickoff.unref();
    this.interval.unref();
  }

  onModuleDestroy() {
    if (this.kickoff) clearTimeout(this.kickoff);
    if (this.interval) clearInterval(this.interval);
  }

  /** Returns how many birthday messages were posted. */
  async announceToday(now = new Date()): Promise<number> {
    const today = monthDay(now, TIME_ZONE);
    const year = Number(
      new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        timeZone: TIME_ZONE,
      }).format(now),
    );
    // Feb 29 birthdays are celebrated on Feb 28 in non-leap years.
    const leapDayToday =
      today.month === 2 && today.day === 28 && !isLeapYear(year);

    const people = await this.prisma.employeePersonalInfo.findMany({
      where: {
        dateOfBirth: { not: null },
        employee: { employmentStatus: { in: ['ACTIVE', 'ON_LEAVE'] } },
      },
      select: {
        dateOfBirth: true,
        employee: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            displayName: true,
          },
        },
      },
    });

    let posted = 0;
    for (const person of people) {
      const born = monthDay(person.dateOfBirth!, 'UTC');
      const matches =
        (born.month === today.month && born.day === today.day) ||
        (leapDayToday && born.month === 2 && born.day === 29);
      if (!matches) continue;

      const { employee } = person;
      const name =
        employee.displayName ??
        [employee.firstName, employee.lastName].filter(Boolean).join(' ');
      const body = `🎂 Today is ${name}'s birthday! Join us in wishing ${employee.firstName} a wonderful year ahead.`;
      if (await this.chat.announce(body, startOfDay(now))) posted += 1;
    }
    return posted;
  }
}

/** Midnight at the start of the company-calendar day containing `now`. */
function startOfDay(now: Date) {
  const offsetMs = 5.5 * HOUR_MS; // Asia/Kolkata has no DST
  const local = new Date(now.getTime() + offsetMs);
  local.setUTCHours(0, 0, 0, 0);
  return new Date(local.getTime() - offsetMs);
}
