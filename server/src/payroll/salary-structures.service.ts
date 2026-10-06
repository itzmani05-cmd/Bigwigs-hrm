import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import type {
  Prisma,
  SalaryCalculationType,
  SalaryComponent,
} from '../../generated/prisma/client';
import { rethrowIfInUse } from '../common/prisma-errors';
import { PrismaService } from '../prisma/prisma.service';
import type {
  CreateSalaryStructureDto,
  QuerySalaryStructuresDto,
  StructureComponentDto,
  UpdateSalaryStructureDto,
} from './dto/salary-structure.dto';
import { RESERVED_COMPONENT_CODES } from './engine/payroll-calculator';
import {
  resolveComponentAmounts,
  SalaryRuleError,
  type ComponentRule,
} from './engine/salary-components';
import {
  assertDateRange,
  dateKeyOrNull,
  numOrNull,
  paginate,
  rethrowIfDuplicate,
  toDate,
  todayKey,
} from './payroll.util';

export const STRUCTURE_INCLUDE = {
  components: {
    where: { isActive: true },
    orderBy: { displayOrder: 'asc' },
    include: {
      component: true,
      baseComponent: { select: { componentId: true } },
    },
  },
} as const satisfies Prisma.SalaryStructureInclude;

type StructureWithComponents = Prisma.SalaryStructureGetPayload<{
  include: typeof STRUCTURE_INCLUDE;
}>;

/** A structure/employee component row, in the shape the engine resolves. */
export interface RuleRow {
  componentId: string;
  calculation: SalaryCalculationType;
  baseComponentId: string | null;
  fixedAmount: number | null;
  percentage: number | null;
  displayOrder: number;
  component: SalaryComponent;
}

export const toComponentRule = (row: RuleRow): ComponentRule => ({
  componentId: row.componentId,
  code: row.component.code,
  name: row.component.name,
  type: row.component.type,
  calculation: row.calculation,
  baseComponentId: row.baseComponentId,
  fixedAmount: row.fixedAmount,
  percentage: row.percentage,
  displayOrder: row.displayOrder,
});

/** Full-month amounts for a gross, with each line's component details. */
export const salaryBreakdown = (monthlyGross: number, rows: RuleRow[]) => {
  const amounts = resolveComponentAmounts(
    monthlyGross,
    rows.map(toComponentRule),
  );
  const lines = rows.map((row) => ({
    componentId: row.componentId,
    code: row.component.code,
    name: row.component.name,
    type: row.component.type,
    calculation: row.calculation,
    amount: amounts.get(row.componentId) ?? 0,
  }));
  const total = (type: string) =>
    lines.filter((l) => l.type === type).reduce((s, l) => s + l.amount, 0);
  return {
    monthlyGross,
    lines,
    totals: {
      earnings: total('EARNING') + total('REIMBURSEMENT'),
      deductions: total('DEDUCTION'),
      employerContributions: total('EMPLOYER_CONTRIBUTION'),
    },
  };
};

@Injectable()
export class SalaryStructuresService {
  constructor(private readonly prisma: PrismaService) {}

  async list(query: QuerySalaryStructuresDto) {
    const today = toDate(todayKey());
    const search = query.search?.trim();
    const activeWhere: Prisma.SalaryStructureWhereInput = {
      isActive: true,
      OR: [{ effectiveTo: null }, { effectiveTo: { gte: today } }],
    };
    const where: Prisma.SalaryStructureWhereInput = {
      AND: [
        search
          ? {
              OR: [
                { name: { contains: search, mode: 'insensitive' } },
                { code: { contains: search, mode: 'insensitive' } },
              ],
            }
          : {},
        query.status === 'ACTIVE'
          ? activeWhere
          : query.status === 'INACTIVE'
            ? { NOT: activeWhere }
            : {},
      ],
    };
    const currentSalary: Prisma.EmployeeSalaryWhereInput = {
      isActive: true,
      effectiveFrom: { lte: today },
      OR: [{ effectiveTo: null }, { effectiveTo: { gte: today } }],
    };

    const [structures, total, totalAll, activeCount, assignedEmployees] =
      await this.prisma.$transaction([
        this.prisma.salaryStructure.findMany({
          where,
          orderBy: [{ isActive: 'desc' }, { name: 'asc' }],
          include: {
            _count: { select: { components: { where: { isActive: true } } } },
            employeeSalaries: {
              where: currentSalary,
              select: {
                employee: {
                  select: {
                    employmentType: true,
                    department: { select: { name: true } },
                  },
                },
              },
            },
          },
          ...paginate(query.page, query.limit),
        }),
        this.prisma.salaryStructure.count({ where }),
        this.prisma.salaryStructure.count(),
        this.prisma.salaryStructure.count({ where: activeWhere }),
        this.prisma.employeeSalary.count({ where: currentSalary }),
      ]);

    const todayStr = todayKey();
    return {
      items: structures.map(({ _count, employeeSalaries, ...structure }) => {
        const expired =
          structure.effectiveTo !== null &&
          dateKeyOrNull(structure.effectiveTo)! < todayStr;
        const employees = employeeSalaries.map((s) => s.employee);
        return {
          id: structure.id,
          name: structure.name,
          code: structure.code,
          description: structure.description,
          effectiveFrom: dateKeyOrNull(structure.effectiveFrom),
          effectiveTo: dateKeyOrNull(structure.effectiveTo),
          isActive: structure.isActive,
          status: structure.isActive && !expired ? 'ACTIVE' : 'INACTIVE',
          totalComponents: _count.components,
          employees: employees.length,
          // Structures aren't tied to a department or employment type; these
          // describe who is currently on it.
          departments: [
            ...new Set(
              employees.map((e) => e.department?.name).filter(Boolean),
            ),
          ],
          employmentTypes: [
            ...new Set(employees.map((e) => e.employmentType).filter(Boolean)),
          ],
        };
      }),
      total,
      page: query.page ?? 1,
      limit: query.limit ?? 20,
      stats: {
        total: totalAll,
        active: activeCount,
        inactive: totalAll - activeCount,
        assignedEmployees,
      },
    };
  }

  async get(id: string) {
    const structure = await this.prisma.salaryStructure.findUnique({
      where: { id },
      include: STRUCTURE_INCLUDE,
    });
    if (!structure) throw new NotFoundException('Salary structure not found');
    return this.toDetail(structure);
  }

  async preview(id: string, monthlyGross: number) {
    const structure = await this.prisma.salaryStructure.findUnique({
      where: { id },
      include: STRUCTURE_INCLUDE,
    });
    if (!structure) throw new NotFoundException('Salary structure not found');
    try {
      return salaryBreakdown(monthlyGross, this.ruleRows(structure));
    } catch (error) {
      if (error instanceof SalaryRuleError) {
        throw new BadRequestException(error.message);
      }
      throw error;
    }
  }

  async create(dto: CreateSalaryStructureDto) {
    assertDateRange(dto.effectiveFrom, dto.effectiveTo);
    const rows = await this.validateComponents(dto.components);
    const id = randomUUID();
    await this.prisma
      .$transaction([
        this.prisma.salaryStructure.create({
          data: {
            id,
            name: dto.name,
            code: dto.code,
            description: dto.description,
            effectiveFrom: toDate(dto.effectiveFrom),
            effectiveTo: dto.effectiveTo ? toDate(dto.effectiveTo) : null,
            isActive: dto.isActive ?? true,
          },
        }),
        this.prisma.salaryStructureComponent.createMany({
          data: this.componentRows(id, rows),
        }),
      ])
      .catch((error) =>
        rethrowIfDuplicate(
          error,
          `A structure with code ${dto.code} already exists`,
        ),
      );
    return this.get(id);
  }

  async update(id: string, dto: UpdateSalaryStructureDto) {
    const existing = await this.prisma.salaryStructure.findUnique({
      where: { id },
    });
    if (!existing) throw new NotFoundException('Salary structure not found');
    const effectiveFrom =
      dto.effectiveFrom ?? dateKeyOrNull(existing.effectiveFrom)!;
    const effectiveTo =
      dto.effectiveTo !== undefined
        ? dto.effectiveTo
        : dateKeyOrNull(existing.effectiveTo);
    assertDateRange(effectiveFrom, effectiveTo);
    const rows = dto.components
      ? await this.validateComponents(dto.components)
      : null;

    // Employees keep a snapshot of the components they were assigned with
    // (EmployeeSalaryComponent), so replacing these only affects new assignments.
    await this.prisma
      .$transaction([
        this.prisma.salaryStructure.update({
          where: { id },
          data: {
            name: dto.name,
            code: dto.code,
            description: dto.description,
            effectiveFrom: toDate(effectiveFrom),
            effectiveTo: effectiveTo ? toDate(effectiveTo) : null,
            isActive: dto.isActive,
          },
        }),
        ...(rows
          ? [
              this.prisma.salaryStructureComponent.deleteMany({
                where: { salaryStructureId: id },
              }),
              this.prisma.salaryStructureComponent.createMany({
                data: this.componentRows(id, rows),
              }),
            ]
          : []),
      ])
      .catch((error) =>
        rethrowIfDuplicate(
          error,
          `A structure with code ${dto.code} already exists`,
        ),
      );
    return this.get(id);
  }

  async remove(id: string) {
    const existing = await this.prisma.salaryStructure.findUnique({
      where: { id },
    });
    if (!existing) throw new NotFoundException('Salary structure not found');
    await this.prisma.salaryStructure
      .delete({ where: { id } })
      .catch((error) => rethrowIfInUse(error, 'salary structure'));
  }

  /**
   * Checks a component list is internally consistent: known, non-statutory
   * components; parameters that match each calculation; bases that are in
   * the same structure; and no dependency loops.
   */
  async validateComponents(input: StructureComponentDto[]) {
    const ids = input.map((c) => c.componentId);
    if (new Set(ids).size !== ids.length) {
      throw new BadRequestException(
        'A component can only appear once in a structure',
      );
    }
    const components = await this.prisma.salaryComponent.findMany({
      where: { id: { in: ids } },
    });
    const byId = new Map(components.map((c) => [c.id, c]));

    const rows: RuleRow[] = input.map((entry, index) => {
      const component = byId.get(entry.componentId);
      if (!component) {
        throw new BadRequestException(
          `Component ${entry.componentId} does not exist`,
        );
      }
      if (!component.isActive) {
        throw new BadRequestException(`${component.name} is inactive`);
      }
      if (RESERVED_COMPONENT_CODES.includes(component.code)) {
        throw new BadRequestException(
          `${component.name} is calculated automatically from statutory rules; leave it out of the structure`,
        );
      }
      const isPercentage = entry.calculation.startsWith('PERCENTAGE_OF_');
      if (entry.calculation === 'FIXED' && entry.fixedAmount === undefined) {
        throw new BadRequestException(`${component.name} needs a fixed amount`);
      }
      if (isPercentage && entry.percentage === undefined) {
        throw new BadRequestException(`${component.name} needs a percentage`);
      }
      if (entry.calculation === 'PERCENTAGE_OF_COMPONENT') {
        if (!entry.baseComponentId || !ids.includes(entry.baseComponentId)) {
          throw new BadRequestException(
            `${component.name} must be based on another component in this structure`,
          );
        }
        if (entry.baseComponentId === entry.componentId) {
          throw new BadRequestException(
            `${component.name} can't be based on itself`,
          );
        }
      } else if (entry.baseComponentId) {
        throw new BadRequestException(
          `${component.name}: a base component only applies to PERCENTAGE_OF_COMPONENT`,
        );
      }
      return {
        componentId: component.id,
        calculation: entry.calculation,
        baseComponentId:
          entry.calculation === 'PERCENTAGE_OF_COMPONENT'
            ? entry.baseComponentId!
            : null,
        fixedAmount: isPercentage ? null : (entry.fixedAmount ?? null),
        percentage: isPercentage ? entry.percentage! : null,
        displayOrder: entry.displayOrder ?? index,
        component,
      };
    });

    if (!rows.some((row) => row.component.type === 'EARNING')) {
      throw new BadRequestException(
        'A structure needs at least one earning component',
      );
    }
    try {
      // A gross large enough that only structural problems (missing bases,
      // loops) can fail; whether earnings fit a gross is checked per employee.
      salaryBreakdown(1e12, rows);
    } catch (error) {
      if (error instanceof SalaryRuleError) {
        throw new BadRequestException(error.message);
      }
      throw error;
    }
    return rows;
  }

  private componentRows(salaryStructureId: string, rows: RuleRow[]) {
    // Ids are generated up front so dependents can point at their base row
    // within the same multi-row insert.
    const rowIds = new Map(rows.map((row) => [row.componentId, randomUUID()]));
    return rows.map((row) => ({
      id: rowIds.get(row.componentId)!,
      salaryStructureId,
      componentId: row.componentId,
      calculation: row.calculation,
      baseComponentId: row.baseComponentId
        ? rowIds.get(row.baseComponentId)!
        : null,
      fixedAmount: row.fixedAmount,
      percentage: row.percentage,
      displayOrder: row.displayOrder,
    }));
  }

  ruleRows(structure: StructureWithComponents): RuleRow[] {
    return structure.components.map((row) => ({
      componentId: row.componentId,
      calculation: row.calculation,
      baseComponentId: row.baseComponent?.componentId ?? null,
      fixedAmount: numOrNull(row.fixedAmount),
      percentage: numOrNull(row.percentage),
      displayOrder: row.displayOrder,
      component: row.component,
    }));
  }

  private toDetail(structure: StructureWithComponents) {
    return {
      id: structure.id,
      name: structure.name,
      code: structure.code,
      description: structure.description,
      effectiveFrom: dateKeyOrNull(structure.effectiveFrom),
      effectiveTo: dateKeyOrNull(structure.effectiveTo),
      isActive: structure.isActive,
      components: structure.components.map((row) => ({
        id: row.id,
        componentId: row.componentId,
        code: row.component.code,
        name: row.component.name,
        type: row.component.type,
        calculation: row.calculation,
        baseComponentId: row.baseComponent?.componentId ?? null,
        fixedAmount: numOrNull(row.fixedAmount),
        percentage: numOrNull(row.percentage),
        displayOrder: row.displayOrder,
      })),
    };
  }
}
