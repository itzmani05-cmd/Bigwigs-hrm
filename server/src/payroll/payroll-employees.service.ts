import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import type { Prisma } from '../../generated/prisma/client';
import { AuditService } from '../audit/audit.service';
import { PrismaService } from '../prisma/prisma.service';
import type {
  AssignSalaryDto,
  EndSalaryDto,
  QueryPayrollEmployeesDto,
} from './dto/employee-salary.dto';
import { round2 } from './engine/money';
import { dayBefore } from './engine/period';
import { SalaryRuleError } from './engine/salary-components';
import {
  dateKeyOrNull,
  EMPLOYEE_BRIEF_SELECT,
  employeeSearchWhere,
  num,
  numOrNull,
  paginate,
  rethrowIfOverlap,
  toDate,
  todayKey,
  toEmployeeBrief,
} from './payroll.util';
import {
  salaryBreakdown,
  SalaryStructuresService,
  STRUCTURE_INCLUDE,
  type RuleRow,
} from './salary-structures.service';

/** The salary row in force on `on` (a date), among active rows. */
export const salaryOnDate = (on: Date): Prisma.EmployeeSalaryWhereInput => ({
  isActive: true,
  effectiveFrom: { lte: on },
  OR: [{ effectiveTo: null }, { effectiveTo: { gte: on } }],
});

export const EMPLOYEE_SALARY_INCLUDE = {
  salaryStructure: { select: { id: true, name: true, code: true } },
  components: {
    where: { isActive: true },
    orderBy: { displayOrder: 'asc' },
    include: {
      component: true,
      baseComponent: { select: { componentId: true } },
    },
  },
} as const satisfies Prisma.EmployeeSalaryInclude;

export type EmployeeSalaryWithComponents = Prisma.EmployeeSalaryGetPayload<{
  include: typeof EMPLOYEE_SALARY_INCLUDE;
}>;

export const employeeRuleRows = (
  salary: EmployeeSalaryWithComponents,
): RuleRow[] =>
  salary.components.map((row) => ({
    componentId: row.componentId,
    calculation: row.calculation,
    baseComponentId: row.baseComponent?.componentId ?? null,
    fixedAmount: numOrNull(row.fixedAmount),
    percentage: numOrNull(row.percentage),
    displayOrder: row.displayOrder,
    component: row.component,
  }));

const salarySummary = (salary: {
  id: string;
  salaryStructure: { id: string; name: string; code: string };
  monthlyGross: Prisma.Decimal | null;
  annualGross: Prisma.Decimal | null;
  monthlyCtc: Prisma.Decimal | null;
  annualCtc: Prisma.Decimal | null;
  effectiveFrom: Date;
  effectiveTo: Date | null;
  reason: string | null;
  isActive: boolean;
}) => ({
  id: salary.id,
  salaryStructure: salary.salaryStructure,
  monthlyGross: num(salary.monthlyGross),
  annualGross: num(salary.annualGross),
  monthlyCtc: numOrNull(salary.monthlyCtc),
  annualCtc: numOrNull(salary.annualCtc),
  effectiveFrom: dateKeyOrNull(salary.effectiveFrom),
  effectiveTo: dateKeyOrNull(salary.effectiveTo),
  reason: salary.reason,
  isActive: salary.isActive,
});

@Injectable()
export class PayrollEmployeesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly structures: SalaryStructuresService,
    private readonly audit: AuditService,
  ) {}

  async list(query: QueryPayrollEmployeesDto) {
    const today = toDate(todayKey());
    const current = salaryOnDate(today);
    const where: Prisma.EmployeeWhereInput = {
      AND: [
        employeeSearchWhere(query.search) ?? {},
        {
          employmentStatus: query.status,
          departmentId: query.departmentId,
        },
        query.salaryStructureId
          ? {
              salaries: {
                some: {
                  ...current,
                  salaryStructureId: query.salaryStructureId,
                },
              },
            }
          : {},
        query.inPayroll === 'true'
          ? { salaries: { some: current } }
          : query.inPayroll === 'false'
            ? { salaries: { none: current } }
            : {},
      ],
    };

    const [employees, total, byStatus, inPayroll] =
      await this.prisma.$transaction([
        this.prisma.employee.findMany({
          where,
          select: {
            ...EMPLOYEE_BRIEF_SELECT,
            salaries: {
              where: current,
              take: 1,
              include: {
                salaryStructure: {
                  select: { id: true, name: true, code: true },
                },
              },
            },
          },
          orderBy: { employeeCode: 'asc' },
          ...paginate(query.page, query.limit),
        }),
        this.prisma.employee.count({ where }),
        this.prisma.employee.groupBy({
          by: ['employmentStatus'],
          orderBy: { employmentStatus: 'asc' },
          _count: { _all: true },
        }),
        this.prisma.employee.count({ where: { salaries: { some: current } } }),
      ]);

    const counts = Object.fromEntries(
      byStatus.map((row) => [
        row.employmentStatus,
        (row._count as { _all: number })._all,
      ]),
    );
    const totalEmployees = Object.values(counts).reduce((a, b) => a + b, 0);
    return {
      items: employees.map(({ salaries, ...employee }) => ({
        ...toEmployeeBrief(employee),
        salary: salaries[0] ? salarySummary(salaries[0]) : null,
        grossSalary: salaries[0] ? num(salaries[0].monthlyGross) : null,
        inPayroll: salaries.length > 0,
      })),
      total,
      page: query.page ?? 1,
      limit: query.limit ?? 20,
      stats: {
        total: totalEmployees,
        inPayroll,
        notInPayroll: totalEmployees - inPayroll,
        active: counts.ACTIVE ?? 0,
        onLeave: counts.ON_LEAVE ?? 0,
        inactive: (counts.INACTIVE ?? 0) + (counts.TERMINATED ?? 0),
      },
    };
  }

  async get(employeeId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      select: {
        ...EMPLOYEE_BRIEF_SELECT,
        joiningDate: true,
        exitDate: true,
        salaries: {
          orderBy: { effectiveFrom: 'desc' },
          include: EMPLOYEE_SALARY_INCLUDE,
        },
        payrollItems: {
          where: { payrollRun: { status: { not: 'CANCELLED' } } },
          orderBy: [
            { payrollRun: { payrollYear: 'desc' } },
            { payrollRun: { payrollMonth: 'desc' } },
          ],
          take: 6,
          select: {
            id: true,
            status: true,
            grossEarnings: true,
            totalDeductions: true,
            netSalary: true,
            payrollRun: {
              select: {
                id: true,
                payrollMonth: true,
                payrollYear: true,
                status: true,
              },
            },
          },
        },
      },
    });
    if (!employee) throw new NotFoundException('Employee not found');

    const todayStr = todayKey();
    const current = employee.salaries.find(
      (s) =>
        s.isActive &&
        dateKeyOrNull(s.effectiveFrom)! <= todayStr &&
        (!s.effectiveTo || dateKeyOrNull(s.effectiveTo)! >= todayStr),
    );
    const { salaries, payrollItems, joiningDate, exitDate, ...brief } =
      employee;

    return {
      ...toEmployeeBrief(brief),
      joiningDate: dateKeyOrNull(joiningDate),
      exitDate: dateKeyOrNull(exitDate),
      currentSalary: current
        ? {
            ...salarySummary(current),
            breakdown: this.safeBreakdown(current),
          }
        : null,
      salaryHistory: salaries.map(salarySummary),
      recentPayroll: payrollItems.map((item) => ({
        payrollItemId: item.id,
        payrollRunId: item.payrollRun.id,
        payrollMonth: item.payrollRun.payrollMonth,
        payrollYear: item.payrollRun.payrollYear,
        runStatus: item.payrollRun.status,
        itemStatus: item.status,
        grossEarnings: num(item.grossEarnings),
        totalDeductions: num(item.totalDeductions),
        netSalary: num(item.netSalary),
      })),
    };
  }

  /**
   * Puts an employee on a structure from `effectiveFrom`, or revises their
   * salary. The salary in force before that date is closed the day before, so
   * history is kept and periods never overlap.
   */
  async assign(employeeId: string, dto: AssignSalaryDto, actorId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      select: { id: true, joiningDate: true, exitDate: true },
    });
    if (!employee) throw new NotFoundException('Employee not found');
    if (dto.effectiveFrom < dateKeyOrNull(employee.joiningDate)!) {
      throw new BadRequestException(
        'A salary cannot start before the joining date',
      );
    }

    const structure = await this.prisma.salaryStructure.findUnique({
      where: { id: dto.salaryStructureId },
      include: STRUCTURE_INCLUDE,
    });
    if (!structure) throw new NotFoundException('Salary structure not found');
    if (!structure.isActive) {
      throw new BadRequestException(`${structure.name} is inactive`);
    }

    const rows = this.structures.ruleRows(structure);
    for (const override of dto.overrides ?? []) {
      const row = rows.find((r) => r.componentId === override.componentId);
      if (!row) {
        throw new BadRequestException(
          `Component ${override.componentId} is not part of ${structure.name}`,
        );
      }
      const isPercentage = row.calculation.startsWith('PERCENTAGE_OF_');
      if (isPercentage && override.percentage !== undefined) {
        row.percentage = override.percentage;
      } else if (!isPercentage && override.fixedAmount !== undefined) {
        row.fixedAmount = override.fixedAmount;
      } else {
        throw new BadRequestException(
          `${row.component.name} is ${isPercentage ? 'a percentage' : 'an amount'}; override its ${isPercentage ? 'percentage' : 'fixedAmount'}`,
        );
      }
    }

    let breakdown: ReturnType<typeof salaryBreakdown>;
    try {
      breakdown = salaryBreakdown(dto.monthlyGross, rows);
    } catch (error) {
      if (error instanceof SalaryRuleError) {
        throw new BadRequestException(error.message);
      }
      throw error;
    }
    const monthlyCtc = round2(
      dto.monthlyCtc ??
        dto.monthlyGross + breakdown.totals.employerContributions,
    );

    const existing = await this.prisma.employeeSalary.findMany({
      where: { employeeId, isActive: true },
      orderBy: { effectiveFrom: 'asc' },
    });
    const later = existing.find(
      (s) => dateKeyOrNull(s.effectiveFrom)! > dto.effectiveFrom,
    );
    if (later) {
      throw new ConflictException(
        `A salary starting ${dateKeyOrNull(later.effectiveFrom)} already exists; remove it before adding an earlier revision`,
      );
    }
    // Payroll pays one salary per month, so a change can't start mid-month
    // while another salary already covers part of that month. A first
    // salary can start any day (the days before it go unpaid).
    const monthStart = `${dto.effectiveFrom.slice(0, 7)}-01`;
    const sharesMonth = existing.some(
      (s) =>
        dateKeyOrNull(s.effectiveFrom) !== dto.effectiveFrom &&
        (!s.effectiveTo || dateKeyOrNull(s.effectiveTo)! >= monthStart),
    );
    if (sharesMonth && dto.effectiveFrom !== monthStart) {
      throw new BadRequestException(
        `Salary revisions take effect from the 1st of a month (e.g. ${monthStart}). Pay any part-month difference as an arrear adjustment in the payroll run.`,
      );
    }
    const sameDay = existing.find(
      (s) => dateKeyOrNull(s.effectiveFrom) === dto.effectiveFrom,
    );
    const running = existing.find(
      (s) =>
        dateKeyOrNull(s.effectiveFrom)! < dto.effectiveFrom &&
        (!s.effectiveTo || dateKeyOrNull(s.effectiveTo)! >= dto.effectiveFrom),
    );

    const salaryId = randomUUID();
    const rowIds = new Map(rows.map((row) => [row.componentId, randomUUID()]));
    await this.prisma
      .$transaction([
        ...(sameDay
          ? [
              // Same start date: the new figures replace that revision outright.
              this.prisma.employeeSalary.update({
                where: { id: sameDay.id },
                data: { isActive: false },
              }),
            ]
          : []),
        ...(running
          ? [
              this.prisma.employeeSalary.update({
                where: { id: running.id },
                data: { effectiveTo: toDate(dayBefore(dto.effectiveFrom)) },
              }),
            ]
          : []),
        this.prisma.employeeSalary.create({
          data: {
            id: salaryId,
            employeeId,
            salaryStructureId: structure.id,
            monthlyGross: dto.monthlyGross,
            annualGross: round2(dto.monthlyGross * 12),
            monthlyCtc,
            annualCtc: round2(monthlyCtc * 12),
            effectiveFrom: toDate(dto.effectiveFrom),
            effectiveTo: sameDay?.effectiveTo ?? null,
            reason: dto.reason,
          },
        }),
        this.prisma.employeeSalaryComponent.createMany({
          data: rows.map((row) => ({
            id: rowIds.get(row.componentId)!,
            employeeSalaryId: salaryId,
            componentId: row.componentId,
            calculation: row.calculation,
            baseComponentId: row.baseComponentId
              ? rowIds.get(row.baseComponentId)!
              : null,
            fixedAmount: row.fixedAmount,
            percentage: row.percentage,
            displayOrder: row.displayOrder,
          })),
        }),
      ])
      .catch((error) =>
        rethrowIfOverlap(
          error,
          'This salary overlaps another active salary period',
        ),
      );

    await this.audit.log({
      actorId,
      action:
        running || sameDay
          ? 'EMPLOYEE_SALARY_REVISED'
          : 'EMPLOYEE_SALARY_ASSIGNED',
      entityType: 'EmployeeSalary',
      entityId: salaryId,
      metadata: {
        employeeId,
        salaryStructureId: structure.id,
        monthlyGross: dto.monthlyGross,
        effectiveFrom: dto.effectiveFrom,
      },
    });
    return this.get(employeeId);
  }

  /** Ends the employee's open-ended salary, taking them out of later payroll runs. */
  async endSalary(employeeId: string, dto: EndSalaryDto, actorId: string) {
    const open = await this.prisma.employeeSalary.findFirst({
      where: { employeeId, isActive: true, effectiveTo: null },
    });
    if (!open) {
      throw new NotFoundException(
        'This employee has no open-ended salary to end',
      );
    }
    if (dto.effectiveTo < dateKeyOrNull(open.effectiveFrom)!) {
      throw new BadRequestException(
        `The salary started ${dateKeyOrNull(open.effectiveFrom)}; it can't end before that`,
      );
    }
    await this.prisma.employeeSalary.update({
      where: { id: open.id },
      data: {
        effectiveTo: toDate(dto.effectiveTo),
        reason: dto.reason ?? open.reason,
      },
    });
    await this.audit.log({
      actorId,
      action: 'EMPLOYEE_SALARY_ENDED',
      entityType: 'EmployeeSalary',
      entityId: open.id,
      metadata: { employeeId, effectiveTo: dto.effectiveTo },
    });
    return this.get(employeeId);
  }

  /**
   * Removes a salary revision that hasn't been paid yet, reopening the one
   * before it. Paid periods are history and can only be superseded.
   */
  async removeSalary(employeeId: string, salaryId: string, actorId: string) {
    const salary = await this.prisma.employeeSalary.findFirst({
      where: { id: salaryId, employeeId, isActive: true },
    });
    if (!salary) throw new NotFoundException('Salary not found');

    const from = salary.effectiveFrom;
    const paid = await this.prisma.payrollItem.count({
      where: {
        employeeId,
        payrollRun: {
          status: { not: 'CANCELLED' },
          periodEnd: { gte: from },
          ...(salary.effectiveTo
            ? { periodStart: { lte: salary.effectiveTo } }
            : {}),
        },
      },
    });
    if (paid > 0) {
      throw new ConflictException(
        'Payroll has already been run on this salary. Add a new revision instead of removing it.',
      );
    }

    const previous = await this.prisma.employeeSalary.findFirst({
      where: {
        employeeId,
        isActive: true,
        effectiveTo: toDate(dayBefore(dateKeyOrNull(from)!)),
      },
    });
    await this.prisma.$transaction([
      this.prisma.employeeSalary.update({
        where: { id: salaryId },
        data: { isActive: false },
      }),
      ...(previous
        ? [
            this.prisma.employeeSalary.update({
              where: { id: previous.id },
              data: { effectiveTo: salary.effectiveTo },
            }),
          ]
        : []),
    ]);
    await this.audit.log({
      actorId,
      action: 'EMPLOYEE_SALARY_REMOVED',
      entityType: 'EmployeeSalary',
      entityId: salaryId,
      metadata: { employeeId },
    });
    return this.get(employeeId);
  }

  private safeBreakdown(salary: EmployeeSalaryWithComponents) {
    try {
      return salaryBreakdown(
        num(salary.monthlyGross),
        employeeRuleRows(salary),
      );
    } catch (error) {
      if (error instanceof SalaryRuleError) return null;
      throw error;
    }
  }
}
