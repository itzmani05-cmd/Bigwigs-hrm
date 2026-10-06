import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { Prisma, SalaryComponent } from '../../generated/prisma/client';
import { rethrowIfInUse } from '../common/prisma-errors';
import { PrismaService } from '../prisma/prisma.service';
import type {
  CreateSalaryComponentDto,
  QuerySalaryComponentsDto,
  UpdateSalaryComponentDto,
} from './dto/salary-component.dto';
import { RESERVED_COMPONENT_CODES } from './engine/payroll-calculator';
import { paginate, rethrowIfDuplicate } from './payroll.util';

@Injectable()
export class SalaryComponentsService {
  constructor(private readonly prisma: PrismaService) {}

  async list(query: QuerySalaryComponentsDto) {
    const search = query.search?.trim();
    const where: Prisma.SalaryComponentWhereInput = {
      type: query.type,
      isActive: query.active ? query.active === 'true' : undefined,
      OR: search
        ? [
            { name: { contains: search, mode: 'insensitive' } },
            { code: { contains: search, mode: 'insensitive' } },
          ]
        : undefined,
    };
    const [components, total, byType] = await this.prisma.$transaction([
      this.prisma.salaryComponent.findMany({
        where,
        orderBy: [{ type: 'asc' }, { name: 'asc' }],
        include: {
          structureComponents: { select: { calculation: true } },
          _count: { select: { structureComponents: true } },
        },
        ...paginate(query.page, query.limit ?? 100),
      }),
      this.prisma.salaryComponent.count({ where }),
      this.prisma.salaryComponent.groupBy({
        by: ['type'],
        orderBy: { type: 'asc' },
        _count: { _all: true },
      }),
    ]);

    const counts = Object.fromEntries(
      byType.map((row) => [row.type, (row._count as { _all: number })._all]),
    );
    return {
      items: components.map(
        ({ structureComponents, _count, ...component }) => ({
          ...this.toResponse(component),
          // Calculation is set per structure; list every way this component is used.
          calculations: [
            ...new Set(structureComponents.map((s) => s.calculation)),
          ],
          structureCount: _count.structureComponents,
        }),
      ),
      total,
      page: query.page ?? 1,
      limit: query.limit ?? 100,
      stats: {
        total: Object.values(counts).reduce((a, b) => a + b, 0),
        earning: counts.EARNING ?? 0,
        deduction: counts.DEDUCTION ?? 0,
        employerContribution: counts.EMPLOYER_CONTRIBUTION ?? 0,
        reimbursement: counts.REIMBURSEMENT ?? 0,
      },
    };
  }

  async create(dto: CreateSalaryComponentDto) {
    const component = await this.prisma.salaryComponent
      .create({ data: dto })
      .catch((error) =>
        rethrowIfDuplicate(
          error,
          `A component with code ${dto.code} already exists`,
        ),
      );
    return this.toResponse(component);
  }

  async update(id: string, dto: UpdateSalaryComponentDto) {
    const existing = await this.findOrThrow(id);
    if (RESERVED_COMPONENT_CODES.includes(existing.code)) {
      if (dto.code && dto.code !== existing.code) {
        throw new BadRequestException(
          `${existing.code} is used by statutory calculations; its code can't change`,
        );
      }
      if (dto.type && dto.type !== existing.type) {
        throw new BadRequestException(
          `${existing.code} is used by statutory calculations; its type can't change`,
        );
      }
    }
    const component = await this.prisma.salaryComponent
      .update({ where: { id }, data: dto })
      .catch((error) =>
        rethrowIfDuplicate(
          error,
          `A component with code ${dto.code} already exists`,
        ),
      );
    return this.toResponse(component);
  }

  async remove(id: string) {
    const existing = await this.findOrThrow(id);
    if (RESERVED_COMPONENT_CODES.includes(existing.code)) {
      throw new BadRequestException(
        `${existing.code} is used by statutory calculations and can't be deleted`,
      );
    }
    await this.prisma.salaryComponent
      .delete({ where: { id } })
      .catch((error) => rethrowIfInUse(error, 'salary component'));
  }

  private async findOrThrow(id: string) {
    const component = await this.prisma.salaryComponent.findUnique({
      where: { id },
    });
    if (!component) throw new NotFoundException('Salary component not found');
    return component;
  }

  private toResponse(component: SalaryComponent) {
    return {
      ...component,
      isStatutory: RESERVED_COMPONENT_CODES.includes(component.code),
    };
  }
}
