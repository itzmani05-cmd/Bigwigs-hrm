import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type {
  PayrollStatutoryRule,
  ProfessionalTaxRule,
} from '../../generated/prisma/client';
import { addDays } from '../common/calendar-days';
import { PrismaService } from '../prisma/prisma.service';
import type {
  CreateProfessionalTaxRuleDto,
  CreateStatutoryRuleDto,
  QueryStatutoryRulesDto,
  UpdateProfessionalTaxRuleDto,
  UpdateStatutoryRuleDto,
} from './dto/statutory-rule.dto';
import {
  assertDateRange,
  dateKeyOrNull,
  numOrNull,
  rangesOverlap,
  rethrowIfOverlap,
  toDate,
  todayKey,
} from './payroll.util';

type RuleStatus = 'ACTIVE' | 'EXPIRED' | 'INACTIVE' | 'UPCOMING';

const statusOf = (
  rule: { isActive: boolean; effectiveFrom: Date; effectiveTo: Date | null },
  today: string,
): RuleStatus => {
  if (!rule.isActive) return 'INACTIVE';
  if (rule.effectiveTo && dateKeyOrNull(rule.effectiveTo)! < today)
    return 'EXPIRED';
  if (dateKeyOrNull(rule.effectiveFrom)! > today) return 'UPCOMING';
  return 'ACTIVE';
};

const EXPIRY_WINDOW_DAYS = 30;

@Injectable()
export class StatutoryRulesService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * PF/ESI/TDS rules and professional-tax slabs live in separate tables;
   * the Statutory Rules screen shows them as one list.
   */
  async list(query: QueryStatutoryRulesDto) {
    const [rules, ptRules] = await Promise.all([
      this.prisma.payrollStatutoryRule.findMany({
        orderBy: [{ type: 'asc' }, { effectiveFrom: 'desc' }],
      }),
      this.prisma.professionalTaxRule.findMany({
        orderBy: [{ stateCode: 'asc' }, { effectiveFrom: 'desc' }],
      }),
    ]);
    const today = todayKey();
    const rows = [
      ...rules.map((rule) => this.toStatutoryResponse(rule, today)),
      ...ptRules.map((rule) => this.toProfessionalTaxResponse(rule, today)),
    ];

    const soon = addDays(today, EXPIRY_WINDOW_DAYS);
    const search = query.search?.trim().toLowerCase();
    return {
      items: rows.filter(
        (row) =>
          (!query.type || row.type === query.type) &&
          (!query.status || row.status === query.status) &&
          (!search || row.name.toLowerCase().includes(search)),
      ),
      stats: {
        total: rows.length,
        active: rows.filter((r) => r.status === 'ACTIVE').length,
        expiringSoon: rows.filter(
          (r) =>
            r.status === 'ACTIVE' &&
            r.effectiveTo !== null &&
            r.effectiveTo <= soon,
        ).length,
        inactive: rows.filter(
          (r) => r.status === 'INACTIVE' || r.status === 'EXPIRED',
        ).length,
      },
    };
  }

  // --- PF / ESI / TDS / other ---------------------------------------------

  async createRule(dto: CreateStatutoryRuleDto) {
    assertDateRange(dto.effectiveFrom, dto.effectiveTo);
    this.assertRates(dto.type, dto.employeeRate, dto.employerRate);
    if (dto.isActive !== false) {
      await this.assertNoActiveRuleOverlap(
        dto.type,
        dto.effectiveFrom,
        dto.effectiveTo ?? null,
      );
    }
    const rule = await this.prisma.payrollStatutoryRule
      .create({
        data: {
          ...dto,
          effectiveFrom: toDate(dto.effectiveFrom),
          effectiveTo: dto.effectiveTo ? toDate(dto.effectiveTo) : null,
        },
      })
      .catch((error) => rethrowIfOverlap(error, this.overlapMessage(dto.type)));
    return this.toStatutoryResponse(rule, todayKey());
  }

  async updateRule(id: string, dto: UpdateStatutoryRuleDto) {
    const existing = await this.prisma.payrollStatutoryRule.findUnique({
      where: { id },
    });
    if (!existing) throw new NotFoundException('Statutory rule not found');
    const type = dto.type ?? existing.type;
    if (type === 'PROFESSIONAL_TAX') {
      throw new BadRequestException('Professional tax is managed as slabs');
    }
    const from = dto.effectiveFrom ?? dateKeyOrNull(existing.effectiveFrom)!;
    const to =
      dto.effectiveTo !== undefined
        ? dto.effectiveTo
        : dateKeyOrNull(existing.effectiveTo);
    assertDateRange(from, to);
    this.assertRates(
      type,
      dto.employeeRate !== undefined
        ? dto.employeeRate
        : numOrNull(existing.employeeRate),
      dto.employerRate !== undefined
        ? dto.employerRate
        : numOrNull(existing.employerRate),
    );
    if (dto.isActive ?? existing.isActive) {
      await this.assertNoActiveRuleOverlap(type, from, to ?? null, id);
    }
    const rule = await this.prisma.payrollStatutoryRule
      .update({
        where: { id },
        data: {
          ...dto,
          effectiveFrom: dto.effectiveFrom
            ? toDate(dto.effectiveFrom)
            : undefined,
          effectiveTo:
            dto.effectiveTo !== undefined
              ? dto.effectiveTo
                ? toDate(dto.effectiveTo)
                : null
              : undefined,
        },
      })
      .catch((error) => rethrowIfOverlap(error, this.overlapMessage(type)));
    return this.toStatutoryResponse(rule, todayKey());
  }

  async removeRule(id: string) {
    const existing = await this.prisma.payrollStatutoryRule.findUnique({
      where: { id },
    });
    if (!existing) throw new NotFoundException('Statutory rule not found');
    // Calculated payroll keeps its own copy of the rule version and rates,
    // so deleting a rule never changes past results.
    await this.prisma.payrollStatutoryRule.delete({ where: { id } });
  }

  // --- Professional tax slabs ---------------------------------------------

  async createProfessionalTaxRule(dto: CreateProfessionalTaxRuleDto) {
    assertDateRange(dto.effectiveFrom, dto.effectiveTo);
    this.assertSlab(dto.minimumSalary, dto.maximumSalary ?? null);
    if (dto.isActive !== false) {
      await this.assertNoActiveSlabOverlap(
        dto.stateCode,
        dto.effectiveFrom,
        dto.effectiveTo ?? null,
      );
    }
    const rule = await this.prisma.professionalTaxRule
      .create({
        data: {
          ...dto,
          effectiveFrom: toDate(dto.effectiveFrom),
          effectiveTo: dto.effectiveTo ? toDate(dto.effectiveTo) : null,
        },
      })
      .catch((error) =>
        rethrowIfOverlap(error, this.slabOverlapMessage(dto.stateCode)),
      );
    return this.toProfessionalTaxResponse(rule, todayKey());
  }

  async updateProfessionalTaxRule(
    id: string,
    dto: UpdateProfessionalTaxRuleDto,
  ) {
    const existing = await this.prisma.professionalTaxRule.findUnique({
      where: { id },
    });
    if (!existing)
      throw new NotFoundException('Professional tax rule not found');
    const stateCode = dto.stateCode ?? existing.stateCode;
    const from = dto.effectiveFrom ?? dateKeyOrNull(existing.effectiveFrom)!;
    const to =
      dto.effectiveTo !== undefined
        ? dto.effectiveTo
        : dateKeyOrNull(existing.effectiveTo);
    assertDateRange(from, to);
    this.assertSlab(
      dto.minimumSalary ?? Number(existing.minimumSalary),
      dto.maximumSalary !== undefined
        ? dto.maximumSalary
        : numOrNull(existing.maximumSalary),
    );
    if (dto.isActive ?? existing.isActive) {
      await this.assertNoActiveSlabOverlap(stateCode, from, to ?? null, id);
    }
    const rule = await this.prisma.professionalTaxRule
      .update({
        where: { id },
        data: {
          ...dto,
          effectiveFrom: dto.effectiveFrom
            ? toDate(dto.effectiveFrom)
            : undefined,
          effectiveTo:
            dto.effectiveTo !== undefined
              ? dto.effectiveTo
                ? toDate(dto.effectiveTo)
                : null
              : undefined,
        },
      })
      .catch((error) =>
        rethrowIfOverlap(error, this.slabOverlapMessage(stateCode)),
      );
    return this.toProfessionalTaxResponse(rule, todayKey());
  }

  async removeProfessionalTaxRule(id: string) {
    const existing = await this.prisma.professionalTaxRule.findUnique({
      where: { id },
    });
    if (!existing)
      throw new NotFoundException('Professional tax rule not found');
    await this.prisma.professionalTaxRule.delete({ where: { id } });
  }

  // --- helpers -------------------------------------------------------------

  private assertRates(
    type: string,
    employeeRate: number | null | undefined,
    employerRate: number | null | undefined,
  ) {
    if ((type === 'PF' || type === 'ESI') && !employeeRate && !employerRate) {
      throw new BadRequestException(
        `A ${type} rule needs an employee or employer rate`,
      );
    }
  }

  private assertSlab(minimum: number, maximum: number | null) {
    if (maximum !== null && maximum < minimum) {
      throw new BadRequestException(
        'Maximum salary must be at least the minimum salary',
      );
    }
  }

  // The database enforces these too (EXCLUDE constraints); checking first
  // gives a readable message instead of a constraint error.
  private async assertNoActiveRuleOverlap(
    type: string,
    from: string,
    to: string | null,
    excludeId?: string,
  ) {
    const others = await this.prisma.payrollStatutoryRule.findMany({
      where: {
        type: type as PayrollStatutoryRule['type'],
        isActive: true,
        id: { not: excludeId },
      },
    });
    const clash = others.find((o) =>
      rangesOverlap(
        from,
        to,
        dateKeyOrNull(o.effectiveFrom)!,
        dateKeyOrNull(o.effectiveTo),
      ),
    );
    if (clash) {
      throw new ConflictException(
        `${this.overlapMessage(type)} ("${clash.name}" covers ${dateKeyOrNull(clash.effectiveFrom)} – ${dateKeyOrNull(clash.effectiveTo) ?? 'open'}). End it first.`,
      );
    }
  }

  private async assertNoActiveSlabOverlap(
    stateCode: string,
    from: string,
    to: string | null,
    excludeId?: string,
  ) {
    const others = await this.prisma.professionalTaxRule.findMany({
      where: { stateCode, isActive: true, id: { not: excludeId } },
    });
    const clash = others.find((o) =>
      rangesOverlap(
        from,
        to,
        dateKeyOrNull(o.effectiveFrom)!,
        dateKeyOrNull(o.effectiveTo),
      ),
    );
    if (clash) {
      throw new ConflictException(
        `${this.slabOverlapMessage(stateCode)} (${dateKeyOrNull(clash.effectiveFrom)} – ${dateKeyOrNull(clash.effectiveTo) ?? 'open'}). End it first.`,
      );
    }
  }

  private overlapMessage(type: string) {
    return `Only one active ${type} rule can apply at a time`;
  }

  private slabOverlapMessage(stateCode: string) {
    return `Only one active professional tax rule per state (${stateCode}) can apply at a time`;
  }

  private toStatutoryResponse(rule: PayrollStatutoryRule, today: string) {
    const employeeRate = numOrNull(rule.employeeRate);
    const employerRate = numOrNull(rule.employerRate);
    return {
      id: rule.id,
      source: 'STATUTORY' as const,
      type: rule.type,
      name: rule.name,
      ruleVersion: rule.ruleVersion,
      employeeRate,
      employerRate,
      wageCeiling: numOrNull(rule.wageCeiling),
      stateCode: null,
      minimumSalary: null,
      maximumSalary: null,
      taxAmount: null,
      frequency: null,
      effectiveFrom: dateKeyOrNull(rule.effectiveFrom)!,
      effectiveTo: dateKeyOrNull(rule.effectiveTo),
      isActive: rule.isActive,
      status: statusOf(rule, today),
      notes: rule.notes,
    };
  }

  private toProfessionalTaxResponse(rule: ProfessionalTaxRule, today: string) {
    return {
      id: rule.id,
      source: 'PROFESSIONAL_TAX' as const,
      type: 'PROFESSIONAL_TAX' as const,
      name: `Professional Tax - ${rule.authorityName ?? rule.stateCode}`,
      ruleVersion: null,
      employeeRate: null,
      employerRate: null,
      wageCeiling: null,
      stateCode: rule.stateCode,
      minimumSalary: Number(rule.minimumSalary),
      maximumSalary: numOrNull(rule.maximumSalary),
      taxAmount: Number(rule.taxAmount),
      frequency: rule.frequency,
      effectiveFrom: dateKeyOrNull(rule.effectiveFrom)!,
      effectiveTo: dateKeyOrNull(rule.effectiveTo),
      isActive: rule.isActive,
      status: statusOf(rule, today),
      notes: null,
    };
  }
}
