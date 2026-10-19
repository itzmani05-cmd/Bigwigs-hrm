import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { AuditService } from '../audit/audit.service';
import { PrismaService } from '../prisma/prisma.service';
import { ChecklistAutoChecksService } from './checklist-auto-checks.service';
import { AUTO_CHECK_LABELS } from './checklist.defaults';
import { ChecklistsService } from './checklists.service';
import type { TemplateItemDto } from './dto/template.dto';

@Injectable()
export class ChecklistTemplatesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    private readonly autoChecks: ChecklistAutoChecksService,
    private readonly checklists: ChecklistsService,
  ) {}

  async list() {
    await this.checklists.ensureDefaultTemplates();
    const templates = await this.prisma.checklistTemplate.findMany({
      where: { isDefault: true, isActive: true },
      include: { items: { orderBy: { sortOrder: 'asc' } } },
      orderBy: { type: 'asc' },
    });
    return {
      templates,
      autoChecks: this.autoChecks.keys().map((key) => ({
        key,
        label: AUTO_CHECK_LABELS[key] ?? key,
      })),
    };
  }

  /**
   * Replaces a template's items. Checklists already running keep the items
   * they were started with; only checklists started afterwards use the new list.
   */
  async replaceItems(id: string, items: TemplateItemDto[], userId: string) {
    const template = await this.prisma.checklistTemplate.findUnique({
      where: { id },
      select: { id: true, type: true },
    });
    if (!template) throw new NotFoundException('Template not found');

    items.forEach((item, index) => {
      if (item.kind === 'AUTO' && !this.autoChecks.has(item.autoCheckKey)) {
        throw new BadRequestException(
          `Step ${index + 1}: choose what the system should check`,
        );
      }
    });

    await this.prisma.$transaction([
      this.prisma.checklistTemplateItem.deleteMany({
        where: { templateId: id },
      }),
      this.prisma.checklistTemplateItem.createMany({
        data: items.map((item, index) => ({
          templateId: id,
          title: item.title,
          description: item.description || null,
          kind: item.kind,
          autoCheckKey: item.kind === 'AUTO' ? item.autoCheckKey : null,
          assigneeRole: item.assigneeRole || null,
          dueOffsetDays: item.dueOffsetDays ?? null,
          isRequired: item.isRequired,
          sortOrder: index,
        })),
      }),
    ]);

    await this.audit.log({
      actorId: userId,
      action: 'CHECKLIST_TEMPLATE_UPDATED',
      entityType: 'ChecklistTemplate',
      entityId: id,
      metadata: { type: template.type, items: items.length },
    });
    return this.list();
  }
}
