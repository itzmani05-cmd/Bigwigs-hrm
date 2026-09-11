import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service';
import type { CreateEmployeeDto } from './dto/create-employee.dto';
import type { QueryEmployeesDto } from './dto/query-employees.dto';
import type { UpdateEmployeeDto } from './dto/update-employee.dto';

const PASSWORD_SALT_ROUNDS = 10;

const EMPLOYEE_INCLUDE = {
  department: true,
  designation: true,
  shift: true,
  reportingManager: true,
  user: { select: { id: true, email: true, isActive: true } },
} as const;

@Injectable()
export class EmployeesService {
  constructor(private readonly prisma: PrismaService) {}

  async list(query: QueryEmployeesDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;

    const where = {
      departmentId: query.departmentId,
      designationId: query.designationId,
      employmentStatus: query.employmentStatus,
      OR: query.search
        ? [
            {
              firstName: {
                contains: query.search,
                mode: 'insensitive' as const,
              },
            },
            {
              lastName: {
                contains: query.search,
                mode: 'insensitive' as const,
              },
            },
            {
              employeeCode: {
                contains: query.search,
                mode: 'insensitive' as const,
              },
            },
            {
              user: {
                email: { contains: query.search, mode: 'insensitive' as const },
              },
            },
          ]
        : undefined,
    };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.employee.findMany({
        where,
        include: EMPLOYEE_INCLUDE,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.employee.count({ where }),
    ]);

    return { items, total, page, limit };
  }

  async get(id: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { id },
      include: EMPLOYEE_INCLUDE,
    });
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }
    return employee;
  }

  async create(dto: CreateEmployeeDto, createdBy: string) {
    const [existingUser, existingCode] = await Promise.all([
      this.prisma.user.findUnique({ where: { email: dto.email } }),
      this.prisma.employee.findUnique({
        where: { employeeCode: dto.employeeCode },
      }),
    ]);
    if (existingUser) {
      throw new ConflictException('A user with this email already exists');
    }
    if (existingCode) {
      throw new ConflictException('An employee with this code already exists');
    }

    const passwordHash = await bcrypt.hash(dto.password, PASSWORD_SALT_ROUNDS);

    const user = await this.prisma.user.create({
      data: { email: dto.email, passwordHash },
    });

    return this.prisma.employee.create({
      data: {
        userId: user.id,
        employeeCode: dto.employeeCode,
        firstName: dto.firstName,
        lastName: dto.lastName,
        displayName: dto.displayName,
        departmentId: dto.departmentId,
        designationId: dto.designationId,
        shiftId: dto.shiftId,
        employmentType: dto.employmentType,
        joiningDate: new Date(dto.joiningDate),
        reportingManagerId: dto.reportingManagerId,
        workLocation: dto.workLocation,
        createdBy,
        updatedBy: createdBy,
      },
      include: EMPLOYEE_INCLUDE,
    });
  }

  async update(id: string, dto: UpdateEmployeeDto, updatedBy: string) {
    await this.get(id);
    return this.prisma.employee.update({
      where: { id },
      data: {
        ...dto,
        exitDate: dto.exitDate ? new Date(dto.exitDate) : undefined,
        updatedBy,
      },
      include: EMPLOYEE_INCLUDE,
    });
  }

  async setActiveStatus(id: string, isActive: boolean, updatedBy: string) {
    const employee = await this.get(id);

    await this.prisma.$transaction([
      this.prisma.employee.update({
        where: { id },
        data: { employmentStatus: isActive ? 'ACTIVE' : 'INACTIVE', updatedBy },
      }),
      this.prisma.user.update({
        where: { id: employee.userId },
        data: { isActive },
      }),
    ]);

    return this.get(id);
  }
}
