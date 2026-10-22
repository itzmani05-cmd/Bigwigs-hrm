import {
  Injectable,
  Logger,
  OnApplicationBootstrap,
  OnModuleDestroy,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ChatService } from './chat.service';
import { companyDateAsUtc, HOUR_MS, startOfCompanyDay } from './company-day';

const INITIAL_DELAY_MS = 120_000;

/** Festival-specific emoji; anything else gets a generic party popper. */
const EMOJI_BY_KEYWORD: Array<[RegExp, string]> = [
  [/diwali|deepavali/i, '🪔'],
  [/holi\b/i, '🎨'],
  [/christmas/i, '🎄'],
  [/new year/i, '🎆'],
  [/eid|ramzan|ramadan|bakrid|muharram/i, '🌙'],
  [/pongal|sankranti|lohri|onam/i, '🌾'],
  [/independence|republic|gandhi/i, '🇮🇳'],
  [/dussehra|navratri|durga|ganesh|rakhi|raksha/i, '🙏'],
];

export const holidayGreeting = (name: string) => {
  const emoji =
    EMOJI_BY_KEYWORD.find(([pattern]) => pattern.test(name))?.[1] ?? '🎉';
  return `${emoji} Happy ${name} to all!`;
};

/**
 * Posts "Happy <holiday> to all!" in the company chat on the morning of any
 * active, non-optional holiday on the calendar. Checks hourly so a restart
 * never skips the day; the same greeting is only posted once per day.
 */
@Injectable()
export class HolidayGreeterService
  implements OnApplicationBootstrap, OnModuleDestroy
{
  private readonly logger = new Logger(HolidayGreeterService.name);
  private kickoff?: NodeJS.Timeout;
  private interval?: NodeJS.Timeout;

  constructor(
    private readonly prisma: PrismaService,
    private readonly chat: ChatService,
  ) {}

  onApplicationBootstrap() {
    if (process.env.NODE_ENV === 'test') return;
    const run = () => {
      void this.greetToday().catch((error: unknown) =>
        this.logger.error(`Holiday greeting failed: ${String(error)}`),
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

  /** Returns how many greetings were posted. */
  async greetToday(now = new Date()): Promise<number> {
    const holidays = await this.prisma.holiday.findMany({
      where: {
        holidayDate: companyDateAsUtc(now),
        isActive: true,
        isOptional: false,
        holidayType: { not: 'RESTRICTED' },
      },
      select: { name: true },
    });

    let posted = 0;
    for (const holiday of holidays) {
      if (
        await this.chat.announce(
          holidayGreeting(holiday.name),
          startOfCompanyDay(now),
        )
      ) {
        posted += 1;
      }
    }
    return posted;
  }
}
