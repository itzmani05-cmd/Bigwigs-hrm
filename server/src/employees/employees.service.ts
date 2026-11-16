import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { getCompanyTimeZone, toDateKey } from '../common/timezone.util';
import { PrismaService } from '../prisma/prisma.service';
import { RbacService } from '../rbac/rbac.service';
import { ShiftAssignmentsService } from '../shift-assignments/shift-assignments.service';
import type { CreateEmployeeDto } from './dto/create-employee.dto';
import type { QueryEmployeesDto } from './dto/query-employees.dto';
import type { UpdateEmployeeDto } from './dto/update-employee.dto';

const PASSWORD_SALT_ROUNDS = 10;

const DEFAULT_EMPLOYEE_ROLE = 'Employee';

/**
 * Roles anyone who can create employees (HR, Admin) may grant while
 * onboarding. Anything else (Admin, HR, custom roles) is an elevated grant
 * and needs `user-roles:assign`; Super Admin additionally needs
 * `roles:create`, which only Super Admin holds.
 */
const ONBOARDING_ROLES = [
  DEFAULT_EMPLOYEE_ROLE,
  'Team Leader',
  'Project Manager',
];
const SUPER_ADMIN_ROLE = 'Super Admin';

const EMPLOYEE_INCLUDE = {
  department: true,
  designation: true,
  shift: true,
  reportingManager: true,
  user: {
    select: {
      id: true,
      email: true,
      isActive: true,
      // Active role names, for the People list and profile.
      userRoles: {
        where: { revokedAt: null },
        select: { role: { select: { name: true } } },
      },
    },
  },
} as const;

@Injectable()
export class EmployeesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly rbacService: RbacService,
    private readonly shiftAssignments: ShiftAssignmentsService,
  ) {}

  /** Roles the caller may grant when creating an employee, for the Add Employee form. */
  async listAssignableRoles(actorUserId: string) {
    const [roles, keys] = await Promise.all([
      this.prisma.role.findMany({
        where: { isActive: true },
        select: { id: true, name: true, description: true },
        orderBy: { name: 'asc' },
      }),
      this.rbacService.getUserPermissionKeys(actorUserId),
    ]);
    return roles.filter((role) => this.canGrantRole(role.name, keys));
  }

  private canGrantRole(roleName: string, actorKeys: Set<string>) {
    if (ONBOARDING_ROLES.includes(roleName)) return true;
    if (roleName === SUPER_ADMIN_ROLE) return actorKeys.has('roles:create');
    return actorKeys.has('user-roles:assign');
  }

  private async resolveRoleForNewEmployee(
    roleId: string | undefined,
    actorUserId: string,
  ) {
    const role = roleId
      ? await this.prisma.role.findUnique({ where: { id: roleId } })
      : await this.prisma.role.findUnique({
          where: { name: DEFAULT_EMPLOYEE_ROLE },
        });
    if (!role || !role.isActive) {
      throw roleId
        ? new BadRequestException('Selected role does not exist or is inactive')
        : new BadRequestException(
            `The default "${DEFAULT_EMPLOYEE_ROLE}" role is missing — run the seed or pick a role`,
          );
    }
    const keys = await this.rbacService.getUserPermissionKeys(actorUserId);
    if (!this.canGrantRole(role.name, keys)) {
      throw new ForbiddenException(
        `You are not allowed to grant the "${role.name}" role`,
      );
    }
    return role;
  }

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

    const [items, total] = await Promise.all([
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

    const role = await this.resolveRoleForNewEmployee(dto.roleId, createdBy);
    const passwordHash = await bcrypt.hash(dto.password, PASSWORD_SALT_ROUNDS);

    // User, role grant and employee succeed or fail together, so a failed
    // create never leaves a login with no employee record or no role.
    return this.prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: { email: dto.email, passwordHash },
      });
      await tx.userRole.create({
        data: {
          userId: user.id,
          roleId: role.id,
          assignedBy: createdBy,
          assignedAt: new Date(),
        },
      });

      const employee = await tx.employee.create({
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

      if (dto.shiftId) {
        await tx.employeeShiftAssignment.create({
          data: {
            employeeId: employee.id,
            shiftId: dto.shiftId,
            effectiveFrom: new Date(dto.joiningDate),
            reason: 'Initial assignment',
            createdBy,
          },
        });
      }

      // Give the new joiner this year's default leave for every active leave type.
      const leaveTypes = await tx.leaveType.findMany({
        where: { isActive: true, defaultDaysPerYear: { gt: 0 } },
      });
      if (leaveTypes.length > 0) {
        await tx.leaveBalance.createMany({
          data: leaveTypes.map((leaveType) => ({
            employeeId: employee.id,
            leaveTypeId: leaveType.id,
            year: new Date().getFullYear(),
            allocatedDays: leaveType.defaultDaysPerYear,
            remainingDays: leaveType.defaultDaysPerYear,
          })),
          skipDuplicates: true,
        });
      }

      return employee;
    });
  }

  async update(id: string, dto: UpdateEmployeeDto, updatedBy: string) {
    const current = await this.get(id);
    if (dto.reportingManagerId && dto.reportingManagerId === id) {
      throw new BadRequestException(
        'An employee cannot be their own reporting manager',
      );
    }
    if (dto.reportingManagerId) {
      await this.assertNoReportingLoop(id, dto.reportingManagerId);
    }

    // Shifts are scheduled through assignments (with dates and history), so a
    // plain shift edit here means "from today, until changed".
    const { shiftId, ...fields } = dto;
    if (shiftId === null) {
      await this.shiftAssignments.clear(id);
    } else if (shiftId && shiftId !== current.shiftId) {
      await this.shiftAssignments.assign(
        id,
        { shiftId, effectiveFrom: toDateKey(new Date(), getCompanyTimeZone()) },
        updatedBy,
      );
    }

    return this.prisma.employee.update({
      where: { id },
      data: {
        ...fields,
        // null clears the exit date; undefined leaves it unchanged.
        exitDate:
          dto.exitDate === null
            ? null
            : dto.exitDate
              ? new Date(dto.exitDate)
              : undefined,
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

  /**
   * Walks up from the proposed manager; if the chain reaches the employee
   * being edited, the new line would make people (indirectly) their own boss,
   * which breaks approval chains and org charts.
   */
  private async assertNoReportingLoop(id: string, managerId: string) {
    const seen = new Set<string>([id]);
    let cursor: string | null = managerId;
    while (cursor) {
      if (seen.has(cursor)) {
        throw new BadRequestException(
          'This reporting line would make the employee report to themselves through the chain',
        );
      }
      seen.add(cursor);
      const next: { reportingManagerId: string | null } | null =
        await this.prisma.employee.findUnique({
          where: { id: cursor },
          select: { reportingManagerId: true },
        });
      cursor = next?.reportingManagerId ?? null;
    }
  }
}
