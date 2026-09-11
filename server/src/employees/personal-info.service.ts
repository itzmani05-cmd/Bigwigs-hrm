import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { UpsertPersonalInfoDto } from './dto/upsert-personal-info.dto';

@Injectable()
export class PersonalInfoService {
  constructor(private readonly prisma: PrismaService) {}

  private async assertEmployeeExists(employeeId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
    });
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }
  }

  async get(employeeId: string) {
    await this.assertEmployeeExists(employeeId);
    return this.prisma.employeePersonalInfo.findUnique({
      where: { employeeId },
    });
  }

  async upsert(employeeId: string, dto: UpsertPersonalInfoDto) {
    await this.assertEmployeeExists(employeeId);

    const data = {
      ...dto,
      dateOfBirth: dto.dateOfBirth ? new Date(dto.dateOfBirth) : undefined,
    };

    return this.prisma.employeePersonalInfo.upsert({
      where: { employeeId },
      create: { employeeId, ...data },
      update: data,
    });
  }
}
