import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { CreateEmergencyContactDto } from './dto/create-emergency-contact.dto';
import type { UpdateEmergencyContactDto } from './dto/update-emergency-contact.dto';

@Injectable()
export class EmergencyContactsService {
  constructor(private readonly prisma: PrismaService) {}

  private async assertEmployeeExists(employeeId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
    });
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }
  }

  async list(employeeId: string) {
    await this.assertEmployeeExists(employeeId);
    return this.prisma.employeeEmergencyContact.findMany({
      where: { employeeId },
      orderBy: { isPrimary: 'desc' },
    });
  }

  async create(employeeId: string, dto: CreateEmergencyContactDto) {
    await this.assertEmployeeExists(employeeId);
    return this.prisma.employeeEmergencyContact.create({
      data: { employeeId, ...dto },
    });
  }

  async update(
    employeeId: string,
    contactId: string,
    dto: UpdateEmergencyContactDto,
  ) {
    await this.getOwned(employeeId, contactId);
    return this.prisma.employeeEmergencyContact.update({
      where: { id: contactId },
      data: dto,
    });
  }

  async remove(employeeId: string, contactId: string) {
    await this.getOwned(employeeId, contactId);
    await this.prisma.employeeEmergencyContact.delete({
      where: { id: contactId },
    });
  }

  private async getOwned(employeeId: string, contactId: string) {
    const contact = await this.prisma.employeeEmergencyContact.findUnique({
      where: { id: contactId },
    });
    if (!contact || contact.employeeId !== employeeId) {
      throw new NotFoundException('Emergency contact not found');
    }
    return contact;
  }
}
