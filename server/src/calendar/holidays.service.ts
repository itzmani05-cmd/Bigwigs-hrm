import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  CALENDAR_LIST_LIMIT,
  dateToKey,
  keyToDate,
} from '../common/calendar-days';
import { PrismaService } from '../prisma/prisma.service';
import type { ListCalendarItemsDto } from './dto/calendar-query.dto';
import type { CreateHolidayDto } from './dto/create-holiday.dto';
import type { UpdateHolidayDto } from './dto/update-holiday.dto';

const toHolidayDate = (key: string) => {
  const date = keyToDate(key);
  if (Number.isNaN(date.getTime()) || dateToKey(date) !== key) {
    throw new BadRequestException(`Invalid holiday date: ${key}`);
  }
  return date;
};

@Injectable()
export class HolidaysService {
  constructor(private readonly prisma: PrismaService) {}

  list(query: ListCalendarItemsDto) {
    return this.prisma.holiday.findMany({
      where: {
        isActive: query.includeInactive ? undefined : true,
        holidayDate:
          query.from || query.to
            ? {
                gte: query.from
                  ? keyToDate(query.from.slice(0, 10))
                  : undefined,
                lte: query.to ? keyToDate(query.to.slice(0, 10)) : undefined,
              }
            : undefined,
      },
      orderBy: { holidayDate: 'asc' },
      take: CALENDAR_LIST_LIMIT,
    });
  }

  async get(id: string) {
    const holiday = await this.prisma.holiday.findUnique({ where: { id } });
    if (!holiday) {
      throw new NotFoundException('Holiday not found');
    }
    return holiday;
  }

  async create(dto: CreateHolidayDto, createdBy: string) {
    const holidayDate = toHolidayDate(dto.holidayDate);
    await this.assertUnique(dto.name, holidayDate);
    return this.prisma.holiday.create({
      data: { ...dto, holidayDate, createdBy },
    });
  }

  async update(id: string, dto: UpdateHolidayDto) {
    const existing = await this.get(id);
    const holidayDate = dto.holidayDate
      ? toHolidayDate(dto.holidayDate)
      : existing.holidayDate;
    if (dto.name !== undefined || dto.holidayDate !== undefined) {
      await this.assertUnique(dto.name ?? existing.name, holidayDate, id);
    }
    return this.prisma.holiday.update({
      where: { id },
      data: { ...dto, holidayDate },
    });
  }

  async remove(id: string) {
    await this.get(id);
    await this.prisma.holiday.delete({ where: { id } });
  }

  private async assertUnique(
    name: string,
    holidayDate: Date,
    exceptId?: string,
  ) {
    const clash = await this.prisma.holiday.findFirst({
      where: {
        holidayDate,
        name: { equals: name, mode: 'insensitive' },
        id: exceptId ? { not: exceptId } : undefined,
      },
      select: { id: true },
    });
    if (clash) {
      throw new ConflictException(
        'A holiday with this name already exists on that date',
      );
    }
  }
}
