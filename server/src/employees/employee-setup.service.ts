import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

/** How far an employee has got with the account setup steps. */
@Injectable()
export class EmployeeSetupService {
  constructor(private readonly prisma: PrismaService) {}

  async getStatus(employeeId: string) {
    const [employee, policies, documents] = await Promise.all([
      this.prisma.employee.findUnique({
        where: { id: employeeId },
        select: {
          setupCompletedAt: true,
          personalInfo: true,
          bankDetail: { select: { id: true } },
          _count: {
            select: { emergencyContacts: true, policyAcknowledgements: true },
          },
        },
      }),
      this.prisma.policyDocument.count(),
      this.prisma.employeeDocument.count({ where: { employeeId } }),
    ]);
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }

    const info = employee.personalInfo;
    // The same fields AuthService.completeSetup requires.
    const detailsFilled = Boolean(
      info?.dateOfBirth &&
      info.gender &&
      info.phone &&
      info.addressLine1 &&
      info.city &&
      info.state &&
      info.postalCode,
    );

    return {
      completedAt: employee.setupCompletedAt,
      personal: {
        detailsFilled,
        emergencyContacts: employee._count.emergencyContacts,
      },
      bank: Boolean(employee.bankDetail),
      policies: {
        acknowledged: employee._count.policyAcknowledgements,
        total: policies,
      },
      documents,
    };
  }
}
