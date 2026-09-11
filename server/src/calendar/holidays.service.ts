import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { CreateHolidayDto } from './dto/create-holiday.dto';
import type { UpdateHolidayDto } from './dto/update-holiday.dto';

@Injectable()
export class HolidaysService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.holiday.findMany({ orderBy: { holidayDate: 'asc' } });
  }

  async get(id: string) {
    const holiday = await this.prisma.holiday.findUnique({ where: { id } });
    if (!holiday) {
      throw new NotFoundException('Holiday not found');
    }
    return holiday;
  }

  create(dto: CreateHolidayDto, createdBy: string) {
    return this.prisma.holiday.create({
      data: { ...dto, holidayDate: new Date(dto.holidayDate), createdBy },
    });
  }

  async update(id: string, dto: UpdateHolidayDto) {
    await this.get(id);
    return this.prisma.holiday.update({
      where: { id },
      data: {
        ...dto,
        holidayDate: dto.holidayDate ? new Date(dto.holidayDate) : undefined,
      },
    });
  }

  async remove(id: string) {
    await this.get(id);
    await this.prisma.holiday.delete({ where: { id } });
  }
}
